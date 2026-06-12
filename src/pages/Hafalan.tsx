import { Plus, CheckCircle2, AlertTriangle, Zap } from "lucide-react";

export default function Hafalan() {
  return (
    <div className="flex flex-col min-h-full pb-6 bg-background-app relative">
      <div className="bg-primary pt-14 md:pt-12 md:mt-2 md:rounded-[40px] rounded-b-[40px] pb-24 md:pb-24 px-8 text-white md:shadow-2xl md:shadow-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Monitoring</h1>
          <p className="text-primary-light text-sm md:text-base font-medium tracking-wide">Setoran & Murajaah Santri</p>
        </div>
      </div>

      <div className="px-6 -mt-16 md:-mt-14 space-y-5 md:space-y-6 md:px-0 relative z-20">
        
         {/* Tab Toggle */}
        <div className="bg-gray-100 rounded-[20px] p-1.5 shadow-inner flex">
          <button className="flex-1 bg-surface text-gray-900 py-2.5 rounded-[16px] text-sm font-bold shadow-sm">Setoran</button>
          <button className="flex-1 text-gray-500 py-2.5 rounded-xl text-sm font-semibold hover:text-gray-700 transition-colors">Murajaah</button>
          <button className="flex-1 text-gray-500 py-2.5 rounded-xl text-sm font-semibold hover:text-gray-700 transition-colors">Statistik</button>
        </div>

        {/* Task Cards */}
        <div className="space-y-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:space-y-0">
           {/* Card 1 */}
           <div className="bg-surface rounded-[32px] p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-5 relative z-10">
                 <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-700 flex flex-col items-center justify-center font-black border border-green-100">
                       <span className="text-xl leading-none tracking-tight">30</span>
                       <span className="text-[10px] uppercase tracking-widest mt-0.5">Juz</span>
                    </div>
                    <div>
                       <h3 className="font-bold text-gray-900 text-lg tracking-tight">Ahmad Fauzi</h3>
                       <p className="text-[11px] text-gray-500 mt-1 font-medium bg-gray-100 inline-block px-2 py-0.5 rounded-md">An-Naba' – An-Naas</p>
                    </div>
                 </div>
                 <div className="text-green-600 font-bold text-xs flex items-center bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Lancar
                 </div>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-2 relative z-10">
                 <div className="bg-gradient-to-r from-primary to-green-400 h-full w-[85%] rounded-full"></div>
              </div>
              <div className="flex justify-between mt-3 text-[11px] font-bold relative z-10">
                 <span className="text-gray-500 tracking-wide">PROGRESS 85%</span>
                 <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded-md">NILAI: 9.2</span>
              </div>
           </div>

           {/* Card 2 */}
           <div className="bg-surface rounded-[32px] p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-5 relative z-10">
                 <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex flex-col items-center justify-center font-black border border-amber-100">
                       <span className="text-xl leading-none tracking-tight">29</span>
                       <span className="text-[10px] uppercase tracking-widest mt-0.5">Juz</span>
                    </div>
                    <div>
                       <h3 className="font-bold text-gray-900 text-lg tracking-tight">Siti Aisyah</h3>
                       <p className="text-[11px] text-gray-500 mt-1 font-medium bg-gray-100 inline-block px-2 py-0.5 rounded-md">Al-Mulk – Al-Mursalat</p>
                    </div>
                 </div>
                 <div className="text-amber-600 font-bold text-xs flex items-center bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
                    <Zap className="w-3 h-3 mr-1" /> Cukup
                 </div>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-2 relative z-10">
                 <div className="bg-gradient-to-r from-amber-400 to-amber-300 h-full w-[72%] rounded-full"></div>
              </div>
              <div className="flex justify-between mt-3 text-[11px] font-bold relative z-10">
                 <span className="text-gray-500 tracking-wide">PROGRESS 72%</span>
                 <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">NILAI: 8.1</span>
              </div>
           </div>
           
           {/* Card 3 */}
           <div className="bg-surface rounded-[32px] p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-5 relative z-10">
                 <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-700 flex flex-col items-center justify-center font-black border border-rose-100">
                       <span className="text-xl leading-none tracking-tight">28</span>
                       <span className="text-[10px] uppercase tracking-widest mt-0.5">Juz</span>
                    </div>
                    <div>
                       <h3 className="font-bold text-gray-900 text-lg tracking-tight">Muhammad Rizki</h3>
                       <p className="text-[11px] text-gray-500 mt-1 font-medium bg-gray-100 inline-block px-2 py-0.5 rounded-md">Al-Mujadila – At-Tahrim</p>
                    </div>
                 </div>
                 <div className="text-rose-600 font-bold text-xs flex items-center bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                    <AlertTriangle className="w-3 h-3 mr-1" /> Latihan
                 </div>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-2 relative z-10">
                 <div className="bg-gradient-to-r from-rose-500 to-rose-400 h-full w-[60%] rounded-full"></div>
              </div>
              <div className="flex justify-between mt-3 text-[11px] font-bold relative z-10">
                 <span className="text-gray-500 tracking-wide">PROGRESS 60%</span>
                 <span className="text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">NILAI: 7.0</span>
              </div>
           </div>
        </div>

      </div>

      <button className="fixed bottom-28 md:bottom-8 right-6 md:right-8 w-16 h-16 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center hover:bg-primary-dark hover:scale-105 transition-all active:scale-95 z-40 border border-white/20">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
