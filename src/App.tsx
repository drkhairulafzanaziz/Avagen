import React, { useState, useEffect } from "react";
import { 
  Building2, Brain, Sparkles, MessageSquare, Plus, Star, 
  Trash2, Upload, Link2, Share2, Facebook, Instagram, Phone, 
  Check, FileText, Globe, RefreshCw, BarChart2, MessageCircle,
  HelpCircle, ShieldAlert, Award, Play, ChevronRight, ListCollapse,
  Activity, ArrowUpRight, Copy, Heart, User, CheckCircle2, Menu, X
} from "lucide-react";
import { Feedback, DashboardAnalysisResult } from "./types";
import FeedbackArea from "./components/FeedbackArea";
import DashboardOverview from "./components/DashboardOverview";
import AvatarGenerator from "./components/AvatarGenerator";
import LoginScreen from "./components/LoginScreen";
import AdminGoogleSheet from "./components/AdminGoogleSheet";

export default function App() {
  // Main states
  const [productName, setProductName] = useState<string>("Tudung Bawal Premium Anti-Gosok");
  const [productContext, setProductContext] = useState<string>("Tudung bawal premium yang dihasilkan khas untuk wanita pejabat yang sibuk menghadapi rutin harian, rekaan labuh patuh syariah.");
  const [productIngredients, setProductIngredients] = useState<string>("Premium Turkish Voile Cotton Blend, Serat Mikro Pintar, Salutan Anti-Wrinkle Nanotech Coating");
  const [researchPaperName, setResearchPaperName] = useState<string>("analisis_aliran_haba_hijab_sejuk.pdf");
  const [researchPaperText, setResearchPaperText] = useState<string>("Berdasarkan laporan penyelidikan material fabrik, teknologi anyaman micro-weave membuktikan material ini sejuk dengan pekali pengudaraan udara tinggi, mengurangkan pengumpulan haba kulit kepala pada kadar 22% dan meningkatkan aliran udara pelepasan haba berbanding standard rayon/sutera.");
  const [userUploadedLink, setUserUploadedLink] = useState<string>("https://kedai-anggora.com/bawal-anti-gosok");
  const [userUploadedText, setUserUploadedText] = useState<string>("");
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    {
      id: "fb-1",
      text: "Kualiti kain tudung ni sangat lembut dan premium, rasa sejuk dipakai tengah cuaca panas. Tapi pembungkusan agak lambat sikit hantar.",
      rating: 4,
      timestamp: "09:30 AM"
    },
    {
      id: "fb-2",
      text: "Sangat menjimatkan masa gosok! Memang rekaan premium labuh patuh syariah. Sesuai untuk saya yang bekerja pejabat setiap hari. Sangat recommended!",
      rating: 5,
      timestamp: "10:15 AM"
    },
    {
      id: "fb-3",
      text: "Harga kian mahal sedikit berbanding butik biasa, tapi jahitan kemas gila. Harap ada diskaun eksklusif untuk pembelian combo.",
      rating: 4,
      timestamp: "11:50 AM"
    }
  ]);

  const [analysisResult, setAnalysisResult] = useState<DashboardAnalysisResult | null>({
    overallSentiment: {
      positivePercent: 88,
      neutralPercent: 8,
      negativePercent: 4,
      summary: "Pelanggan sangat menyukai kualiti fabrik bawal premium yang sejuk dan sifat mesra masa (anti-gosok). Kebanyakan ulasan menekankan impak penjimatan masa sebelum ke pejabat."
    },
    psychology: {
      motives: [
        { title: "Penjimatan Masa & Kemudahan", description: "Bahan anti-gosok menghapuskan stres menggosok tudung di waktu pagi yang kelam-kabut." },
        { title: "Kredibiliti & Kesopanan Profesional", description: "Potongan labuh patuh syariah memberikan keyakinan tinggi untuk dipakai semasa mesyuarat korporat." }
      ],
      fears: [
        { title: "Harga Premium", description: "Bimbang kualiti tidak setimpal dengan harga yang ditawarkan berbanding butik borong biasa." },
        { title: "Keselesaan Suhu", description: "Takut kain agak panas jika terpaksa berjalan di luar pejabat semasa tengah hari." }
      ],
      valuesSought: [
        { title: "Potongan Labuh Sempurna", description: "Nilai kesopanan diukur menerusi drape tudung yang selesa menutupi dada secara kemas." },
        { title: "Ketahanan Fabrik", description: "Fabrik yang tahan dicuci mesin berkali-kali tanpa berbulu atau pudar warna." }
      ]
    },
    behavior: {
      decisionStyle: "Rasional & Didorong Nilai. Mereka sedia bayar premium demi faedah jangka panjang.",
      loyaltyPrediction: "Sangat Tinggi jika ditawarkan pakej kombo pembelian berturut-turut.",
      priceSensitivity: "Sederhana. Sensitif, namun senang diatasi menggunakan penjimatan utiliti masa gantian.",
      hotTriggers: [
        "Jaminan 100% wang dikembalikan sekiranya berbulu selepas cuci",
        "Video testimonial daripada guru & kakitangan pejabat seangkatan"
      ]
    },
    recommendations: [
      { title: "Pek Penjimatan Hari Minggu (Combo Hijab)", text: "Himpunkan 3 warna pastel paling laku sebagai kombo jualan automatik di WhatsApp." },
      { title: "Demonstrasi Lipat Seminit Tanpa Gosok", text: "Hasilkan video pendek TikTok menunjukkan tudung dikeluarkan terus dari beg & disarung kemas tanpa kedut." }
    ],
    salesScripts: [
      {
        platform: "WhatsApp / Direct Closing",
        script: "Salam sejahtera kak! Berminat dengan Bawal Premium Anti-Gosok kami? 😊 Jangan risau, kami sedia berikan jaminan pulangan wang 100% jika akak rasa sukar digosok. Hari ini kami ada promosi Combo 3 Helai jimat RM30 berserta pos percuma. Boleh sedia hantar alamat?"
      },
      {
        platform: "Facebook / Instagram Ads Copying",
        script: "🚀 Hilangkan drama gosok tudung setiap pagi korporat anda! Bawal Premium Anti-Gosok kini melindung masa berharga anda sehingga 15 minit sehari. Labuh patuh syariah, anggun, sejuk dan premium. Ambil Tawaran Combo Eksklusif di butang bawah sekarang!"
      },
      {
        platform: "TikTok Video Pitch Outline",
        script: "🎬 HOOK (0-5s): 'Gunting tudung ini kalau berkedut selepas basuh!' -> BODY (5-20s): Tunjukkan demo basuh mesin dan sarung terus. Bandingkan masa gosok tudung biasa -> CTA (20-30s): Klik beg oren sebelah kiri sekarang untuk promosi combos!"
      }
    ],
    storyboard: [
      {
        sceneNumber: 1,
        visual: "Animasi logo Tudung Bawal Premium memukau berserta paparan countdown masa.",
        audio: "Letih menderita gosok tudung setiap pagi korporat anda yang kelam-kabut?",
        duration: "5s"
      },
      {
        sceneNumber: 2,
        visual: "Seorang wanita korporat tersenyum gembira menggosok tudung sekali sekilas terus berseri tanpa kedut.",
        audio: "Memperkenalkan Bawal Premium Anti-Gosok kami. Dipotong labuh patuh syariah, sejuk dipakai, dan jimat 15 minit masa berharga anda.",
        duration: "10s"
      },
      {
        sceneNumber: 3,
        visual: "Penunjuk jari klik pautan jualan di bio Instagram untuk tawaran kombo diskaun eksklusif.",
        audio: "Jangan tunggu lagi, rebut promosi combo istimewa hari ini juga dengan jaminan wang dikembalikan 100%!",
        duration: "15s"
      }
    ]
  });

  // User details & login logic
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; email: string; role: "User" | "Admin"; registeredAt: string; analysesCount: number } | null>(() => {
    try {
      const stored = localStorage.getItem("sentimenpro_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [usersList, setUsersList] = useState<any[]>([]);
  const [isFetchingUsers, setIsFetchingUsers] = useState<boolean>(false);

  const fetchUsersFromSheets = async () => {
    setIsFetchingUsers(true);
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      if (data && Array.isArray(data)) {
        setUsersList(data);
      }
    } catch (err) {
      console.error("Failed to load spreadsheet logs", err);
    } finally {
      setIsFetchingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsersFromSheets();
  }, [currentUser]);

  const [activeTab, setActiveTab] = useState<"dashboard" | "psychology" | "generator" | "scripts" | "shares" | "admin">("dashboard");
  const [funnelObjective, setFunnelObjective] = useState<"TOFU" | "MOFU" | "BOFU">("BOFU");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [shareLogs, setShareLogs] = useState<{ id: string; platform: string; content: string; time: string }[]>([]);

  // Trigger main analysis via express backend API
  const handleTriggerAnalysis = async () => {
    setIsAnalyzing(true);
    setToastMessage("AI sedang mengira psikologi & menganalisa feed...");

    // Live update analytics log in background
    if (currentUser?.email) {
      try {
        await fetch("/api/user-activity", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: currentUser.email })
        });
        fetchUsersFromSheets(); // Reload table
      } catch (err) {
        console.warn("Could not sync activity counter", err);
      }
    }
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName,
          productContext,
          productIngredients,
          researchPaperName,
          researchPaperText,
          userUploadedLink,
          userUploadedText,
          feedbacks,
          funnelObjective
        })
      });
      const data = await response.json();
      if (data && !data.error) {
        setAnalysisResult(data);
        setToastMessage(`Dashboard berjaya dikemaskini mengikut sasaran ${funnelObjective}!`);
      } else {
        setToastMessage("Gagal menganalisa. Menggunakan data sandaran yang dioptimumkan.");
      }
    } catch (err) {
      console.error(err);
      setToastMessage("Ralat pelayan. Data sandaran masa nyata dimuatkan.");
    } finally {
      setIsAnalyzing(false);
      setTimeout(() => setToastMessage(""), 4000);
    }
  };

  const handleShareToSocials = (content: string, platform: string) => {
    const newLog = {
      id: "share-" + Date.now(),
      platform,
      content,
      time: new Date().toLocaleTimeString()
    };
    setShareLogs([newLog, ...shareLogs]);
    setToastMessage(`Berjaya disambung dan dihantar ke ${platform}!`);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setToastMessage("Skrip berjaya disalin ke clipboard!");
    setTimeout(() => setToastMessage(""), 3000);
  };

  const downloadCSV = () => {
    if (!analysisResult) return;
    
    let csvContent = "\uFEFF"; // UTF-8 BOM so Excel opens Malay accents correctly
    csvContent += "KATEGORI / LANGKAH,DESKRIPSI / VISUAL,SKRIP / AUDIO,DURASI / NOTA\n";
    
    // Add Funnel details
    csvContent += `Sasar Funnel,${funnelObjective},,\n`;
    csvContent += `Penerangan Produk,"${productContext.replace(/"/g, '""')}",,\n\n`;
    
    // Add Sales scripts
    csvContent += "=== SKRIP JUALAN AI ===\n";
    analysisResult.salesScripts.forEach(s => {
      csvContent += `"${s.platform.replace(/"/g, '""')}","","${s.script.replace(/"/g, '""')}",""\n`;
    });
    
    // Add Storyboard Scenes
    if (analysisResult.storyboard && analysisResult.storyboard.length > 0) {
      csvContent += "\n=== PAPAN CERITA (STORYBOARD) ===\n";
      analysisResult.storyboard.forEach(scene => {
        csvContent += `"Scene #${scene.sceneNumber}","${scene.visual.replace(/"/g, '""')}","${scene.audio.replace(/"/g, '""')}","${scene.duration}"\n`;
      });
    }

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `skrip_storyboard_${funnelObjective.toLowerCase()}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMessage("Fail CSV sedang dimuat turun!");
    setTimeout(() => setToastMessage(""), 3000);
  };

  const downloadPDF = () => {
    if (!analysisResult) return;
    
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setToastMessage("Harap benarkan popup untuk mencetak laporan PDF.");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }

    const scriptsRows = analysisResult.salesScripts.map(s => `
      <div style="margin-bottom: 25px; border-bottom: 1px solid #e2e8f0; padding-bottom: 15px;">
        <span style="font-size: 11px; text-transform: uppercase; font-weight: bold; color: #059669; background: #ecfdf5; padding: 3px 8px; border-radius: 4px; display: inline-block; margin-bottom: 8px;">
          ${s.platform}
        </span>
        <blockquote style="font-size: 13px; color: #334155; line-height: 1.6; margin: 0; padding-left: 10px; border-left: 3px solid #10b981; font-style: italic;">
          "${s.script}"
        </blockquote>
      </div>
    `).join("");

    const storyboardRows = (analysisResult.storyboard || []).map(scene => `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px; font-weight: bold; color: #1e293b; width: 10%; text-align: center;">Scene #${scene.sceneNumber}</td>
        <td style="padding: 12px; color: #475569; font-size: 12px; width: 45%; line-height: 1.5;">${scene.visual}</td>
        <td style="padding: 12px; color: #1e293b; font-size: 12px; width: 35%; font-weight: 500; line-height: 1.5; font-style: italic;">"${scene.audio}"</td>
        <td style="padding: 12px; color: #059669; font-size: 12px; font-weight: bold; width: 10%; text-align: center;">${scene.duration}</td>
      </tr>
    `).join("");

    const recommendationsRows = analysisResult.recommendations.map((r, i) => `
      <div style="margin-bottom: 12px; padding: 10px; background: #f8fafc; border-radius: 8px;">
        <div style="font-weight: bold; font-size: 12px; color: #0f172a; margin-bottom: 2px;">${i + 1}. ${r.title}</div>
        <p style="font-size: 11px; color: #475569; margin: 0;">${r.text}</p>
      </div>
    `).join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Laporan Skrip & Papan Cerita - ${funnelObjective}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
            body {
              font-family: 'Inter', sans-serif;
              color: #1e293b;
              margin: 0;
              padding: 40px;
              line-height: 1.5;
            }
            .header {
              border-bottom: 3px solid #059669;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .title {
              font-size: 26px;
              font-weight: 800;
              margin: 0;
              color: #0f172a;
            }
            .subtitle {
              font-size: 13px;
              color: #64748b;
              margin: 5px 0 0 0;
            }
            .meta-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              background: #f8fafc;
              padding: 15px;
              border-radius: 12px;
              margin-bottom: 30px;
              font-size: 12px;
            }
            .meta-label {
              font-weight: bold;
              color: #64748b;
              text-transform: uppercase;
              font-size: 10px;
              letter-spacing: 0.5px;
              margin-bottom: 3px;
            }
            .meta-val {
              color: #0f172a;
              font-size: 12px;
            }
            .section-title {
              font-size: 18px;
              font-weight: 700;
              color: #0f172a;
              margin-top: 35px;
              margin-bottom: 15px;
              display: flex;
              align-items: center;
              border-bottom: 2px solid #e2e8f0;
              padding-bottom: 8px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 15px;
              margin-bottom: 30px;
            }
            th {
              background-color: #f1f5f9;
              color: #475569;
              font-weight: 700;
              text-transform: uppercase;
              font-size: 10px;
              letter-spacing: 0.5px;
              padding: 12px;
              text-align: left;
              border-bottom: 2px solid #cbd5e1;
            }
            @media print {
              body { padding: 0; }
              button { display: none; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h1 class="title">SKRIP JUALAN & PAPAN CERITA</h1>
                <p class="subtitle">Platform Automasi SentimenPro &bull; Dijana secara pintar menerusi AI</p>
              </div>
              <div style="text-align: right;">
                <span style="font-size: 12px; font-weight: bold; color: #ffffff; background-color: #059669; padding: 5px 10px; border-radius: 9999px;">
                  Objektif: ${funnelObjective}
                </span>
                <p style="font-size: 10px; color: #64748b; margin: 5px 0 0 0;">Tarikh Cetak: ${new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div class="meta-grid">
            <div>
              <div class="meta-label">Konteks Produk & Perkhidmatan</div>
              <div class="meta-val" style="font-weight: 500;">${productContext}</div>
            </div>
            <div>
              <div class="meta-label">Maklumat Kempen</div>
              <div class="meta-val">
                <strong>Peringkat Funnel:</strong> ${funnelObjective === "TOFU" ? "TOFU - Pembinaan Kesedaran" : funnelObjective === "MOFU" ? "MOFU - Pendidikan & Pertimbangan" : "BOFU - Promosi & Closing Jualan"}<br/>
                <strong>Sampel Sentimen Positif:</strong> ${analysisResult ? analysisResult.overallSentiment.positivePercent : 88}%
              </div>
            </div>
          </div>

          <div class="section-title">1. Draf Penyalinan Skrip AI (WhatsApp, FB & TikTok)</div>
          <div>${scriptsRows}</div>

          <div style="page-break-before: always;"></div>

          <div class="section-title" style="margin-top: 0;">2. Papan Cerita Video Profesional (Storyboard)</div>
          <table>
            <thead>
              <tr>
                <th style="text-align: center;">Scene</th>
                <th>Penerangan Visual / Aksi Kamera</th>
                <th>Dialog & Skrip Suara Pembaca</th>
                <th style="text-align: center;">Durasi</th>
              </tr>
            </thead>
            <tbody>
              ${storyboardRows}
            </tbody>
          </table>

          <div class="section-title">3. Syor Pemasaran & Strategi Kempen</div>
          <div style="display: grid; grid-template-columns: 1fr; gap: 15px;">
            ${recommendationsRows}
          </div>

          <hr style="border: 0; border-top: 1px solid #e2e8f0; margin-top: 50px; margin-bottom: 20px;" />
          <div style="text-align: center; font-size: 10px; color: #94a3b8;">
            Laporan ini disediakan secara automatik berpandukan tingkah laku pengguna sebenar. Hak Cipta Terpelihara SentimenPro &copy; ${new Date().getFullYear()}
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    setToastMessage("Penyediaan Cetakan PDF sedia dilancarkan!");
    setTimeout(() => setToastMessage(""), 3000);
  };

  if (currentUser === null) {
    return <LoginScreen onLoginSuccess={(u) => setCurrentUser(u)} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800 relative overflow-x-hidden">
      
      {/* MOBILE SIDEBAR BACKDROP */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION - "Professional Polish" Aesthetic */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-68 bg-emerald-950 text-white flex flex-col shrink-0 border-r border-emerald-950/40 transform lg:translate-x-0 lg:static lg:flex transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`} 
        style={{ backgroundColor: "#064e3b" }}
      >
        <div className="p-6 border-b border-emerald-800/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-emerald-400 rounded-lg flex items-center justify-center font-bold text-emerald-950 italic text-lg shadow-sm">
              Ai
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight uppercase block leading-none">SentimenPro</span>
              <span className="text-[10px] text-emerald-300 tracking-wider uppercase font-medium">Analisis Gelagat</span>
            </div>
          </div>
          
          {/* Close button for mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-1.5 hover:bg-emerald-800 rounded-lg text-emerald-100 transition-colors"
            type="button"
            aria-label="Tutup Menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* SIDEBAR NAVIGATION LIST */}
        <nav className="flex-1 py-6 space-y-7 overflow-y-auto">
          <div>
            <div className="px-6 mb-2 text-xs font-bold text-emerald-400 uppercase tracking-widest opacity-80">
              Menu Utama
            </div>
            <div className="space-y-1">
              <button
                onClick={() => { setActiveTab("dashboard"); setIsSidebarOpen(false); }}
                className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-all ${
                  activeTab === "dashboard"
                    ? "bg-emerald-800 border-l-4 border-emerald-400 text-white font-semibold"
                    : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
                }`}
              >
                <BarChart2 size={16} />
                <span>Dashboard Visual</span>
              </button>

              <button
                onClick={() => { setActiveTab("psychology"); setIsSidebarOpen(false); }}
                className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-all ${
                  activeTab === "psychology"
                    ? "bg-emerald-800 border-l-4 border-emerald-400 text-white font-semibold"
                    : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
                }`}
              >
                <Brain size={16} />
                <span>Analisa Psikologi</span>
              </button>

              <button
                onClick={() => { setActiveTab("generator"); setIsSidebarOpen(false); }}
                className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-all ${
                  activeTab === "generator"
                    ? "bg-emerald-800 border-l-4 border-emerald-400 text-white font-semibold"
                    : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
                }`}
              >
                <User size={16} />
                <span>Penjanaan Avatar</span>
              </button>

              <button
                onClick={() => { setActiveTab("scripts"); setIsSidebarOpen(false); }}
                className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-all ${
                  activeTab === "scripts"
                    ? "bg-emerald-800 border-l-4 border-emerald-400 text-white font-semibold"
                    : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
                }`}
              >
                <FileText size={16} />
                <span>Skrip Jualan Ai</span>
              </button>
            </div>
          </div>

          <div>
            <div className="px-6 mb-2 text-xs font-bold text-emerald-400 uppercase tracking-widest opacity-80">
              Log & Platform
            </div>
            <div className="space-y-1">
              <button
                onClick={() => { setActiveTab("shares"); setIsSidebarOpen(false); }}
                className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-all ${
                  activeTab === "shares"
                    ? "bg-emerald-800 border-l-4 border-emerald-400 text-white font-semibold"
                    : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
                }`}
              >
                <Share2 size={16} />
                <span>Rekod Perkongsian</span>
                {shareLogs.length > 0 && (
                  <span className="ml-auto bg-emerald-400 text-emerald-950 font-bold px-1.5 py-0.5 rounded-full text-[10px]">
                    {shareLogs.length}
                  </span>
                )}
              </button>

              {currentUser?.role === "Admin" && (
                <button
                  onClick={() => { setActiveTab("admin"); setIsSidebarOpen(false); }}
                  className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-all ${
                    activeTab === "admin"
                      ? "bg-emerald-800 border-l-4 border-emerald-400 text-white font-semibold"
                      : "text-emerald-100 hover:bg-emerald-800/50 hover:text-white"
                  }`}
                >
                  <Building2 size={16} />
                  <span>Sistem Google Sheet</span>
                  <span className="ml-auto bg-amber-400 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider">
                    Sheets
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* INTEGRATION STATUS */}
          <div className="px-6 space-y-3 pt-4 border-t border-emerald-800/40">
            <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Sambungan Aktif</div>
            <div className="flex items-center gap-2.5 text-xs text-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Facebook Marketplace</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Instagram Shopping</span>
            </div>
          </div>
        </nav>

        {/* BOTTOM ENTERPRISE BRANDING */}
        <div className="p-5 border-t border-emerald-850">
          <div className="bg-emerald-900 rounded-xl p-3.5 border border-emerald-800/40">
            <span className="text-[11px] text-emerald-300 font-medium block uppercase tracking-wider">Akses Korporat</span>
            <p className="font-bold text-xs mt-0.5">Analitis Pintar Tanpa Had</p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* TOP STATUS HEADER BAR */}
        <header className="h-16 bg-white border-b border-slate-200/80 flex items-center justify-between px-4 sm:px-8 shrink-0">
          <div className="flex items-center gap-3">
            {/* Hamburger Button for mobile/tablet */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-1 text-slate-700 hover:bg-slate-100 rounded-lg outline-none transition-colors"
              aria-label="Buka Menu"
              type="button"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-sm sm:text-lg font-black text-slate-800 font-display">Analisis Masa Nyata Pelanggan</h1>
            <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-extrabold rounded-full uppercase tracking-wider border border-emerald-200">
              Live AI Active
            </span>
          </div>

          {/* RIGHT SIDE USER AND UTILITY */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-slate-600">Pelayan Sentimen Stabil</span>
            </div>
            
            <div className="hidden md:block h-4 w-[1px] bg-slate-200"></div>

             <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center font-bold text-xs text-emerald-800 shrink-0">
                {currentUser ? currentUser.name.slice(0, 2).toUpperCase() : "KA"}
              </div>
              <div className="hidden sm:block">
                <span className="text-xs font-bold text-slate-800 block leading-none">
                  {currentUser ? currentUser.name : "Khairul Afzan"}
                </span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">
                  {currentUser ? (currentUser.role === "Admin" ? "👑 Pentadbir (Admin)" : "👤 Pengguna Biasa") : "Pengurus Jualan"}
                </span>
              </div>
              {currentUser && (
                <button
                  onClick={() => {
                    localStorage.removeItem("sentimenpro_user");
                    setCurrentUser(null);
                    setToastMessage("Berjaya log keluar.");
                    setActiveTab("dashboard");
                    setTimeout(() => setToastMessage(""), 2000);
                  }}
                  className="p-1 px-2 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded text-[10px] font-bold ml-2 transition-all cursor-pointer"
                  title="Log Keluar"
                >
                  Keluar
                </button>
              )}
            </div>
          </div>
        </header>

        {/* NOTIFICATION TOAST POPUP */}
        {toastMessage && (
          <div className="m-4 mx-4 sm:mx-8 mb-0 p-3 bg-slate-900 text-white rounded-xl shadow-lg border border-slate-700 flex items-center justify-between transition-all animate-fadeIn">
            <div className="flex items-center space-x-2 text-xs">
              <Sparkles className="text-emerald-400 shrink-0" size={16} />
              <span className="font-medium">{toastMessage}</span>
            </div>
            <button
              onClick={() => setToastMessage("")}
              className="text-[10px] text-gray-400 hover:text-white font-bold ml-4"
              type="button"
            >
              Tutup
            </button>
          </div>
        )}

        {/* WORKSPACE AREA CONTAINER */}
        <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto space-y-6 sm:space-y-8">
          
          {/* HEADER ROW WITH 4 POLISHED KPI METRICS CARD */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-metrics">
            
            <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-3xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Sentimen Positif</span>
                <span className="text-2xl font-black text-emerald-600 block leading-tight">
                  {analysisResult ? `${analysisResult.overallSentiment.positivePercent}%` : "88.4%"}
                </span>
                <span className="text-[10px] text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded-md">
                  +2.4% meningkat minggu ini ↑
                </span>
              </div>
              <span className="text-2xl text-emerald-600">📈</span>
            </div>

            <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-3xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Purata Demografi</span>
                <span className="text-2xl font-black text-slate-800 block leading-tight">28 - 35</span>
                <span className="text-[10px] text-slate-500 font-medium bg-slate-100 px-1.5 py-0.5 rounded-md block w-fit">
                  Golongan Bekerja / Pejabat
                </span>
              </div>
              <span className="text-2xl text-slate-600">👥</span>
            </div>

            <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-3xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Pola Gelagat Dominan</span>
                <span className="text-2xl font-black text-emerald-700 block leading-tight">
                  {analysisResult ? analysisResult.behavior.decisionStyle.split(".")[0] : "Rasional"}
                </span>
                <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded-md">
                  Dipacu Kemudahan Masa
                </span>
              </div>
              <span className="text-2xl text-slate-600">🎯</span>
            </div>

            <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-3xs flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Skor Kepercayaan Brand</span>
                <span className="text-2xl font-black text-slate-800 block leading-tight underline decoration-emerald-400 decoration-3">Tinggi</span>
                <span className="text-[10px] text-blue-700 font-bold bg-blue-50 px-1.5 py-0.5 rounded-md">
                  Ulasan Positif Tinggi
                </span>
              </div>
              <span className="text-2xl text-slate-600">💎</span>
            </div>

          </div>

          {/* MAIN DOCK INJECTS SUB-VIEWS BASED ON ACTIVE SIDEBAR TAB */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-3xs">
            
            {/* TABS INDICATORS */}
            <div className="flex border-b border-gray-100 mb-6 overflow-x-auto pb-1 gap-2">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-4 py-2 text-xs font-bold shrink-0 transition-colors rounded-lg flex items-center space-x-1.5 ${
                  activeTab === "dashboard"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-gray-500 hover:text-emerald-700 hover:bg-gray-50"
                }`}
              >
                <span>📊 Papan Pemuka Sentimen</span>
              </button>

              <button
                onClick={() => setActiveTab("psychology")}
                className={`px-4 py-2 text-xs font-bold shrink-0 transition-colors rounded-lg flex items-center space-x-1.5 ${
                  activeTab === "psychology"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-gray-500 hover:text-emerald-700 hover:bg-gray-50"
                }`}
              >
                <span>🧠 Analisa Psikologi & Tindak Balas</span>
              </button>

              <button
                onClick={() => setActiveTab("generator")}
                className={`px-4 py-2 text-xs font-bold shrink-0 transition-colors rounded-lg flex items-center space-x-1.5 ${
                  activeTab === "generator"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-gray-500 hover:text-emerald-700 hover:bg-gray-50"
                }`}
              >
                <span>👤 Avatar AI Persona & Suara Video</span>
              </button>

              <button
                onClick={() => setActiveTab("scripts")}
                className={`px-4 py-2 text-xs font-bold shrink-0 transition-colors rounded-lg flex items-center space-x-1.5 ${
                  activeTab === "scripts"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-gray-500 hover:text-emerald-700 hover:bg-gray-50"
                }`}
              >
                <span>📝 Skrip Jualan AI & Copywriting</span>
              </button>

              <button
                onClick={() => setActiveTab("shares")}
                className={`px-4 py-2 text-xs font-bold shrink-0 transition-colors rounded-lg flex items-center space-x-1.5 ${
                  activeTab === "shares"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-gray-500 hover:text-emerald-700 hover:bg-gray-50"
                }`}
              >
                <span>🔗 Log Perkongsian Media Sosial</span>
              </button>

              {currentUser?.role === "Admin" && (
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`px-4 py-2 text-xs font-bold shrink-0 transition-colors rounded-lg flex items-center space-x-1.5 ${
                    activeTab === "admin"
                      ? "bg-[#107c41]/10 text-[#107c41]"
                      : "text-gray-500 hover:text-[#107c41] hover:bg-emerald-50/40"
                  }`}
                >
                  <span>📂 Google Sheet & Admin</span>
                </button>
              )}
            </div>

            {/* TAB PANELS RENDERING */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                {/* Product Definition & Client Reviews Injector */}
                <FeedbackArea
                  productName={productName}
                  setProductName={setProductName}
                  productContext={productContext}
                  setProductContext={setProductContext}
                  productIngredients={productIngredients}
                  setProductIngredients={setProductIngredients}
                  researchPaperName={researchPaperName}
                  setResearchPaperName={setResearchPaperName}
                  researchPaperText={researchPaperText}
                  setResearchPaperText={setResearchPaperText}
                  userUploadedLink={userUploadedLink}
                  setUserUploadedLink={setUserUploadedLink}
                  userUploadedText={userUploadedText}
                  setUserUploadedText={setUserUploadedText}
                  feedbacks={feedbacks}
                  setFeedbacks={setFeedbacks}
                  onTriggerAnalysis={handleTriggerAnalysis}
                  isAnalyzing={isAnalyzing}
                  funnelObjective={funnelObjective}
                  setFunnelObjective={setFunnelObjective}
                />

                <hr className="border-gray-100" />

                {/* Dashboard Metrics */}
                <h3 className="font-bold text-slate-800 text-base mb-2">Hasil Laporan Analisis Semasa</h3>
                <DashboardOverview
                  data={analysisResult}
                  feedbackCount={feedbacks.length}
                />
              </div>
            )}

            {activeTab === "psychology" && (
              <div className="space-y-4">
                {analysisResult ? (
                  <div className="space-y-6">
                    <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-100 flex items-start gap-3">
                      <Sparkles className="text-emerald-600 shrink-0 mt-0.5" size={18} />
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs">Rumusan Psikologi Hubungan Pengguna</h4>
                        <p className="text-xs leading-relaxed font-sans font-medium">
                          Berdasarkan ulasan semasa, motivasi terbesar pelanggan tertumpu pada <strong className="text-emerald-950">penyelamatan masa berharga</strong> manakala kerisauan utama adalah berpunca daripada kekaburan pembuktian kualiti fabrik jika tawarkan harga yang dinilai tinggi.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                      <div className="bg-[#fbfcfa] p-5 rounded-2xl border border-gray-100 shadow-3xs">
                        <div className="text-emerald-600 font-bold text-xs uppercase tracking-wider mb-3">
                          💡 Motif Pembelian Utama
                        </div>
                        <ul className="space-y-3">
                          {analysisResult.psychology.motives.map((m, i) => (
                            <li key={i} className="text-xs">
                              <span className="font-bold text-slate-900 block">{m.title}</span>
                              <span className="text-gray-500 font-sans">{m.description}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-[#fbfcfa] p-5 rounded-2xl border border-gray-100">
                        <div className="text-rose-600 font-bold text-xs uppercase tracking-wider mb-3">
                          🚧 Kebimbangan & Halangan Utama
                        </div>
                        <ul className="space-y-3">
                          {analysisResult.psychology.fears.map((f, i) => (
                            <li key={i} className="text-xs">
                              <span className="font-bold text-slate-900 block">{f.title}</span>
                              <span className="text-gray-500 font-sans">{f.description}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-[#fbfcfa] p-5 rounded-2xl border border-gray-100">
                        <div className="text-amber-600 font-bold text-xs uppercase tracking-wider mb-3">
                          🏆 Nilai & Ekspektasi Paling Dicari
                        </div>
                        <ul className="space-y-3">
                          {analysisResult.psychology.valuesSought.map((v, i) => (
                            <li key={i} className="text-xs">
                              <span className="font-bold text-slate-900 block">{v.title}</span>
                              <span className="text-gray-500 font-sans">{v.description}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-500">Tiada analitis psikologi dikesan buat masa ini. Sila klik butang "Proses Analisis" di Dashboard Sentimen.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "generator" && (
              <div className="space-y-6">
                <div className="p-4 bg-emerald-50 text-emerald-950 rounded-xl border border-emerald-100 text-xs">
                  <strong>Penerangan Modul Avatar:</strong> Ciri ini membolehkan anda merancang profil demo pelanggan mengikut umur, pekerjaan dan jantina yang optimum, serta menjana simulasi video AI yang menyuarakan sebab mereka mahu merembat produk tersebut. Klik mana-mana butang kemas kini di bawah.
                </div>
                
                <AvatarGenerator
                  productContext={productContext}
                  onShareToSocials={handleShareToSocials}
                />
              </div>
            )}

            {activeTab === "scripts" && (
              <div className="space-y-8">
                {analysisResult ? (
                  <div className="space-y-8">
                    
                    {/* DOWNLOAD & EXPORT UTILITY BAR */}
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-5 rounded-2xl border border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-3xs" id="export-utility-bar">
                      <div>
                        <h4 className="font-bold text-emerald-900 text-sm flex items-center gap-1.5">
                          <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg"><Sparkles size={14} /></span>
                          <span>Eksport & Simpan Laporan Pintar</span>
                        </h4>
                        <p className="text-xs text-emerald-700 mt-1">Muat turun draf skrip promosi & papan cerita anda untuk tindakan segera.</p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          onClick={downloadCSV}
                          className="px-4 py-2.5 bg-white hover:bg-emerald-50 text-emerald-800 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 border border-emerald-200 transition-all shadow-3xs"
                          type="button"
                          id="export-csv-btn"
                        >
                          <span>📊</span>
                          <span>Muat Turun .CSV</span>
                        </button>

                        <button
                          onClick={downloadPDF}
                          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all shadow-xs"
                          type="button"
                          id="export-pdf-btn"
                        >
                          <span>📄</span>
                          <span>Muat Turun / Cetak .PDF</span>
                        </button>
                      </div>
                    </div>

                    {/* CORE AD SCRIPTS */}
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
                        <div>
                          <h3 className="font-bold text-slate-800 text-sm">Draf Penyalinan Skrip AI (Bahasa Melayu)</h3>
                          <p className="text-xs text-gray-400">Skrip penutupan jualan berkualiti tinggi mengikut objektif {funnelObjective}.</p>
                        </div>
                        <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">
                          Sedia Digunakan
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                        {analysisResult.salesScripts.map((s, i) => (
                          <div key={i} className="p-5 bg-white border border-gray-200 rounded-2xl flex flex-col justify-between hover:border-emerald-200 transition-all shadow-3xs">
                            <div>
                              <span className="text-[10px] uppercase font-extrabold text-emerald-800 tracking-wider block mb-2 px-2 py-0.5 bg-emerald-50 w-max rounded">
                                {s.platform}
                              </span>
                              <div className="bg-gray-50 p-4 rounded-xl text-xs font-mono text-gray-700 leading-relaxed font-sans max-h-[180px] overflow-y-auto mb-4 border border-gray-100">
                                "{s.script}"
                              </div>
                            </div>

                            <div className="space-y-2">
                              <button
                                onClick={() => copyToClipboard(s.script)}
                                className="w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-lg text-xs flex items-center justify-center space-x-1 border border-emerald-100"
                                type="button"
                              >
                                <Copy size={12} />
                                <span>Salin Skrip Ini</span>
                              </button>

                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  onClick={() => handleShareToSocials(s.script, "Facebook")}
                                  className="py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-md text-[10px] font-bold"
                                  type="button"
                                >
                                  Berbagi FB
                                </button>
                                <button
                                  onClick={() => handleShareToSocials(s.script, "WhatsApp")}
                                  className="py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-[10px] font-bold"
                                  type="button"
                                >
                                  Hantar WA
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <hr className="border-gray-100" />

                    {/* STORYBOARD BLOCK */}
                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <div className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
                          <Play size={16} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800 text-sm">Sekuen Papan Cerita Video Profesional (Storyboard)</h3>
                          <p className="text-xs text-gray-400">Rangka visualisasi babak-demi-babak untuk menghasilkan video pendek yang berkesan.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6" id="storyboard-scenes-grid">
                        {(analysisResult.storyboard || []).map((scene, index) => (
                          <div 
                            key={index} 
                            className="bg-slate-50/50 rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between space-y-4 hover:border-emerald-300 transition-all shadow-3xs"
                            id={`storyboard-scene-${scene.sceneNumber}`}
                          >
                            <div className="space-y-3.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-full">
                                  Scene #{scene.sceneNumber}
                                </span>
                                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                                  ⏲️ Durasi: {scene.duration}
                                </span>
                              </div>

                              <div className="space-y-1">
                                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Arah Visual & Kamera:</span>
                                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium bg-white p-3 rounded-xl border border-slate-100">
                                  {scene.visual}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <span className="text-[9px] uppercase font-bold text-emerald-700 tracking-wider">Dialog / Suara Latar (Audio):</span>
                                <p className="text-xs text-emerald-950 font-sans italic p-3 rounded-xl bg-emerald-50/45 border border-emerald-100/35 leading-relaxed">
                                  "{scene.audio}"
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => copyToClipboard(scene.audio)}
                              className="w-full py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-[11px] flex items-center justify-center space-x-1 border border-slate-200 transition-colors"
                              type="button"
                              id={`copy-scenedialog-${scene.sceneNumber}-btn`}
                            >
                              <Copy size={11} />
                              <span>Salin Suara Latar</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-400">Tiada skrip dijana buat masa ini. Jalankan analisis di laman utama terlebih dahulu.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "shares" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Rekod & Perkongsian Media Sosial</h3>
                  <p className="text-xs text-gray-400">Jejak sejarah skrip, ulasan dan avatar promosi yang telah dikongsi ke media sosial secara masa nyata.</p>
                </div>

                {shareLogs.length === 0 ? (
                  <div className="p-12 text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                    <Share2 className="mx-auto text-slate-300 mb-2" size={32} />
                    <p className="text-xs text-slate-500 font-semibold">Tiada perkongsian lagi buat masa ini.</p>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-[280px] mx-auto">
                      Sila ke tab "Penjanaan Avatar" atau "Skrip Jualan Ai" untuk mencuba penyalinan pantas ke media sosial.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3.5 max-h-[355px] overflow-y-auto pr-1">
                    {shareLogs.map((log) => (
                      <div key={log.id} className="p-4 bg-white border border-gray-100 rounded-xl flex items-start justify-between space-x-3.5 shadow-3xs hover:border-emerald-100">
                        <div className="space-y-1.5 flex-1 select-all">
                          <div className="flex items-center space-x-2">
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded">
                              {log.platform}
                            </span>
                            <span className="text-[10px] text-gray-400 font-medium">Berdengung pada {log.time}</span>
                          </div>
                          <p className="text-xs font-sans text-gray-700 leading-relaxed italic bg-emerald-50/20 p-2.5 rounded-lg border border-emerald-50/35">
                            "{log.content}"
                          </p>
                        </div>
                        <span className="text-xs bg-emerald-100 text-emerald-800 p-1 rounded-full shrink-0">
                          <CheckCircle2 size={13} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "admin" && currentUser?.role === "Admin" && (
              <AdminGoogleSheet
                users={usersList}
                onRefresh={fetchUsersFromSheets}
                isRefreshing={isFetchingUsers}
              />
            )}

          </div>

        </div>

        {/* BOTTOM REAL-TIME INFRASTRUCTURE FOOTER */}
        <footer className="h-10 bg-white border-t border-slate-200/60 px-8 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
          <div>
            Protokol Analitis AI Versi 3.5-Semua Sentimen Terpelajar.
          </div>
          <div className="flex items-center space-x-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Berfungsi Pada Port 3000 (Sandboxed)</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
