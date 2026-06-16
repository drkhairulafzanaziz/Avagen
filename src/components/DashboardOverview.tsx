import React from "react";
import { 
  Smile, Meh, Frown, Brain, Zap, Target, 
  HelpCircle, ShieldAlert, Award, ChevronRight 
} from "lucide-react";
import { DashboardAnalysisResult } from "../types";

interface DashboardOverviewProps {
  data: DashboardAnalysisResult | null;
  feedbackCount: number;
}

export default function DashboardOverview({ data, feedbackCount }: DashboardOverviewProps) {
  if (!data) {
    return (
      <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-gray-200 shadow-3xs">
        <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-4 animate-pulse">
          <Brain size={32} />
        </div>
        <h4 className="font-semibold text-lg text-gray-900">Menunggu Analisis AI Anda</h4>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          Sila isi konteks produk, letakkan ulasan pelanggan, kemudian klik butang <strong className="text-emerald-700">"Proses Analisis Psikologi AI"</strong> di bahagian tab suntikan data untuk melihat dashboard masa nyata pintar.
        </p>
      </div>
    );
  }

  const { overallSentiment, psychology, behavior, recommendations } = data;

  return (
    <div className="space-y-6">
      {/* SECTION 1: SENTIMENT & OVERVIEW METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* SENTIMENT VISUAL METER */}
        <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-emerald-100 shadow-3xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider">Arah Aliran Sentimen</h3>
              <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full">
                {feedbackCount} Sampel Komen
              </span>
            </div>

            {/* Visual Bar Stack */}
            <div className="space-y-4">
              <div className="relative">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="flex items-center space-x-1 text-emerald-700">
                    <Smile size={14} /> <span>Positif ({overallSentiment.positivePercent}%)</span>
                  </span>
                  <span className="text-emerald-700">{overallSentiment.positivePercent}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                    style={{ width: `${overallSentiment.positivePercent}%` }}
                  />
                </div>
              </div>

              <div className="relative">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="flex items-center space-x-1 text-gray-500">
                    <Meh size={14} /> <span>Sederhana / Neutral ({overallSentiment.neutralPercent}%)</span>
                  </span>
                  <span className="text-gray-500">{overallSentiment.neutralPercent}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-400 rounded-full transition-all duration-1000"
                    style={{ width: `${overallSentiment.neutralPercent}%` }}
                  />
                </div>
              </div>

              <div className="relative">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="flex items-center space-x-1 text-rose-600">
                    <Frown size={14} /> <span>Negatif ({overallSentiment.negativePercent}%)</span>
                  </span>
                  <span className="text-rose-600">{overallSentiment.negativePercent}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-rose-500 rounded-full transition-all duration-1000"
                    style={{ width: `${overallSentiment.negativePercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 bg-emerald-50/40 p-3 rounded-xl">
            <span className="text-[10px] uppercase font-extrabold text-emerald-800 tracking-wider block mb-1">
              RUMUSAN SENTIMEN AI:
            </span>
            <p className="text-xs text-emerald-900 leading-relaxed font-sans font-medium">
              "{overallSentiment.summary}"
            </p>
          </div>
        </div>

        {/* CIALDINI INFLUENCERS & REAL TIME COPING */}
        <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-emerald-100 shadow-3xs flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2.5 mb-3">
              <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                <Zap size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">Penganalisis Gelagat Pelanggan (Real-time)</h3>
                <p className="text-xs text-gray-400">Bagaimana gaya membuat keputusan mereka dibina</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
              <div className="p-3 bg-emerald-50/20 border border-emerald-100/50 rounded-xl">
                <h4 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide">Pola Keputusan</h4>
                <p className="text-xs font-semibold text-gray-800 mt-1">{behavior.decisionStyle}</p>
              </div>
              <div className="p-3 bg-emerald-50/20 border border-emerald-100/50 rounded-xl">
                <h4 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide">Ramalan Loyaliti</h4>
                <p className="text-xs font-semibold text-gray-800 mt-1">{behavior.loyaltyPrediction}</p>
              </div>
              <div className="p-3 bg-emerald-50/20 border border-emerald-100/50 rounded-xl">
                <h4 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide">Sensitiviti Harga</h4>
                <p className="text-xs font-semibold text-gray-800 mt-1">{behavior.priceSensitivity}</p>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2">
                Pencetus Emosi Keemasan (Hot Emotional Triggers):
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {behavior.hotTriggers.map((trig, i) => (
                  <span 
                    key={i} 
                    className="text-[11px] font-medium bg-emerald-100/60 text-emerald-900 px-2.5 py-1 rounded-full flex items-center space-x-1"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block shrink-0" />
                    <span>{trig}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: CUSTOMER PSYCHOLOGY (MOTIVES, FEARS, VALUES) */}
      <div id="customer-psychology-section" className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-3xs">
        <div className="flex items-center space-x-2.5 mb-6">
          <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
            <Brain size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-950 tracking-tight">Profil Psikologi Pengguna AI</h3>
            <p className="text-xs text-gray-400">Analisis minda separa sedar & keutamaan pelanggan sasaran.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Motives */}
          <div className="bg-[#fbfcfa] p-4 rounded-xl border border-emerald-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-emerald-600/10">
              <Target size={48} />
            </div>
            <h4 className="font-bold text-xs text-emerald-800 uppercase tracking-wider flex items-center space-x-1.5 mb-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span>Motif Pembelian (Motives)</span>
            </h4>
            <div className="space-y-3.5">
              {psychology.motives.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <h5 className="text-xs font-semibold text-gray-900 flex items-center">
                    <ChevronRight size={12} className="text-emerald-600 mr-0.5" />
                    <span>{item.title}</span>
                  </h5>
                  <p className="text-[11px] text-gray-600 pl-3.5 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fears */}
          <div className="bg-[#fbfcfa] p-4 rounded-xl border border-emerald-50 relative overflow-hidden" id="psych-fears">
            <div className="absolute top-0 right-0 p-3 text-rose-600/15">
              <ShieldAlert size={48} />
            </div>
            <h4 className="font-bold text-xs text-rose-800 uppercase tracking-wider flex items-center space-x-1.5 mb-3">
              <span className="w-2 h-2 bg-rose-500 rounded-full" />
              <span>Kebimbangan Utama (Fears)</span>
            </h4>
            <div className="space-y-3.5">
              {psychology.fears.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <h5 className="text-xs font-semibold text-gray-900 flex items-center">
                    <ChevronRight size={12} className="text-rose-500 mr-0.5" />
                    <span>{item.title}</span>
                  </h5>
                  <p className="text-[11px] text-gray-600 pl-3.5 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Values Sought */}
          <div className="bg-[#fbfcfa] p-4 rounded-xl border border-emerald-50 relative overflow-hidden" id="psych-values">
            <div className="absolute top-0 right-0 p-3 text-amber-600/10">
              <Award size={48} />
            </div>
            <h4 className="font-bold text-xs text-amber-800 uppercase tracking-wider flex items-center space-x-1.5 mb-3">
              <span className="w-2 h-2 bg-amber-400 rounded-full" />
              <span>Nilai Diteroka (Values Sought)</span>
            </h4>
            <div className="space-y-3.5">
              {psychology.valuesSought.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <h5 className="text-xs font-semibold text-gray-900 flex items-center">
                    <ChevronRight size={12} className="text-amber-500 mr-0.5" />
                    <span>{item.title}</span>
                  </h5>
                  <p className="text-[11px] text-gray-600 pl-3.5 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: RECOMMENDATIONS */}
      <div id="ai-recommendations" className="bg-emerald-900 text-white p-6 rounded-2xl shadow-xs">
        <div className="flex items-center space-x-2.5 mb-4">
          <div className="p-2 bg-emerald-800 text-emerald-200 rounded-lg">
            <Target size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-white tracking-tight">Strategi Pemasaran Berasaskan Gelagat (Cadangan AI)</h3>
            <p className="text-xs text-emerald-200">Saranan interaktif yang berkesan untuk kempen pemasaran syarikat.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {recommendations.map((rec, i) => (
            <div key={i} className="p-4 bg-emerald-950/30 border border-emerald-800 rounded-xl space-y-1">
              <div className="flex items-center space-x-1.5 text-emerald-300 font-semibold text-xs uppercase tracking-wide">
                <span className="bg-emerald-700/60 w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white">
                  {i+1}
                </span>
                <span>{rec.title}</span>
              </div>
              <p className="text-xs text-gray-100 font-sans leading-relaxed">{rec.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
