import { Bell, UserCircle2 } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-full pb-6">
      {/* Header section with green background curve */}
      <div className="bg-primary rounded-b-[40px] md:rounded-[40px] md:mt-2 pt-14 md:pt-12 pb-8 md:pb-12 px-8 text-white relative md:shadow-2xl md:shadow-primary/20 overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-dark/30 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div>
            <p className="text-primary-light font-medium text-sm md:text-base tracking-wide">Assalamu'alaikum</p>
            <h1 className="text-2xl md:text-3xl font-bold mt-1 tracking-tight">Ustadz Ahmad ✨</h1>
          </div>
          <div className="flex space-x-3">
            <button className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center relative hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10">
              <Bell className="w-6 h-6 text-white" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-primary shadow-sm"></span>
            </button>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-yellow-600 flex items-center justify-center font-bold text-xl md:hidden shadow-lg border border-white/20">
              A
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 lg:grid-cols-4 gap-3 md:gap-5 mt-2 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 flex flex-col items-center justify-center border border-white/10 shadow-sm">
            <span className="text-2xl font-bold tracking-tight">248</span>
            <span className="text-xs text-white/80 mt-1 font-medium">Santri</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 flex flex-col items-center justify-center border border-white/10 shadow-sm">
            <span className="text-2xl font-bold tracking-tight">18</span>
            <span className="text-xs text-white/80 mt-1 font-medium">Pendidik</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 flex flex-col items-center justify-center border border-white/10 shadow-sm">
            <span className="text-2xl font-bold tracking-tight">94%</span>
            <span className="text-xs text-white/80 mt-1 font-medium">Hadir</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 flex flex-col items-center justify-center border border-white/10 shadow-sm">
            <span className="text-2xl font-bold tracking-tight">12</span>
            <span className="text-xs text-white/80 mt-1 font-medium">Juz</span>
          </div>
        </div>
      </div>

      <div className="px-6 mt-8 space-y-6 md:space-y-8 md:px-0">
        {/* Quick Menu */}
        <section className="bg-surface rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-6 tracking-tight">Menu Cepat</h2>
          <div className="grid grid-cols-4 xl:grid-cols-4 gap-y-8 gap-x-2 md:gap-x-4">
            {[
              { icon: '👥', label: 'Data Santri', color: 'bg-green-50 text-green-600 border-green-100' },
              { icon: '📅', label: 'Absensi', color: 'bg-orange-50 text-orange-600 border-orange-100' },
              { icon: '📖', label: 'Hafalan', color: 'bg-blue-50 text-blue-600 border-blue-100' },
              { icon: '💰', label: 'Keuangan', color: 'bg-red-50 text-red-600 border-red-100' },
              { icon: '🎓', label: 'E-Learning', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
              { icon: '📄', label: 'Raport', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
              { icon: '🕌', label: 'Sholat', color: 'bg-amber-50 text-amber-600 border-amber-100' },
              { icon: '📢', label: 'Pengumuman', color: 'bg-pink-50 text-pink-600 border-pink-100' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center cursor-pointer group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-3 border ${item.color} group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                  {item.icon}
                </div>
                <span className="text-[11px] font-semibold text-gray-600 text-center tracking-wide">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Announcements */}
        <section className="bg-surface rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">Pengumuman</h2>
            <button className="text-primary text-sm font-bold hover:text-primary-dark transition-colors px-4 py-2 rounded-xl hover:bg-primary/5">Lihat semua</button>
          </div>
          
          <div className="space-y-4">
            <div className="bg-orange-50/60 border border-orange-100/60 rounded-2xl p-5 border-l-4 border-l-orange-400 hover:shadow-md transition-shadow cursor-pointer">
              <h3 className="font-bold text-gray-900 text-sm md:text-base flex items-center gap-3">
                <span className="text-xl">🗓️</span> Khataman Qur'an — Ahad 15 Juni 2025
              </h3>
              <p className="text-xs text-gray-500 mt-3 font-medium ml-8">Oleh <span className="text-gray-700">Kepala Lembaga</span> • 2 jam lalu</p>
            </div>
            
            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-5 border-l-4 border-l-primary hover:shadow-md transition-shadow cursor-pointer">
              <h3 className="font-bold text-gray-900 text-sm md:text-base flex items-center gap-3">
                <span className="text-xl">💰</span> SPP Juni 2025 sudah dapat dibayar
              </h3>
              <p className="text-xs text-gray-500 mt-3 font-medium ml-8">Oleh <span className="text-gray-700">Bendahara</span> • 1 hari lalu</p>
            </div>
          </div>
        </section>
        
        {/* Offline Install Banner Placeholder */}
         <div className="bg-gradient-to-r from-primary to-[#185e33] rounded-3xl p-5 md:p-6 flex items-center justify-between shadow-xl shadow-primary/20 mb-4 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 shadow-sm">
                <span className="text-white text-2xl">📱</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm md:text-base tracking-wide">Install SIMPELQ</h3>
                <p className="text-white/80 text-xs mt-0.5">Akses offline tanpa internet</p>
              </div>
            </div>
            <button className="bg-white text-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-gray-50 active:scale-95 transition-all">
              Install
            </button>
          </div>
      </div>
    </div>
  );
}
