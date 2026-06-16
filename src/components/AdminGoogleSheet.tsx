import React, { useState } from "react";
import { RefreshCw, Search, FileDown, Layers, Users, CalendarCheck, HelpCircle } from "lucide-react";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: "User" | "Admin";
  registeredAt: string;
  analysesCount: number;
}

interface AdminGoogleSheetProps {
  users: UserRecord[];
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function AdminGoogleSheet({ users, onRefresh, isRefreshing }: AdminGoogleSheetProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filters
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalUsers = users.length;
  const adminCount = users.filter(u => u.role === "Admin").length;
  const totalAnalyses = users.reduce((acc, curr) => acc + (curr.analysesCount || 0), 0);

  const handleDownloadSheetCSV = () => {
    let csvContent = "\uFEFF"; // UTF-8 BOM
    csvContent += "Serial Nomor,User ID,Nama Penuh,Alamat E-mel,Peranan (Role),Tarikh Pendaftaran (UTC),Had / Jumlah Analisis\n";
    
    filteredUsers.forEach((user, index) => {
      const formattedDate = new Date(user.registeredAt).toLocaleString("ms-MY", { timeZone: "UTC" });
      csvContent += `${index + 1},"${user.id}","${user.name.replace(/"/g, '""')}","${user.email}","${user.role}","${formattedDate}",${user.analysesCount}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `GoogleSheet_SentimenPro_Users_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* 1. KEY STATISTICS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Jumlah Berdaftar</span>
            <span className="text-2xl font-black text-emerald-800 block leading-none">{totalUsers} Pengguna</span>
            <span className="text-[10px] text-slate-500 font-medium block">Tersimpan dalam cloud Google Sheet</span>
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg shrink-0">
            <Users size={18} />
          </div>
        </div>

        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Nisbah Pentadbir (Admin)</span>
            <span className="text-2xl font-black text-amber-700 block leading-none">{adminCount} Akaun Admin</span>
            <span className="text-[10px] text-slate-500 font-medium block">Kawalan penuh spreadsheet</span>
          </div>
          <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0">
            <Layers size={18} />
          </div>
        </div>

        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Proses Analisis Terkumpul</span>
            <span className="text-2xl font-black text-indigo-700 block leading-none">{totalAnalyses} Proses</span>
            <span className="text-[10px] text-slate-500 font-medium block">Jumlah aktiviti masa nyata</span>
          </div>
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
            <CalendarCheck size={18} />
          </div>
        </div>
      </div>

      {/* 2. GOOGLE SHEET HEADLINE CONTROLS */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-3xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-600 rounded-full inline-block" />
              <span>Google Sheets Sync Panel (SentimenPro_Registrations)</span>
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Maklumat pengguna berdaftar disimpan secara langsung termasuk tarikh pendaftaran dan peranan akaun.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 pointer-events-none">
                <Search size={13} />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari nama, emel, role..."
                className="text-xs pl-8 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 w-[180px] bg-slate-50 focus:bg-white"
              />
            </div>

            {/* Refresh Sheet */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-705 border border-slate-200 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 shrink-0"
              type="button"
            >
              <RefreshCw size={12} className={isRefreshing ? "animate-spin" : ""} />
              <span>Tarik Sheet Baru</span>
            </button>

            {/* Excel Download button */}
            <button
              onClick={handleDownloadSheetCSV}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 shrink-0 shadow-3xs"
              type="button"
            >
              <FileDown size={13} />
              <span>Muat Turun .CSV Sheet</span>
            </button>
          </div>
        </div>

        {/* 3. SIMULATED GOOGLE SHEET GRID LAYER */}
        <div className="border border-emerald-100 rounded-xl overflow-hidden font-sans">
          
          {/* SHEET NAV HEADERS */}
          <div className="bg-[#107c41] text-white p-2 text-xs font-bold flex items-center justify-between px-4">
            <div className="flex items-center space-x-4">
              <span className="bg-white text-[#107c41] px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase">
                Sheets
              </span>
              <span className="text-[11px] tracking-wide text-emerald-100">
                Pangkalan Data SentimenPro_User_Registrations
              </span>
            </div>
            <div className="text-[10px] font-medium text-emerald-200">
              {isRefreshing ? "Refreshing spreadsheet cells..." : "Tersambung ke Google Drive API (Simulasi)"}
            </div>
          </div>

          {/* SPREADSHEET MENUS */}
          <div className="bg-[#f3f2f1] border-b border-gray-200 text-[10px] py-1 px-4 text-gray-600 font-mono flex items-center space-x-4 overflow-x-auto whitespace-nowrap">
            <span className="font-bold text-gray-900 cursor-default">File</span>
            <span className="cursor-default">Edit</span>
            <span className="cursor-default">View</span>
            <span className="cursor-default">Insert</span>
            <span className="cursor-default font-semibold text-[#107c41]">Excel Sync</span>
            <span className="cursor-default">Data</span>
            <span className="cursor-default">Tools</span>
            <span className="cursor-default">Help</span>
            <span className="text-[9px] bg-emerald-50 text-emerald-800 font-extrabold px-1.5 rounded-full border border-emerald-200 ml-auto uppercase tracking-wide">
              Auto Sync Active
            </span>
          </div>

          {/* THE GRID TABLE CONTAINER */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-slate-100 text-slate-500 text-[11px] font-mono border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 border-r border-slate-200 bg-slate-200 font-black text-center w-12 text-[10px]">
                    #
                  </th>
                  <th className="py-2.5 px-3 border-r border-slate-200 uppercase tracking-wider font-bold">
                    User UUID (Kolum A)
                  </th>
                  <th className="py-2.5 px-3 border-r border-slate-200 uppercase tracking-wider font-bold">
                    Nama Penuh (Kolum B)
                  </th>
                  <th className="py-2.5 px-3 border-r border-slate-200 uppercase tracking-wider font-bold">
                    Alamat E-mel (Kolum C)
                  </th>
                  <th className="py-2.5 px-3 border-r border-slate-200 uppercase tracking-wider font-bold">
                    Akses / Peranan (Kolum D)
                  </th>
                  <th className="py-2.5 px-3 border-r border-slate-200 uppercase tracking-wider font-bold">
                    Tarikh Daftar (Kolum E)
                  </th>
                  <th className="py-2.5 px-4 uppercase tracking-wider font-bold text-right">
                    Kiraan Analisis (Kolum F)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                      Tiada pendaftaran padan dengan carian "{searchTerm}"
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, idx) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-colors bg-white">
                      <td className="py-2.5 px-3 border-r border-slate-200 text-center font-mono font-bold text-slate-400 bg-slate-50">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 font-mono text-[10px] text-[#107c41] font-semibold">
                        {user.id}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 font-bold text-slate-800">
                        {user.name}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 text-slate-600 font-sans">
                        {user.email}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 font-bold">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          user.role === "Admin" 
                            ? "bg-amber-100 text-amber-900 border border-amber-200" 
                            : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 text-slate-500 font-mono text-[10px]">
                        {new Date(user.registeredAt).toLocaleString("ms-MY", { timeZone: "UTC" })}
                      </td>
                      <td className="py-2.5 px-4 font-mono font-bold text-right text-indigo-700 bg-indigo-50/20">
                        {user.analysesCount || 0}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* GREEN CELL SELECTOR STATUS BAR */}
          <div className="bg-slate-100 border-t border-slate-200 p-2 text-[10px] text-slate-500 font-mono flex items-center justify-between px-4">
            <div>
              Helaian <span className="font-extrabold text-[#107c41]">Pemberian_Akaun_V1</span> • Memaparkan {filteredUsers.length} daripada {totalUsers} baris.
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>100% Sel Menerima Kemas Kini Automatik</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
