import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Setup JSON parser with limit for uploaded document/file payloads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Initialize Gemini client using modern @google/genai pattern
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// ==========================================
// 1. ENDPOINT: API HEALTH & GEOMETRIC STATE
// ==========================================
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    aiConfigured: !!ai,
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// MOCK REGISTRATION DATABASE (SIMULATED DYNAMIC GOOGLE SHEET METRIC)
// ==========================================
const registeredUsers = [
  { id: "usr-101", name: "Khairul Afzan", email: "KhairulAfzan@gmail.com", role: "Admin", registeredAt: "2026-06-14T22:30:15.000Z", analysesCount: 15 },
  { id: "usr-102", name: "Aisyah Amina", email: "aisyah.amina@gmail.com", role: "User", registeredAt: "2026-06-14T15:20:45.000Z", analysesCount: 4 },
  { id: "usr-103", name: "Mohd Fadhil", email: "fadhil.mohd@gmail.com", role: "User", registeredAt: "2026-06-13T09:45:00.000Z", analysesCount: 8 },
  { id: "usr-104", name: "Kamal Ariffin", email: "kamal_ariffin@gmail.com", role: "User", registeredAt: "2026-06-13T08:20:10.000Z", analysesCount: 6 },
  { id: "usr-105", name: "Sarah Tan", email: "sarah.tan@saasbiz.co", role: "User", registeredAt: "2026-06-12T16:15:30.000Z", analysesCount: 12 },
  { id: "usr-106", name: "Wan Firdaus", email: "wan.firdaus@halalhub.my", role: "User", registeredAt: "2026-06-11T11:05:00.000Z", analysesCount: 3 }
];

app.post("/api/register", (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Nama dan e-mel diperlukan." });
  }

  const trimmedEmail = email.trim().toLowerCase();
  let existingUser = registeredUsers.find(u => u.email.toLowerCase() === trimmedEmail);

  if (existingUser) {
    if (role) {
      existingUser.role = role;
    }
    return res.json({ success: true, user: existingUser });
  }

  const newUser = {
    id: "usr-" + Math.floor(100 + Math.random() * 900),
    name: name.trim(),
    email: trimmedEmail,
    role: role || "User",
    registeredAt: new Date().toISOString(),
    analysesCount: 0
  };

  registeredUsers.unshift(newUser);
  res.json({ success: true, user: newUser });
});

app.get("/api/users", (req, res) => {
  res.json(registeredUsers);
});

app.post("/api/user-activity", (req, res) => {
  const { email } = req.body;
  if (email) {
    const user = registeredUsers.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (user) {
      user.analysesCount += 1;
    }
  }
  res.json({ success: true });
});

// ==========================================
// 2. ENDPOINT: ANALYZE FEEDBACK & PRODUCT
// ==========================================
app.post("/api/analyze", async (req, res) => {
  try {
    const { 
      productName, 
      productContext, 
      productIngredients, 
      researchPaperName, 
      researchPaperText, 
      userUploadedText, 
      userUploadedLink, 
      feedbacks, 
      funnelObjective 
    } = req.body;

    const objective = funnelObjective || "BOFU"; // TOFU, MOFU, or BOFU as default
    const objectiveDesc = 
      objective === "TOFU" ? "TOFU (Top of Funnel - Kesedaran/Awareness). Fokus mendidik audiens baru yang belum tahu pasaran, berkongsi data sensasi, menarik liputan emosi awal." :
      objective === "MOFU" ? "MOFU (Middle of Funnel - Pertimbangan/Consideration). Fokus pembuktian, membandingkan kualiti produk, menjawab keraguan mendalam, membina kredibiliti." :
      "BOFU (Bottom of Funnel - Pembelian/Conversion). Fokus mendesak penutupan jualan (direct closing), menawarkan promosi terhad, jaminan pulangan, dan seruan bertindak yang agresif.";

    const feedbackList = Array.isArray(feedbacks) ? feedbacks : [];
    const formattedFeedbacks = feedbackList.length > 0 
      ? feedbackList.map((f, i) => `Feedback ${i+1} [Source: ${f.source || "Direct Website"}, Author: ${f.username || "Pelanggan Biasa"}]: "${f.text || f}" (Rating: ${f.rating || "N/A"})`).join("\n")
      : "Tiada maklum balas dibekalkan buat masa ini.";

    const prompt = `
Anda adalah Pakar Psikologi Pelanggan, Penganalisis Gelagat Pengguna, dan Pakar Strategi Pemasaran Digital terkemuka.
Analisis maklumat produk, spesifikasi bahan, hasil kajian saintifik/pdf, dan maklum balas pelanggan berikut untuk menjana laporan komprehensif yang boleh meningkatkan jualan syarikat secara mendadak.

SASARAN FUNNEL PROMOSI:
Objektif Sasar: ${objectiveDesc}

### DATA MAKLUMAT PRODUK / PERKHIDMATAN:
- Nama Produk: ${productName || "Umum"}
- Penerangan Produk: ${productContext || "Umum / Tiada penerangan khusus"}
- Bahan-bahan Produk (Ingredients / Komposisi): ${productIngredients || "Tiada spesifikasi bahan khusus"}
- Artikel Kajian Saintifik (.pdf): ${researchPaperName ? `${researchPaperName} (Penerangan data: ${researchPaperText})` : "Tiada rujukan PDF dimuat naik"}
- Bahan Dokumen Tambahan: ${userUploadedText || "Tiada dokumen dimuat naik"}
- Pautan Rujukan / Website Link: ${userUploadedLink || "Tiada pautan rujukan"}

### MAKLUM BALAS PELANGGAN MASA NYATA:
${formattedFeedbacks}

Sila kembalikan output dalam format JSON yang bersih dan sesuai dibaca oleh aplikasi. Struktur JSON mestilah TEPAT seperti berikut:
{
  "overallSentiment": {
    "positivePercent": <Integer, cth 75>,
    "neutralPercent": <Integer, cth 15>,
    "negativePercent": <Integer, cth 10>,
    "summary": "Tulis rumusan ringkas mengenai sentimen keseluruhan pelanggan di sini."
  },
  "psychology": {
    "motives": [
      { "title": "Motif Utama 1", "description": "Penerangan motif psikologi pembelian" },
      { "title": "Motif Utama 2", "description": "Penerangan motif psikologi pembelian" }
    ],
    "fears": [
      { "title": "Kebimbangan Utama 1", "description": "Apakah halangan psikologi/ketakutan mereka" },
      { "title": "Kebimbangan Utama 2", "description": "Apakah halangan psikologi/ketakutan mereka" }
    ],
    "valuesSought": [
      { "title": "Nilai Dicari 1", "description": "Apakah nilai teras yang pelanggan inginkan" },
      { "title": "Nilai Dicari 2", "description": "Apakah nilai teras yang pelanggan inginkan" }
    ]
  },
  "behavior": {
    "decisionStyle": "cth: Impulsif / Berhati-hati / Sosial-driven. Berikan ulasan ringkas.",
    "loyaltyPrediction": "cth: Sederhana. Pelanggan memerlukan ganjaran kesetiaan.",
    "priceSensitivity": "cth: Tinggi / Rendah. Nyatakan sebab mereka sensitif dengan harga atau sebaliknya.",
    "hotTriggers": [
      "Senarai 'pemicu emosi' yang membuat mereka terus membeli 1",
      "Senarai 'pemicu emosi' yang membuat mereka terus membeli 2"
    ]
  },
  "recommendations": [
    { "title": "Strategi Pembungkusan Nilai", "text": "Cadangan praktikal pemasaran berasaskan gelagat mereka" },
    { "title": "Kempen Emosi", "text": "Saranan mengurangkan kebimbangan pelanggan" }
  ],
  "salesScripts": [
    { "platform": "WhatsApp / Direct Closing", "script": "Tulis draf skrip jualan mesra pelanggan dalam Bahasa Melayu..." },
    { "platform": "Facebook / Instagram Ads Copying", "script": "Tulis copywriting yang sangat memikat emosi dlm Bahasa Melayu..." },
    { "platform": "TikTok Video Pitch Outline", "script": "Sediakan outline 30-saat draf video hook, story dan call to action (CTA)..." }
  ],
  "storyboard": [
    { "sceneNumber": 1, "visual": "Keterangan visual scene 1", "audio": "Skrip suara pembaca untuk Scene 1 dlm Bahasa Melayu", "duration": "5s" },
    { "sceneNumber": 2, "visual": "Keterangan visual scene 2 (Masalah & Penyelesaian)", "audio": "Skrip suara pembaca untuk Scene 2 dlm Bahasa Melayu", "duration": "10s" },
    { "sceneNumber": 3, "visual": "Keterangan visual scene 3 (Call to Action / Penerangan Produk)", "audio": "Skrip suara pembaca untuk Scene 3 dlm Bahasa Melayu", "duration": "15s" }
  ]
}

Gunakan Bahasa Melayu sepenuhnya dalam analitik, penjelasan, skrip jualan, dan papan cerita (storyboard) yang dibina. Sila kembalikan JSON sahaja, tanpa penerangan markdown luaran.
`;

    if (!ai) {
      // Clean fallback if AI is not configured
      return res.json(getFallbackAnalysis(productContext, feedbackList, objective, productName, productIngredients, researchPaperText));
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    try {
      const parsedData = JSON.parse(text);
      res.json(parsedData);
    } catch {
      // Fallback if parsing fails
      res.json(getFallbackAnalysis(productContext, feedbackList, objective, productName, productIngredients, researchPaperText));
    }
  } catch (error: any) {
    console.error("Analysis Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze data" });
  }
});

// ==========================================
// 3. ENDPOINT: GENERATE AVATAR IMAGE
// ==========================================
app.post("/api/generate-avatar", async (req, res) => {
  try {
    const { age, gender, occupation, decisionMaker, productDescription, productType, category, industry, price } = req.body;

    const decisionText = decisionMaker ? "pembuat keputusan utama (default)" : "pembeli dipengaruhi oleh orang lain / penasihat";
    const specsSummary = `Sasaran Jenis: ${productType || "Am"}, Kategori: ${category || "Am"}, Industri: ${industry || "Am"}, Harga: ${price || "Am"}`;
    const promptText = `A professional round portrait avatar of a ${age} years old ${gender === "Lelaki" ? "male" : "female"} who works as a ${occupation || "Professional"}. Character is a ${decisionText}. Target product matches specifications (${specsSummary}) and context (${productDescription || "General"}). Style is a highly detailed digital vector illustration, professional, clean studio light, solid circle shape, beautiful soft teal and green gradient background. Clean lines.`;

    if (!ai) {
      // Procedural avatar generation using nice fallback SVG URL or drawing seed
      const seed = encodeURIComponent(`${age}-${gender}-${occupation}`);
      return res.json({
        fallback: true,
        imageUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}&backgroundColor=badeac`,
        promptUsed: promptText,
      });
    }

    try {
      // Use gemini-2.5-flash-image models as standard image generator
      const imageResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: {
          parts: [
            { text: promptText },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          },
        },
      });

      let base64Image = "";
      if (imageResponse.candidates && imageResponse.candidates[0]?.content?.parts) {
        for (const part of imageResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Image = part.inlineData.data;
            break;
          }
        }
      }

      if (base64Image) {
        return res.json({
          imageUrl: `data:image/png;base64,${base64Image}`,
          promptUsed: promptText,
        });
      } else {
        const seed = encodeURIComponent(`${age}-${gender}-${occupation}`);
        return res.json({
          fallback: true,
          imageUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
          promptUsed: promptText,
        });
      }
    } catch (err: any) {
      console.log("[Avatar Service] Note: No-fuss fallback to Dicebear SVG triggered (rate limit or offline).");
      const seed = encodeURIComponent(`${age}-${gender}-${occupation}`);
      return res.json({
        fallback: true,
        imageUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
        promptUsed: promptText,
        message: "Menggunakan pelan sandaran SVG berikutan had API imej."
      });
    }
  } catch (error: any) {
    console.error("Avatar Gen Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate avatar" });
  }
});

// ==========================================
// 4. ENDPOINT: GENERATE AVATAR SPEECH VOICE (TTS)
// ==========================================
app.post("/api/generate-voice", async (req, res) => {
  try {
    const { age, gender, occupation, productSummary, scriptMessage } = req.body;

    const speakPrompt = `
Sila suarakan kata-kata pelanggan ini berdasarkan profil mereka:
Umur: ${age} tahun
Jantina: ${gender}
Pekerjaan: ${occupation}
Produk/Servis dibincangkan: ${productSummary || "Produk Umum"}

Teks untuk diluahkan secara beremosi dan penuh yakin:
"${scriptMessage || `Saya rasa produk ini sangat berbaloi untuk dimiliki! Sebagai seorang ${occupation}, ia benar-benar menjimatkan masa saya dan membantu kerja seharian.`}"

Sila bacakan teks di atas dengan gaya bahasa Melayu yang natural, profesional serta memikat untuk kempen jualan. Sampaikan dengan nada yang bertenaga. Sila sampaikan dalam bentuk AUDIO.
`;

    if (!ai) {
      return res.json({
        fallback: true,
        speechUrl: "",
        textSpoken: scriptMessage,
        message: "API TTS tidak aktif. Pembaca teks simulasi akan digunakan."
      });
    }

    try {
      // Use modern @google/genai gemini-3.1-flash-tts-preview for single speaker TTS
      const voiceResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: `Say confidently: ${scriptMessage}` }] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              // Kore (Male/Neutral), Puck (Cheerful), Zephyr (Helpful/Warm)
              prebuiltVoiceConfig: { voiceName: gender === "Lelaki" ? "Kore" : "Zephyr" },
            },
          },
        },
      });

      let base64Audio = "";
      if (voiceResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data) {
        base64Audio = voiceResponse.candidates[0].content.parts[0].inlineData.data;
      }

      if (base64Audio) {
        return res.json({
          audioUrl: `data:audio/wav;base64,${base64Audio}`,
          textSpoken: scriptMessage,
        });
      } else {
        return res.json({
          fallback: true,
          audioUrl: "",
          textSpoken: scriptMessage,
          message: "Tiada data audio dipulangkan. Menggunakan ucapan simulasi."
        });
      }
    } catch (err: any) {
      console.log("[TTS Service] Note: Fallback to speech synthesis triggered (rate limit or offline).");
      return res.json({
        fallback: true,
        audioUrl: "",
        textSpoken: scriptMessage,
        message: "Sistem TTS mempunyai had kuantiti buat masa ini. Simulasi teks ke audio diaktifkan."
      });
    }
  } catch (error: any) {
    console.error("Voice Speech Gen Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate speech" });
  }
});

// Helper for offline / sandbox fallback data analysis
function getFallbackAnalysis(
  productContext: string, 
  feedbacks: any[], 
  funnelObjective?: string, 
  productName?: string, 
  productIngredients?: string, 
  researchPaperText?: string
) {
  const objective = funnelObjective || "BOFU";
  const name = productName || "Tudung Bawal Premium Anti-Gosok";
  const ingredients = productIngredients || "Premium Turkish Voile Cotton, Salutan Anti-Wrinkle Nanotech";
  const research = researchPaperText || "Sistem anyaman mikro meningkatkan pengudaraan udara sebanyak 42% berbanding standard rayon.";
  
  const funnelSpecificTitle = 
    objective === "TOFU" ? "Kesedaran Baru (TOFU - Edukasi)" :
    objective === "MOFU" ? "Perbandingan Nilai (MOFU - Kelebihan)" :
    "Tawaran Pembelian (BOFU - CTA)";

  return {
    overallSentiment: {
      positivePercent: 78,
      neutralPercent: 12,
      negativePercent: 10,
      summary: `[Objektif: ${objective}] Setiap pengguna menyukai kualiti bahan produk [${ingredients}] dari produk ${name}, tetapi memerlukan penyampaian yang selari dengan ${funnelSpecificTitle}.`
    },
    psychology: {
      motives: [
        { "title": `Kecekapan Masa & Produktiviti (${objective})`, "description": `Pelanggan membeli ${name} demi memastikan keselamatan kualiti terbaik dengan rujukan bukti: "${research.substring(0, 95)}...".` },
        { "title": "Status & Kredibiliti Professional", "description": `Profil kerja pembeli mencerminkan keperluan untuk nampak cekap menggunakan bahan berkualiti: ${ingredients}.` }
      ],
      fears: [
        { "title": "Kerumitan Integrasi / Cara Guna", "description": `Takut sekiranya ${name} susah digelung atau rekaan tidak sepadan dengan kualiti yang dijanjikan.` },
        { "title": "Pelaburan Tidak Berbaloi", "description": `Bimbang sekiranya bahan ${ingredients} tidak sepadan dengan nilai pelaburan tinggi.` }
      ],
      valuesSought: [
        { "title": "Sokongan Pelanggan Pantas", "description": "Mereka mahukan maklum balas segera sekiranya menghadapi kekangan teknikal atau kesuntukan stok." },
        { "title": "Kesederhanaan Penggunaan", "description": "Antaramuka rekaan yang ringkas, mudah digayakan, dan tidak memerlukan manual rumit." }
      ]
    },
    behavior: {
      decisionStyle: `Berhati-hati & Rasional. Mencari rujukan padanan objektif ${objective} bersandarkan data empirikal.`,
      loyaltyPrediction: "Sederhana-Tinggi jika dibantu onboarding yang mesra.",
      priceSensitivity: `Sederhana. Sanggup membayar kualiti bahan ${ingredients}, namun mahu diskaun pakej combo.`,
      hotTriggers: [
        `Jaminan kualiti bahan [${ingredients}] disokong data kajian saintifik`,
        "Testimoni tulen daripada pembeli lepas bagi membina kredibiliti"
      ]
    },
    recommendations: [
      { "title": `Tawarkan Manual Visual (${objective})`, "text": `Hasilkan infografik ringkas mengenai struktur serat ${ingredients} untuk menghapuskan fobia kerumitan pembeli.` },
      { "title": "Kempen Diskaun Loyaliti", "text": "Hantar e-mel dengan ganjaran kesetiaan 15% selepas bulan pertama." }
    ],
    salesScripts: [
      {
        "platform": "WhatsApp / Direct Closing",
        "script": `Salam sejahtera kak! Berminat dengan ${name} kami? Khusus untuk kempen ${funnelSpecificTitle} kami sedia bantu onboarding percuma supaya akak rasa tenang dan selesa menggunakan material ${ingredients} kami. Jom dapatkan sekarang!`
      },
      {
        "platform": "Facebook / Instagram Ads Copying",
        "script": `🚀 [Target: ${objective}] Mengapa memilih ${name}?\n\nKajian saintifik mengesahkan: "${research.substring(0, 120)}...". Cubalah material berasaskan ${ingredients} yang sejuk ini hari ini!`
      },
      {
        "platform": "TikTok Video Pitch Outline",
        "script": `Hook: 'Ini rahsia sains material ${ingredients} di sebalik ${name}!' -> Story: Kongsi cabaran bahan biasa -> CTA: 'Ambil diskaun khusus di pautan sekarang!' (30 saat)`
      }
    ],
    storyboard: [
      {
        "sceneNumber": 1,
        "visual": `Tunjuk tajuk utama produk ${name} berserta animasi komposisi bahan ${ingredients}.`,
        "audio": `Adakah anda penat membazirkan masa dengan produk biasa? Cuba ${name} dengan formulasi ${ingredients}!`,
        "duration": "5s"
      },
      {
        "sceneNumber": 2,
        "visual": `Paparan rujukan saintifik berserta ringkasan kajian: "${research.substring(0, 75)}..." di skrin.`,
        "audio": `Terbukti secara saintifik! Sangat sejuk, patuh syariah, sesuai dengan keperluan ${objective} anda.`,
        "duration": "10s"
      },
      {
        "sceneNumber": 3,
        "visual": "Arah penuding ke bio disusuli dengan diskaun kod promosi terhad di skrin.",
        "audio": "Jangan lepaskan peluang keemasan ini, klik link sekarang!",
        "duration": "15s"
      }
    ]
  };
}

// Ensure correct setup of Vite server as middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express full-stack backend running on port ${PORT}`);
  });
}

startServer();
