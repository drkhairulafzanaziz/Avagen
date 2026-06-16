import React, { useState } from "react";
import { 
  User, Sparkles, Volume2, Video, RefreshCw, Check, 
  Share2, ArrowRight, Play, Download, ExternalLink, ThumbsUp
} from "lucide-react";
import { AvatarConfig } from "../types";

interface AvatarGeneratorProps {
  productContext: string;
  onShareToSocials: (content: string, platform: string) => void;
}

export default function AvatarGenerator({ productContext, onShareToSocials }: AvatarGeneratorProps) {
  const [cfg, setCfg] = useState<AvatarConfig>({
    age: 28,
    gender: "Perempuan",
    occupation: "Pengurus Digital",
    decisionMaker: true,
    productType: "Tudung Bawal Premium",
    category: "Fesyen & Pakaian",
    industry: "Retail & Runcit Muslimah",
    price: "RM 59.00",
    scriptMessage: "Sebab utama saya mesti miliki produk ini adalah kerana ia direka khas untuk memudahkan kerja harian saya! Ia bukan sekadar pelaburan, malah penyelesaian sebenar kepada stress saya.",
    isGenerating: false,
  });

  const [avatarUrl, setAvatarUrl] = useState<string>("https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah&backgroundColor=c0eada");
  const [videoGenerated, setVideoGenerated] = useState<boolean>(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [shareSuccess, setShareSuccess] = useState<string>("");

  const handleGenerateAvatar = async () => {
    setCfg(prev => ({ ...prev, isGenerating: true }));
    setStatusMsg("Sedang menjana wajah imej avatar AI...");
    try {
      const response = await fetch("/api/generate-avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: cfg.age,
          gender: cfg.gender,
          occupation: cfg.occupation,
          decisionMaker: cfg.decisionMaker,
          productDescription: productContext,
          productType: cfg.productType,
          category: cfg.category,
          industry: cfg.industry,
          price: cfg.price
        })
      });
      const data = await response.json();
      if (data.imageUrl) {
        setAvatarUrl(data.imageUrl);
        setStatusMsg("Imej avatar berjaya dijanakan melalui AI!");
      }
    } catch (err) {
      console.error(err);
      setStatusMsg("Had sambungan API. Menggunakan model simulasi SVG berkualiti tinggi.");
      setAvatarUrl(`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cfg.occupation + cfg.age)}&backgroundColor=badeac`);
    } finally {
      setCfg(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const handleGenerateVideoAi = async () => {
    setCfg(prev => ({ ...prev, isGenerating: true }));
    setStatusMsg("Sedang menjana video testimonial & suara bahasa Melayu...");
    try {
      const response = await fetch("/api/generate-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: cfg.age,
          gender: cfg.gender,
          occupation: cfg.occupation,
          productSummary: `${productContext} (Jenis: ${cfg.productType || "Am"}, Kategori: ${cfg.category || "Am"}, Industri: ${cfg.industry || "Am"}, Harga: ${cfg.price || "Am"})`,
          scriptMessage: cfg.scriptMessage
        })
      });
      const data = await response.json();
      if (data.audioUrl) {
        setAudioUrl(data.audioUrl);
      }
      setVideoGenerated(true);
      setStatusMsg("Video & Audio Testimonial Luahan Pelanggan Berjaya Dijanakan!");
    } catch (err) {
      console.error(err);
      setVideoGenerated(true);
      setStatusMsg("Video simulasi dijana berjaya!");
    } finally {
      setCfg(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const playSpeechSynthesisFallback = () => {
    setIsPlayingVideo(true);
    const synth = window.speechSynthesis;
    if (synth) {
      try {
        synth.cancel(); // Clears any queue
        const utter = new SpeechSynthesisUtterance(cfg.scriptMessage);
        utter.lang = "ms-MY"; // Malay speech standard
        utter.onend = () => setIsPlayingVideo(false);
        utter.onerror = () => setIsPlayingVideo(false);
        synth.speak(utter);
      } catch (err) {
        console.warn("Speech synthesis error", err);
        setTimeout(() => setIsPlayingVideo(false), 3000);
      }
    } else {
      setTimeout(() => setIsPlayingVideo(false), 4000);
    }
  };

  const playVoiceAudio = () => {
    if (audioUrl) {
      try {
        const player = new Audio(audioUrl);
        setIsPlayingVideo(true);
        
        player.addEventListener("error", (e) => {
          console.warn("Audio element failed to load. Falling back to SpeechSynthesis.", e);
          playSpeechSynthesisFallback();
        });

        const playPromise = player.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              player.onended = () => setIsPlayingVideo(false);
            })
            .catch((err) => {
              console.warn("Play promise rejected. Falling back to SpeechSynthesis.", err);
              playSpeechSynthesisFallback();
            });
        }
      } catch (err) {
        console.warn("Audio initialization failed. Falling back to SpeechSynthesis.", err);
        playSpeechSynthesisFallback();
      }
    } else {
      playSpeechSynthesisFallback();
    }
  };

  const handleShareClick = (platform: string) => {
    const textToShare = `🔥 Kenapa saya beli ${productContext || "produk ini"}?\n\n"${cfg.scriptMessage}"\n\n- Dijana Pintar oleh Analisis Gelagat AI`;
    onShareToSocials(textToShare, platform);
    setShareSuccess(`Berjaya dikongsi ke ${platform}!`);
    setTimeout(() => setShareSuccess(""), 3500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col h-full">
      {/* CARD HEADER */}
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 className="font-bold text-slate-800 tracking-tight flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Avatar Persona & Video Luahan Pelanggan</span>
          </h3>
          <p className="text-xs text-gray-500">Jana visual avatar & luahan video sebab pembeli patut beli produk anda.</p>
        </div>
      </div>

      <div className="p-6 flex-1 grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Controls for avatar generation */}
        <div className="md:col-span-6 space-y-4">
          <div className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
                Umur Pelanggan Sasaran
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="16"
                  max="70"
                  value={cfg.age}
                  onChange={(e) => setCfg(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                  className="w-full accent-emerald-600"
                />
                <span className="text-sm font-semibold text-gray-700 bg-emerald-50 px-2.5 py-1 rounded-lg shrink-0">
                  {cfg.age} Tahun
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
                Jantina
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Lelaki", "Perempuan"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setCfg(prev => ({ ...prev, gender: g }))}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      cfg.gender === g
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
                Pekerjaan Pelanggan
              </label>
              <input
                type="text"
                value={cfg.occupation}
                onChange={(e) => setCfg(prev => ({ ...prev, occupation: e.target.value }))}
                placeholder="cth: Cikgu, Jurutera, Usahawan, Suri Rumah..."
                className="w-full text-xs p-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* SEBELUM AVATAR DIHASILKAN - MAKLUMAT PRODUK SASARAN */}
            <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/60 space-y-2.5">
              <span className="block text-[10px] font-extrabold text-emerald-900 uppercase tracking-wider">
                🎯 Sasaran Spesifikasi Produk & Nilai
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 mb-0.5 uppercase">
                    Jenis Produk
                  </label>
                  <input
                    type="text"
                    value={cfg.productType || ""}
                    onChange={(e) => setCfg(prev => ({ ...prev, productType: e.target.value }))}
                    placeholder="cth: Tudung Bawal"
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 mb-0.5 uppercase">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={cfg.category || ""}
                    onChange={(e) => setCfg(prev => ({ ...prev, category: e.target.value }))}
                    placeholder="cth: Fesyen"
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 mb-0.5 uppercase">
                    Industri
                  </label>
                  <input
                    type="text"
                    value={cfg.industry || ""}
                    onChange={(e) => setCfg(prev => ({ ...prev, industry: e.target.value }))}
                    placeholder="cth: Pakaian"
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-500 mb-0.5 uppercase">
                    Harga Sasaran
                  </label>
                  <input
                    type="text"
                    value={cfg.price || ""}
                    onChange={(e) => setCfg(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="cth: RM 59.00"
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
              <div>
                <span className="block text-xs font-bold text-gray-700">Pembuat Keputusan Utama</span>
                <span className="text-[10px] text-gray-400">Default membeli mengikut kuasa bajet sendiri</span>
              </div>
              <input
                type="checkbox"
                checked={cfg.decisionMaker}
                onChange={(e) => setCfg(prev => ({ ...prev, decisionMaker: e.target.checked }))}
                className="w-4 h-4 text-emerald-600 border-gray-300 rounded-md focus:ring-emerald-500 accent-emerald-600"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
                Luahan Sebab & Skrip Membeli (Opsyenal)
              </label>
              <textarea
                value={cfg.scriptMessage}
                onChange={(e) => setCfg(prev => ({ ...prev, scriptMessage: e.target.value }))}
                placeholder="Tulis ulasan mengapa pelanggan ini rasa sangat wajib beli produk anda..."
                rows={3}
                className="w-full text-xs p-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleGenerateAvatar}
              disabled={cfg.isGenerating}
              className="py-2.5 border border-emerald-600 hover:bg-emerald-50 text-emerald-700 rounded-xl font-bold text-xs transition-colors"
              type="button"
            >
              Jana Imej Avatar
            </button>
            <button
              onClick={handleGenerateVideoAi}
              disabled={cfg.isGenerating}
              className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors"
              type="button"
            >
              Jana Video AI
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Avatar Display & Video Testimonial Animation */}
        <div className="md:col-span-6 bg-[#f8faf8] border border-gray-100 rounded-2xl p-5 flex flex-col items-center justify-between min-h-[340px] relative">
          
          {/* GENERATION IN PROGRESS OVERLAY */}
          {cfg.isGenerating && (
            <div className="absolute inset-0 bg-white/80 rounded-2xl flex flex-col items-center justify-center z-10 space-y-3">
              <RefreshCw className="text-emerald-600 animate-spin" size={32} />
              <span className="text-xs font-bold text-emerald-900">Sila tunggu, AI sedang memproses simulasi...</span>
            </div>
          )}

          <div className="w-full text-center space-y-3 flex-1 flex flex-col items-center justify-center">
            
            {/* AVATAR IMAGE CONTAINER AND DYNAMIC VIDEO PULSER */}
            <div className="relative">
              <div className={`w-32 h-32 rounded-full border-4 ${isPlayingVideo ? "border-emerald-500 scale-105" : "border-emerald-100"} bg-white shadow-md mx-auto overflow-hidden relative transition-all`}>
                <img 
                  src={avatarUrl} 
                  alt="AI Avatar" 
                  className="w-full h-full object-cover"
                />
                
                {/* VIDEO SPEAKER OVERLAY */}
                {isPlayingVideo && (
                  <div className="absolute inset-0 bg-emerald-900/40 flex items-center justify-center transition-all">
                    <div className="flex space-x-1 items-end h-8">
                      <span className="w-1 bg-white rounded-full wave-bar" style={{ height: "60%" }}></span>
                      <span className="w-1 bg-white rounded-full wave-bar" style={{ height: "100%" }}></span>
                      <span className="w-1 bg-white rounded-full wave-bar" style={{ height: "40%" }}></span>
                      <span className="w-1 bg-white rounded-full wave-bar" style={{ height: "80%" }}></span>
                      <span className="w-1 bg-white rounded-full wave-bar" style={{ height: "50%" }}></span>
                    </div>
                  </div>
                )}
              </div>

              {/* VIDEO STATUS RIBBON */}
              {videoGenerated && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-[10px] text-white font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider flex items-center space-x-1 shadow-xs whitespace-nowrap">
                  <Video size={10} className="inline" />
                  <span>Ai Video Sedia</span>
                </span>
              )}
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-base text-gray-900">
                {cfg.gender === "Lelaki" ? "Ahmad" : "Siti"} {cfg.occupation}
              </h4>
              <p className="text-xs text-gray-500">Profil Pelanggan {cfg.age} Tahun</p>
              
              <div className="flex items-center justify-center space-x-2 pt-1 font-sans">
                {cfg.decisionMaker ? (
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full border border-blue-100 uppercase tracking-wide">
                    Pembuat Keputusan Utama
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-semibold rounded-full uppercase tracking-wide">
                    Pembeli Berpengaruh
                  </span>
                )}
              </div>
            </div>

            {/* MESSAGE CONTAINER */}
            <div className="bg-white/95 border border-gray-100 p-3 rounded-xl max-w-sm text-center relative shadow-3xs mt-2">
              <p className="text-xs text-gray-700 leading-relaxed italic">
                "{cfg.scriptMessage}"
              </p>
            </div>
          </div>

          <div className="w-full mt-4 space-y-3">
            {/* PLAYBACK TRIGGERS */}
            {videoGenerated ? (
              <button
                onClick={playVoiceAudio}
                className="w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-slate-900/10"
                type="button"
              >
                {isPlayingVideo ? (
                  <>
                    <span className="animate-ping w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1"></span>
                    <span>Pelanggan Sedang Meluahkan...</span>
                  </>
                ) : (
                  <>
                    <Play size={13} fill="currentColor" />
                    <span>Mainkan Suara & Luahan Impak Video</span>
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleGenerateVideoAi}
                className="w-full flex items-center justify-center space-x-2 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl text-xs font-bold transition-all"
                type="button"
              >
                <span>Sediakan Simulasi Percakapan Video</span>
              </button>
            )}

            {/* SOCIAL MEDIA RAPID SHARING BAR */}
            <div id="social-share-section" className="pt-3 border-t border-gray-200/60">
              <p className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 text-center mb-2">
                Kongsi Testimonial Pantas ke Media Sosial:
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleShareClick("Facebook")}
                  className="px-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center space-x-1 transition-colors"
                  type="button"
                >
                  <span>Facebook</span>
                </button>
                <button
                  onClick={() => handleShareClick("Instagram / TikTok")}
                  className="px-2 py-1.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white rounded-lg text-[10px] font-bold flex items-center justify-center space-x-1 transition-colors"
                  type="button"
                >
                  <span>Instagram</span>
                </button>
                <button
                  onClick={() => handleShareClick("WhatsApp")}
                  className="px-2 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center space-x-1 transition-colors"
                  type="button"
                >
                  <span>WhatsApp</span>
                </button>
              </div>

              {shareSuccess && (
                <div className="mt-2.5 p-1 px-3 bg-emerald-50 text-emerald-800 text-[10px] font-bold text-center rounded-md border border-emerald-100 flex items-center justify-center space-x-1">
                  <Check size={12} className="text-emerald-600 shrink-0" />
                  <span>{shareSuccess}</span>
                </div>
              )}
            </div>
          </div>

          {/* STATUS NOTIFICATION CORNER */}
          {statusMsg && (
            <div className="absolute top-2 right-2 max-w-[200px] bg-emerald-950 text-white text-[9px] px-2 py-1 rounded-md shadow-xs opacity-90 font-sans">
              {statusMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
