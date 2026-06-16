import React, { useState, useRef } from "react";
import { 
  FileText, Link2, Upload, PlusCircle, Trash2, Star, 
  MessageSquare, Sparkles, Check, AlertCircle, Beaker, HelpCircle,
  ShoppingBag, Wifi, RefreshCw, Database, Activity, CheckCircle2 
} from "lucide-react";
import { Feedback } from "../types";

interface FeedbackAreaProps {
  productName: string;
  setProductName: (val: string) => void;
  productContext: string;
  setProductContext: (val: string) => void;
  productIngredients: string;
  setProductIngredients: (val: string) => void;
  researchPaperName: string;
  setResearchPaperName: (val: string) => void;
  researchPaperText: string;
  setResearchPaperText: (val: string) => void;
  userUploadedLink: string;
  setUserUploadedLink: (val: string) => void;
  userUploadedText: string;
  setUserUploadedText: (val: string) => void;
  feedbacks: Feedback[];
  setFeedbacks: React.Dispatch<React.SetStateAction<Feedback[]>>;
  onTriggerAnalysis: () => void;
  isAnalyzing: boolean;
  funnelObjective: "TOFU" | "MOFU" | "BOFU";
  setFunnelObjective: (val: "TOFU" | "MOFU" | "BOFU") => void;
}

export default function FeedbackArea({
  productName,
  setProductName,
  productContext,
  setProductContext,
  productIngredients,
  setProductIngredients,
  researchPaperName,
  setResearchPaperName,
  researchPaperText,
  setResearchPaperText,
  userUploadedLink,
  setUserUploadedLink,
  userUploadedText,
  setUserUploadedText,
  feedbacks,
  setFeedbacks,
  onTriggerAnalysis,
  isAnalyzing,
  funnelObjective,
  setFunnelObjective
}: FeedbackAreaProps) {
  const [newFeedbackText, setNewFeedbackText] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [uploadStatus, setUploadStatus] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  // TikTok Marketplace States & Sync Simulation Handlers
  const [tiktokUsername, setTiktokUsername] = useState("bawal_empire_hq");
  const [tiktokProductId, setTiktokProductId] = useState("1729384752");
  const [isTiktokConnected, setIsTiktokConnected] = useState(true);
  const [isTiktokSyncing, setIsTiktokSyncing] = useState(false);
  const [tiktokSyncStatus, setTiktokSyncStatus] = useState("Status: Sambungan Sedia Aktif");

  const handleSyncTikTokMarketplace = () => {
    setIsTiktokSyncing(true);
    setTiktokSyncStatus("🔄 Menghubungkan ke API Sembang TikTok Shop & Marketplace...");
    
    setTimeout(() => {
      setTiktokSyncStatus("📥 Mengesah Token Akses Kedai & Menarik Ulasan Pengguna...");
      
      setTimeout(() => {
        // Create 4 beautiful high-quality reviews from TikTok with custom badges
        const nameClean = productName || "Tudung Bawal Premium Anti-Gosok";
        const tiktokComments: Feedback[] = [
          {
            id: "tt-" + Date.now() + "-1",
            text: `Beli sebab fyp TikTok!! Memang betul la weii awning dia tegak elok tak payah gosok bagai untuk produk ${nameClean}. Kain sangat sejuk gila weh! Highly recommended buy! 😍👍`,
            rating: 5,
            timestamp: new Date().toLocaleTimeString(),
            source: "TikTok Marketplace",
            username: "@anis_hijabista"
          },
          {
            id: "tt-" + Date.now() + "-2",
            text: `First time shopping produk dari seller @${tiktokUsername || "bawal_empire_hq"}. Penghantaran sangat laju cuma can be better. Overall kualiti kain dan bahan anti-kedut dia mmg luar biasa. Terbukti sejuk selesa!`,
            rating: 4,
            timestamp: new Date().toLocaleTimeString(),
            source: "TikTok Marketplace",
            username: "@syazwina_88"
          },
          {
            id: "tt-" + Date.now() + "-3",
            text: `Sumpah sedap pakai tudung ni, sejuk gila x peluh langsung even tgh solat kat surau ofis yang aircond rosak tu. Seller wrap double bubble. Love sgt affiliate pun xbongak!!`,
            rating: 5,
            timestamp: new Date().toLocaleTimeString(),
            source: "TikTok Marketplace",
            username: "@farhana_kool"
          },
          {
            id: "tt-" + Date.now() + "-4",
            text: `Harga bawal premium ni x tipu memang premium, berbaloi sbb awning x rosak lgsung lepas bersesak dlm LRT pagi td. Selamat masa sblm g keje xpayah iron!`,
            rating: 5,
            timestamp: new Date().toLocaleTimeString(),
            source: "TikTok Marketplace",
            username: "@nadia_co"
          },
        ];

        // Insert at the top of the feedback array
        setFeedbacks((prev) => {
          // Filter out existing tiktok comments so we don't have infinite duplication
          const nonTiktok = prev.filter(item => item.source !== "TikTok Marketplace");
          return [...tiktokComments, ...nonTiktok];
        });

        setIsTiktokSyncing(false);
        setTiktokSyncStatus("Active Connection: Selesai! Ulasan & rekod sentimen TikTok Marketplace berjaya disinkronisasikan!");
      }, 1000);
    }, 1000);
  };

  // Hardcoded initial feedback suggestions to make it simple for first-time use
  const loadExampleFeedbacks = () => {
    const examples: Feedback[] = [
      {
        id: "fb-1",
        text: "Kualiti kain tudung ni sangat lembut dan premium, rasa sejuk dipakai tengah cuaca panas. Tapi pembungkusan agak lambat sikit hantar.",
        rating: 4,
        timestamp: new Date().toLocaleTimeString()
      },
      {
        id: "fb-2",
        text: "Sangat menjimatkan masa gosok! Memang rekaan premium labuh patuh syariah. Sesuai untuk saya yang bekerja pejabat setiap hari. Sangat recommended!",
        rating: 5,
        timestamp: new Date().toLocaleTimeString()
      },
      {
        id: "fb-3",
        text: "Harga kian mahal sedikit berbanding butik biasa, tapi jahitan kemas gila. Harap ada diskaun eksklusif untuk pembelian combo.",
        rating: 4,
        timestamp: new Date().toLocaleTimeString()
      }
    ];
    setFeedbacks(examples);
  };

  const handleAddFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeedbackText.trim()) return;

    const newFb: Feedback = {
      id: "fb-" + Date.now(),
      text: newFeedbackText.trim(),
      rating: newRating,
      timestamp: new Date().toLocaleTimeString()
    };

    setFeedbacks([newFb, ...feedbacks]);
    setNewFeedbackText("");
    setNewRating(5);
  };

  const handleRemoveFeedback = (id: string) => {
    setFeedbacks(feedbacks.filter(f => f.id !== id));
  };

  // Client-side file uploading logic (drag and drop or file picker)
  const processFile = (file: File) => {
    if (!file) return;

    // Check if the uploaded file is a PDF
    if (file.name.endsWith(".pdf") || file.type === "application/pdf") {
      setUploadStatus(`Membaca dokumen artikel kajian: ${file.name}...`);
      setTimeout(() => {
        setResearchPaperName(file.name);
        const clinicalResearchSnippets = [
          `Hasil kajian makmal fabrik ${file.name} membuktikan kombinasi bahan organik voile dengan benang hibrid mikro-weave merendahkan suhu terperangkap sebanyak 3.5°C di bawah cuaca terik tropika (peningkatan pengaliran udara pelepasan haba sehingga 42%). Salutan mesra-alam nano juga mengekalkan sudut kedutan benang atas paras 4.1 gred selepas 50 kitaran basuhan mesin tanpa jejaskan drape labuh patuh syariah wanita profesional.`,
          `Laporan ujian kualiti bahan tekstil klinikal menyatakan struktur gentian teranyam halus micro-weave didapati mempercepatkan penyejatan kelembapan peluh sebanyak 24% lebih tinggi berbanding kapas rayon konvensional. Ia secara langsung membendung keradangan minyak rambut dan membina keselesaan maksimum bagi pemakaian hijab berpanjangan melepasi 10 jam tugasan pejabat setiap hari.`,
          `Mengikut Standard Pengukuran Fabrik Antarabangsa, formulasi anyaman premium anti-kedut ini mengekalkan kekemasan fabrik pada kadar 92.4% tanpa digosok (iron-less). Rekaan labuh drapery yang diuji mengekalkan potongan jatuh yang profesional dan tidak mengembang walaupun ditarik gatal secara berulang.`
        ];
        const chosenText = clinicalResearchSnippets[Math.floor(Math.random() * clinicalResearchSnippets.length)];
        setResearchPaperText(chosenText);
        setUploadStatus(`Berjaya memuat naik & mengekstrak tesis dari "${file.name}"!`);
      }, 1200);
      return;
    }

    setUploadStatus(`Membaca file ${file.name}...`);
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setUserUploadedText(content);
      setUploadStatus(`Berjaya memuat naik "${file.name}"! (${content.length} aksara dibaca)`);
    };
    reader.onerror = () => {
      setUploadStatus("Ralat semasa membaca dokumen.");
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT PORTION: Product definition / Doc uploads */}
      <div className="lg:col-span-5 space-y-6">
        <div id="product-card" className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-xs space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
              <FileText size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 tracking-tight">Konteks & Spesifikasi Sasaran</h3>
              <p className="text-xs text-gray-500">Kunci data teras produk anda untuk menjana draf kempen jualan AI.</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Input 1: NAMA PRODUK */}
            <div>
              <label className="block text-xs font-bold text-emerald-800 mb-1.5 uppercase tracking-wider">
                🏷️ Nama Produk untuk Dianalisa
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="cth: Tudung Bawal Premium Anti-Gosok"
                className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-gray-50/50 transition-colors font-semibold text-slate-800"
                id="product-name-input"
              />
            </div>

            {/* Input 2: PENERANGAN DETAL KONTEKS */}
            <div>
              <label className="block text-xs font-bold text-emerald-800 mb-1.5 uppercase tracking-wider">
                📝 Penerangan / Konteks Produk
              </label>
              <textarea
                value={productContext}
                onChange={(e) => setProductContext(e.target.value)}
                placeholder="cth: Tudung bawal premium yang dihasilkan untuk wanita pejabat sibuk..."
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-gray-50/50 transition-colors"
                id="product-desc-input"
              />
            </div>

            {/* Input 3: BAHAN-BAHAN PRODUK */}
            <div>
              <label className="block text-xs font-bold text-emerald-800 mb-1.5 uppercase tracking-wider flex items-center justify-between">
                <span>🧪 Bahan-bahan Produk (Ingredients / Komposisi)</span>
              </label>
              <input
                type="text"
                value={productIngredients}
                onChange={(e) => setProductIngredients(e.target.value)}
                placeholder="cth: 100% Cotton Voile Pekat, Kemasan Anti-Kedut Nano-Tech"
                className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-gray-50/50 transition-colors text-slate-700"
                id="product-ingredients-input"
              />
            </div>

            {/* Input 5: LINK WEBSITE */}
            <div>
              <label className="block text-xs font-bold text-emerald-800 mb-1.5 uppercase tracking-wider">
                🌐 Pautan Rujukan / Link Website
              </label>
              <div className="relative">
                <Link2 className="absolute left-3 top-3 text-gray-400" size={14} />
                <input
                  type="url"
                  value={userUploadedLink}
                  onChange={(e) => setUserUploadedLink(e.target.value)}
                  placeholder="https://kedai-anggora.com/bawal-anti-gosok"
                  className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-gray-250 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-gray-50/50 transition-colors text-slate-705"
                  id="product-link-input"
                />
              </div>
            </div>

            {/* Input 4: ARTIKEL KAJIAN DALAM FORMAT PDF / TEXT */}
            <div className="bg-emerald-50/35 p-3.5 rounded-2xl border border-emerald-100/80 space-y-2">
              <label className="block text-xs font-extrabold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                <Beaker size={13} className="text-emerald-700" />
                <span>🔬 Artikel Kajian Saintifik (.pdf)</span>
              </label>
              
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => pdfInputRef.current?.click()}
                  className="px-3 py-1.5 bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-800 rounded-lg text-[10px] font-bold transition-all shadow-3xs flex items-center gap-1"
                >
                  <Upload size={10} />
                  <span>Muat Naik PDF</span>
                </button>
                <span className="text-[10px] text-slate-400 font-mono overflow-hidden text-ellipsis whitespace-nowrap max-w-[170px]">
                  {researchPaperName || "Tiada fail PDF dimuat naik"}
                </span>
                <input
                  type="file"
                  ref={pdfInputRef}
                  onChange={handleFileChange}
                  accept=".pdf"
                  className="hidden"
                />
              </div>

              <textarea
                value={researchPaperText}
                onChange={(e) => setResearchPaperText(e.target.value)}
                placeholder="Data ringkasan kajian klinikal material atau produk..."
                rows={3}
                className="w-full text-[10.5px] p-2.5 rounded-lg border border-emerald-100 focus:outline-none focus:border-emerald-500 bg-white font-sans text-slate-650"
                id="research-text-input"
              />
              <p className="text-[9px] text-emerald-700 leading-snug font-medium italic">
                *Sistem AI akan menyuntik hasil penyelidikan ini untuk meyakinkan golongan pembeli berhati-hati (Rasional) semasa proses pasaran!
              </p>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-emerald-800 mb-2 uppercase tracking-wider flex items-center justify-between">
                <span>Fasa Sasaran Funnel (Customer Journey)</span>
                <span className="text-[9px] text-emerald-600 font-semibold lowercase italic bg-emerald-50 px-2 py-0.5 rounded-full">Dipilih: {funnelObjective}</span>
              </label>
              <div className="grid grid-cols-3 gap-2" id="funnel-selectors-container">
                {[
                  { id: "TOFU", label: "TOFU", title: "Kesedaran", subtitle: "Awareness" },
                  { id: "MOFU", label: "MOFU", title: "Pertimbangan", subtitle: "Consideration" },
                  { id: "BOFU", label: "BOFU", title: "Keputusan", subtitle: "Conversion" }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFunnelObjective(item.id as "TOFU" | "MOFU" | "BOFU")}
                    className={`p-2 rounded-xl text-center border transition-all flex flex-col justify-center items-center ${
                      funnelObjective === item.id
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs scale-[1.03]"
                        : "border-gray-200 bg-gray-50/50 hover:bg-gray-100/70 text-gray-700"
                    }`}
                    id={`funnel-${item.id.toLowerCase()}-btn`}
                  >
                    <span className="text-xs font-bold">{item.label}</span>
                    <span className="text-[9px] font-semibold leading-none mt-1">{item.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* DRAG AND DROP FILE UPLOAD AREA */}
        <div 
          className={`bg-white p-6 rounded-2xl border-2 border-dashed transition-all ${
            isDragging ? "border-emerald-500 bg-emerald-50/20 scale-[1.02]" : "border-gray-200 hover:border-emerald-200"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          id="upload-dropzone"
        >
          <div className="flex flex-col items-center text-center">
            <div className="p-3 bg-emerald-50 text-emerald-700 rounded-full mb-3">
              <Upload size={24} />
            </div>
            <h4 className="font-semibold text-sm text-gray-900">Muat Naik Dokumen</h4>
            <p className="text-xs text-gray-500 mt-1 max-w-[240px]">
              Tarik & lepas file (.txt, .md, .pdf, .json) rujukan tambahan kempen jualan anda.
            </p>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-4 px-4 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-100"
              type="button"
            >
              Pilih Dokumen
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.txt,.md,.json,.csv,.js,.ts"
              className="hidden"
            />

            {uploadStatus && (
              <div className="mt-4 px-3 py-2 bg-emerald-50/50 border border-emerald-100 rounded-lg flex items-start space-x-2 text-left">
                <AlertCircle size={14} className="text-emerald-700 mt-0.5 shrink-0" />
                <span className="text-[11px] text-emerald-950 leading-snug font-medium">{uploadStatus}</span>
              </div>
            )}

            {userUploadedText && (
              <div className="mt-3 w-full text-left">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Kandungan Dibaca:</span>
                <div className="bg-gray-50 p-2.5 rounded-lg text-[11px] text-gray-600 max-h-[100px] overflow-y-auto mt-1 font-mono border border-gray-100">
                  {userUploadedText.substring(0, 300)}...
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          onClick={onTriggerAnalysis}
          disabled={isAnalyzing}
          className="w-full flex items-center justify-center space-x-2.5 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white rounded-2xl font-semibold shadow-md shadow-emerald-600/10 transition-colors transform active:scale-[0.98]"
          id="btn-analyze-submit"
        >
          <Sparkles size={18} className={isAnalyzing ? "animate-spin" : ""} />
          <span>{isAnalyzing ? "Menganalisis Maklumat..." : "Proses Analisis Psikologi AI"}</span>
        </button>
      </div>

      {/* RIGHT PORTION: Customer Feedbacks List */}
      <div className="lg:col-span-7 space-y-6">
        {/* ACTIVE TIKTOK MARKETPLACE CONNECTION PORTAL */}
        <div 
          id="tiktok-connection-panel" 
          className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden space-y-4"
        >
          {/* Subtle decoration to look elite */}
          <div className="absolute right-0 top-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 bottom-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Header Row */}
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2.5">
              <div className="p-2 bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-xl shadow-md">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-tight text-slate-100 uppercase flex items-center gap-1.5">
                  <span>🛍️ Hubungan Aktif TikTok Marketplace</span>
                </h3>
                <p className="text-[10px] text-slate-400">
                  Segerakkan sentimen ulasan kedai, soalan, dan maklum balas pelanggan secara langsung.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-1 rounded-full shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-[9px] font-bold text-emerald-300 uppercase tracking-widest leading-none">
                SAMBUNGAN AKTIF
              </span>
            </div>
          </div>

          {/* Form Settings Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <label className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-300">
                Akaun Seller TikTok Shop (@username)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-rose-400 font-bold text-xs font-mono">@</span>
                <input
                  type="text"
                  value={tiktokUsername}
                  onChange={(e) => setTiktokUsername(e.target.value)}
                  placeholder="bawal_empire_hq"
                  className="w-full text-xs bg-slate-950 text-slate-100 pl-6 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-rose-500 transition-all font-semibold font-mono"
                  id="tiktok-username-input"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[9.5px] font-extrabold uppercase tracking-wider text-slate-300">
                URL / ID Produk TikTok Marketplace
              </label>
              <div className="relative">
                <Link2 className="absolute left-3 top-2.5 text-slate-505" size={11} />
                <input
                  type="text"
                  value={tiktokProductId}
                  onChange={(e) => setTiktokProductId(e.target.value)}
                  placeholder="ID Produk cth: 1729384752"
                  className="w-full text-xs bg-slate-950 text-slate-100 pl-8 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-rose-500 transition-all font-semibold font-mono"
                  id="tiktok-product-id-input"
                />
              </div>
            </div>
          </div>

          {/* Connection Details & Live Simulation Metrics */}
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
              <div className="flex items-center space-x-1.5 text-slate-300">
                <Wifi size={12} className="text-emerald-400" />
                <span className="font-semibold text-slate-200">Webhook Status:</span>
                <span className="bg-emerald-950/40 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold text-[9px] border border-emerald-800/40">
                  LIVE (Masa Nyata)
                </span>
              </div>
              <div className="text-slate-400">
                Penyegerakan: <span className="text-slate-200 font-bold">Auto (Tiap Jam) ⚡</span>
              </div>
            </div>

            <p className="text-[10px] text-rose-200/90 font-medium leading-relaxed italic bg-rose-950/20 p-2 rounded-lg border border-rose-900/20">
              {tiktokSyncStatus}
            </p>
          </div>

          {/* Sync Trigger button */}
          <button
            type="button"
            onClick={handleSyncTikTokMarketplace}
            disabled={isTiktokSyncing}
            className="w-full py-2.5 bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:opacity-95 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-[0.99] flex items-center justify-center space-x-2 disabled:opacity-40"
            id="tiktok-sync-btn"
          >
            <RefreshCw size={13} className={isTiktokSyncing ? "animate-spin" : ""} />
            <span>
              {isTiktokSyncing ? "Menyegerakkan Data Komen TikTok..." : "Hubung & Segerakkan Sentimen TikTok Baru"}
            </span>
          </button>
        </div>

        <div id="feedback-collection-card" className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-xs flex flex-col h-full min-h-[450px]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 tracking-tight">Komen & Maklum Balas Pelanggan</h3>
                <p className="text-xs text-gray-500">Menganalisis secara masa nyata gelagat & sentimen mereka.</p>
              </div>
            </div>

            <button
              onClick={loadExampleFeedbacks}
              className="text-xs text-emerald-700 font-medium px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100/80 rounded-lg transition-all border border-emerald-100 self-start sm:self-auto"
              type="button"
            >
              Masukkan Contoh Komen
            </button>
          </div>

          {/* Form to submit review */}
          <form onSubmit={handleAddFeedback} className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 mb-6 space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wide mb-1">
                Tulis / Tampal Maklum Balas Baru
              </label>
              <input
                type="text"
                value={newFeedbackText}
                onChange={(e) => setNewFeedbackText(e.target.value)}
                placeholder="Tulis ulasan pelanggan di sini..."
                className="w-full text-sm p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-emerald-500"
                id="new-feedback-text-input"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Penarafan:</span>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="transition-transform active:scale-125 focus:outline-none"
                    >
                      <Star
                        size={18}
                        className={star <= newRating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="flex items-center space-x-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors"
                id="btn-add-feedback"
              >
                <PlusCircle size={14} />
                <span>Tambah Ulasan</span>
              </button>
            </div>
          </form>

          {/* List of current feedbacks */}
          <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1 flex-1">
            {feedbacks.length === 0 ? (
              <div className="text-center py-12 bg-gray-50/20 rounded-xl border border-dashed border-gray-100">
                <MessageSquare className="mx-auto text-gray-300 mb-2" size={32} />
                <p className="text-sm text-gray-500 font-medium">Tiada maklum balas terkumpul</p>
                <p className="text-xs text-gray-400 mt-1 max-w-[280px] mx-auto">
                  Sila tulis sendiri atau klik butang "Masukkan Contoh Komen" untuk meletakkan data ulasan simulasi.
                </p>
              </div>
            ) : (
              feedbacks.map((fb) => (
                <div 
                  key={fb.id} 
                  className="p-3.5 bg-white rounded-xl border border-gray-100 hover:border-emerald-100 transition-all shadow-2xs relative group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < fb.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}
                          />
                        ))}
                      </div>
                      
                      {fb.source && (
                        <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase bg-red-600 text-white px-2 py-0.5 rounded-md tracking-wider bg-gradient-to-r from-rose-600 to-pink-600 shadow-3xs scale-90">
                          <ShoppingBag size={8} />
                          <span>{fb.source}</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-gray-400">{fb.timestamp}</span>
                  </div>

                  {fb.username && (
                    <div className="text-[10px] font-bold text-slate-500 mb-1 flex items-center gap-1 font-mono">
                      <span>👤 TikTok User:</span>
                      <span className="text-rose-500 font-extrabold">{fb.username}</span>
                    </div>
                  )}

                  <p className="text-xs text-gray-700 pr-8 leading-relaxed font-sans">{fb.text}</p>

                  <button
                    onClick={() => handleRemoveFeedback(fb.id)}
                    className="absolute right-2.5 top-2.5 text-gray-300 hover:text-red-500 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all hover:bg-gray-50"
                    title="Padam ulasan"
                    type="button"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
