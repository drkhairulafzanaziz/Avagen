import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Mail, UserCheck } from "lucide-react";

interface LoginScreenProps {
  onLoginSuccess: (user: any) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"User" | "Admin">("User");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Sila isi nama penuh dan alamat e-mel anda.");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role })
      });
      const data = await response.json();
      if (data && data.success) {
        localStorage.setItem("sentimenpro_user", JSON.stringify(data.user));
        onLoginSuccess(data.user);
      } else {
        setErrorMsg(data.error || "Pendaftaran gagal. Sila cuba lagi.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal berhubung dengan pelayan. Memuatkan sesi pengguna luar talian.");
      setTimeout(() => {
        const fallbackUser = {
          id: "usr-local",
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role: role,
          registeredAt: new Date().toISOString(),
          analysesCount: 1
        };
        localStorage.setItem("sentimenpro_user", JSON.stringify(fallbackUser));
        onLoginSuccess(fallbackUser);
      }, 800);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async (demoRole: "User" | "Admin") => {
    const demoName = demoRole === "Admin" ? "Khairul Afzan" : "Siti Aminah";
    const demoEmail = demoRole === "Admin" ? "KhairulAfzan@gmail.com" : "siti.aminah@gmail.com";
    
    setErrorMsg("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: demoName, email: demoEmail, role: demoRole })
      });
      const data = await response.json();
      if (data && data.success) {
        localStorage.setItem("sentimenpro_user", JSON.stringify(data.user));
        onLoginSuccess(data.user);
      } else {
        throw new Error("Gagal mendaftar");
      }
    } catch (err) {
      // Offline fallback
      const mockUser = {
        id: demoRole === "Admin" ? "usr-101" : "usr-102",
        name: demoName,
        email: demoEmail,
        role: demoRole,
        registeredAt: new Date().toISOString(),
        analysesCount: demoRole === "Admin" ? 15 : 4
      };
      localStorage.setItem("sentimenpro_user", JSON.stringify(mockUser));
      onLoginSuccess(mockUser);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center font-black text-white italic text-4xl shadow-md border border-emerald-500">
            Ai
          </div>
        </div>
        <h2 className="mt-4 text-center text-3xl font-black text-slate-800 tracking-tight">
          SentimenPro AI
        </h2>
        <p className="mt-1.5 text-center text-xs text-slate-500 font-medium max-w-xs mx-auto leading-relaxed">
          Sistem Analisis Gelagat Pelanggan, Psikologi Pembelian & Persona Avatar Masa Nyata
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-slate-250 shadow-xl relative overflow-hidden">
          {/* Subtle decoration accent */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-emerald-600" />

          <form className="space-y-4" onSubmit={handleSubmit}>
            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold">
                ⚠️ {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Nama Penuh Anda
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <UserCheck size={14} />
                </span>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="cth: Khairul Afzan"
                  className="w-full text-xs pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-emerald-500 bg-slate-50 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Alamat E-mel Pemasaran
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Mail size={14} />
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="khairul.afzan@syarikat.com"
                  className="w-full text-xs pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-emerald-500 bg-slate-50 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Pilih Peranan Pelesenan (Role Account)
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole("User")}
                  className={`py-3 px-2 text-center text-xs font-bold rounded-xl border transition-all flex flex-col items-center justify-center space-y-1 ${
                    role === "User"
                      ? "bg-slate-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/15"
                      : "border-slate-250 text-slate-600 bg-white hover:bg-slate-50"
                  }`}
                >
                  <span className="text-lg">👤</span>
                  <span>Pengguna (User)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("Admin")}
                  className={`py-3 px-2 text-center text-xs font-bold rounded-xl border transition-all flex flex-col items-center justify-center space-y-1 ${
                    role === "Admin"
                      ? "bg-slate-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/15"
                      : "border-slate-250 text-slate-600 bg-white hover:bg-slate-50"
                  }`}
                >
                  <span className="text-lg">🔑</span>
                  <span>Pentadbir (Admin)</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-400 mt-1.5 text-center leading-relaxed font-sans">
                {role === "Admin" 
                  ? "Akses Pentadbir membolehkan anda memantau & memuat turun pangkalan data Google Sheet dari pendaftaran pengguna." 
                  : "Akses Pengguna membolehkan anda menganalisis sentimen produk, gelagat sasaran, dan penciptaan avatar."}
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs flex items-center justify-center space-x-1.5"
            >
              <span>{isSubmitting ? "Mendaftar Akaun..." : "Daftar Masuk Sekarang"}</span>
              <ArrowRight size={14} />
            </button>
          </form>

          {/* DEMO BYPASS SECTION FOR CONVENIENCE */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase leading-none">
              <span className="bg-white px-3 text-slate-400 font-extrabold text-[9px] tracking-widest uppercase">
                🚀 Akses Penguji Ekspres (Demo)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => handleDemoLogin("User")}
              type="button"
              className="py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition-colors border border-slate-200"
            >
              Demo Pengguna
            </button>
            <button
              onClick={() => handleDemoLogin("Admin")}
              type="button"
              className="py-2 bg-slate-900 hover:bg-slate-850 text-white font-bold rounded-xl text-xs transition-colors shadow-xs"
            >
              Demo Pentadbir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
