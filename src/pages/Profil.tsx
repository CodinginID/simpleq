import { LogOut, Settings, Bell, CircleHelp, ChevronRight } from "lucide-react";

export default function Profil() {
  return (
    <div className="flex flex-col min-h-full pb-6 bg-background-app relative">
      <div className="bg-primary pt-14 md:pt-16 md:mt-2 md:rounded-[40px] rounded-b-[40px] pb-24 md:pb-32 px-6 text-white text-center md:shadow-2xl md:shadow-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10">
          <div className="w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-accent to-yellow-600 rounded-full mx-auto flex items-center justify-center text-4xl md:text-5xl font-black border-[5px] border-white/20 shadow-xl backdrop-blur-sm">
             A
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mt-5 tracking-tight">Ustadz Ahmad</h1>
          <p className="text-primary-light text-sm md:text-base mt-1 md:mt-2 font-medium tracking-wide">NIP: 19850723 201001 1 012</p>
          <span className="inline-block mt-4 bg-white/10 border border-white/20 px-5 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase shadow-sm">Guru Tahfidz</span>
        </div>
      </div>

      <div className="px-6 md:px-0 -mt-10 md:-mt-16 space-y-5 md:space-y-6 relative z-20 max-w-2xl mx-auto w-full">
        
        {/* Actions List */}
        <div className="bg-surface rounded-[32px] shadow-lg shadow-black/5 border border-gray-100 overflow-hidden divide-y divide-gray-50">
           
           <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-600 flex items-center justify-center border border-gray-100 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                    <Settings className="w-6 h-6" />
                 </div>
                 <span className="font-bold text-gray-900 text-base tracking-tight">Pengaturan Akun</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
           </button>

           <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-600 flex items-center justify-center border border-gray-100 relative group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
                 </div>
                 <span className="font-bold text-gray-900 text-base tracking-tight">Notifikasi Preferensi</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
           </button>

           <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-600 flex items-center justify-center border border-gray-100 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                    <CircleHelp className="w-6 h-6" />
                 </div>
                 <span className="font-bold text-gray-900 text-base tracking-tight">Pusat Bantuan (FAQ)</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
           </button>
        </div>

        {/* Logout */}
        <div className="pt-2">
            <button className="w-full bg-red-50 text-red-600 font-bold py-4.5 rounded-[24px] flex items-center justify-center gap-3 shadow-sm border border-red-100 hover:bg-red-100 active:scale-[0.98] transition-all text-base tracking-wide">
                <LogOut className="w-5 h-5" />
                Keluar Aplikasi
            </button>
        </div>

        <div className="text-center mt-8 pb-4">
            <p className="text-[11px] text-gray-400 font-bold tracking-widest uppercase">SIMPELQ v1.0.0 · AL-ISLAM</p>
        </div>
      </div>
    </div>
  );
}
