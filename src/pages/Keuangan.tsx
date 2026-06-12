import { ArrowDownRight, ArrowUpRight, Plus, Download } from "lucide-react";

export default function Keuangan() {
  return (
    <div className="flex flex-col min-h-full pb-6 bg-background-app relative">
      <div className="bg-primary pt-14 md:pt-12 md:mt-2 md:rounded-[40px] rounded-b-[40px] pb-24 md:pb-24 px-8 text-white md:shadow-2xl md:shadow-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10 flex justify-between items-start">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Keuangan</h1>
            <p className="text-primary-light text-sm md:text-base font-medium tracking-wide">Laporan Juni 2025</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-16 md:-mt-14 space-y-5 md:space-y-6 md:px-0 relative z-20">
        
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-100/50 rounded-[28px] p-5 md:p-6 shadow-sm border border-green-100">
            <p className="text-green-800 text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Pemasukan</p>
            <h3 className="text-green-700 font-black text-2xl md:text-3xl tracking-tight">Rp 18,5<span className="text-lg md:text-xl font-bold">jt</span></h3>
            <p className="text-green-700 text-[11px] mt-3 font-bold flex items-center bg-green-100 w-fit px-2.5 py-1 rounded-md">
              <ArrowUpRight className="w-3 h-3 mr-1" /> +12% vs Mei
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-rose-100/50 rounded-[28px] p-5 md:p-6 shadow-sm border border-red-100">
            <p className="text-red-800 text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Pengeluaran</p>
            <h3 className="text-red-700 font-black text-2xl md:text-3xl tracking-tight">Rp 11,2<span className="text-lg md:text-xl font-bold">jt</span></h3>
             <p className="text-red-700 text-[11px] mt-3 font-bold flex items-center bg-red-100 w-fit px-2.5 py-1 rounded-md">
               <ArrowDownRight className="w-3 h-3 mr-1" /> -5% vs Mei
            </p>
          </div>
        </div>

        <div className="bg-surface rounded-[32px] p-6 md:p-8 shadow-lg shadow-black/5 border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Saldo Rekening Kas</p>
            <h3 className="text-accent font-black text-4xl mb-6 tracking-tight">Rp 7,3<span className="text-2xl font-bold">juta</span></h3>
            
            <div className="flex justify-between items-center text-xs font-bold border-t border-gray-100 pt-4">
               <span className="text-green-600 flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div> SPP Lunas: 198</span>
               <span className="text-red-500 flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500"></div> Menunggak: 50</span>
            </div>
        </div>

        {/* Tab Toggle */}
        <div className="bg-gray-100 rounded-[20px] p-1.5 shadow-inner flex">
          <button className="flex-1 bg-surface text-gray-900 py-2.5 rounded-[16px] text-sm font-bold shadow-sm">Transaksi</button>
          <button className="flex-1 text-gray-500 py-2.5 rounded-xl text-sm font-semibold hover:text-gray-700 transition-colors">SPP</button>
          <button className="flex-1 text-gray-500 py-2.5 rounded-xl text-sm font-semibold hover:text-gray-700 transition-colors">Laporan</button>
        </div>

        {/* Transaction List */}
        <div className="bg-surface rounded-[32px] p-6 md:p-8 shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-gray-900 tracking-tight text-lg">Histori Transaksi</h2>
              <button className="text-primary text-xs font-bold flex items-center gap-1 hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors">
                <Download className="w-4 h-4" /> Export
              </button>
           </div>
           
           <div className="space-y-4 divide-y divide-gray-50">
              <div className="flex justify-between items-center pt-3 group cursor-pointer">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center shrink-0 border border-green-100 group-hover:scale-105 transition-transform">
                       <ArrowUpRight className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="font-bold text-sm text-gray-900 tracking-tight">SPP Ahmad Fauzi</h4>
                       <p className="text-[11px] font-medium text-gray-500 mt-1">15 Jun 2025 • 08:30</p>
                    </div>
                 </div>
                 <span className="font-black text-green-600 text-sm tracking-tight">+ Rp 250.000</span>
              </div>
              
              <div className="flex justify-between items-center pt-5 group cursor-pointer">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100 group-hover:scale-105 transition-transform">
                       <ArrowDownRight className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="font-bold text-sm text-gray-900 tracking-tight">Gaji Ustadz Hafiz</h4>
                       <p className="text-[11px] font-medium text-gray-500 mt-1">14 Jun 2025 • 10:00</p>
                    </div>
                 </div>
                 <span className="font-black text-red-600 text-sm tracking-tight">- Rp 2.500.000</span>
              </div>

              <div className="flex justify-between items-center pt-5 group cursor-pointer">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center shrink-0 border border-green-100 group-hover:scale-105 transition-transform">
                       <ArrowUpRight className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="font-bold text-sm text-gray-900 tracking-tight">Donasi Anonim</h4>
                       <p className="text-[11px] font-medium text-gray-500 mt-1">13 Jun 2025 • 14:22</p>
                    </div>
                 </div>
                 <span className="font-black text-green-600 text-sm tracking-tight">+ Rp 500.000</span>
              </div>
           </div>
        </div>
      </div>

       {/* FAB */}
      <button className="fixed bottom-28 md:bottom-8 right-6 md:right-8 w-16 h-16 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center hover:bg-primary-dark transition-all hover:scale-105 active:scale-95 z-40 border border-white/20">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
