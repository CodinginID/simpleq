import { Search, SlidersHorizontal, Plus } from "lucide-react";

const santriData = [
  { id: '2024001', name: 'Ahmad Fauzi', class: 'Kelas A', gender: 'L', status: 'Aktif', juz: 15, avatar: 'AF', color: 'bg-primary' },
  { id: '2024002', name: 'Siti Aisyah', class: 'Kelas A', gender: 'P', status: 'Aktif', juz: 12, avatar: 'SA', color: 'bg-indigo-500' },
  { id: '2024003', name: 'Muhammad Rizki', class: 'Kelas B', gender: 'L', status: 'Izin', juz: 10, avatar: 'MR', color: 'bg-orange-500' },
  { id: '2024004', name: 'Fatimah Nur', class: 'Kelas A', gender: 'P', status: 'Aktif', juz: 18, avatar: 'FN', color: 'bg-red-500' },
  { id: '2024005', name: 'Zaid Arafah', class: 'Kelas C', gender: 'L', status: 'Alpha', juz: 8, avatar: 'ZA', color: 'bg-primary' },
];

export default function SantriList() {
  return (
    <div className="flex flex-col min-h-full pb-6 bg-background-app relative">
      {/* Header */}
      <div className="bg-primary rounded-b-[40px] md:rounded-[40px] pt-14 md:pt-12 md:mt-2 pb-24 md:pb-24 px-8 text-white md:shadow-2xl md:shadow-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Data Santri</h1>
          <p className="text-primary-light text-sm md:text-base font-medium">248 santri aktif • Tahun Ajaran 2024/2025</p>
        </div>
      </div>

      {/* Main Content Area overlapping header */}
      <div className="px-6 -mt-16 md:-mt-14 space-y-6 md:space-y-8 md:px-0 relative z-20">
        
        {/* Search Bar */}
        <div className="bg-surface rounded-2xl p-2.5 flex items-center shadow-lg shadow-black/5 border border-white/60 backdrop-blur-xl">
          <div className="pl-3 pr-2 text-primary">
            <Search className="w-6 h-6" />
          </div>
          <input 
            type="text" 
            placeholder="Cari nama, NIS, kelas..." 
            className="flex-1 py-3 outline-none text-gray-800 bg-transparent placeholder:text-gray-400 text-sm md:text-base font-semibold tracking-wide"
          />
          <button className="p-3 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex space-x-3 overflow-x-auto pb-4 scroll-smooth hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
          <button className="shrink-0 bg-primary text-white border-2 border-primary px-6 py-2.5 rounded-full text-sm font-bold shadow-md shadow-primary/20">Semua</button>
          <button className="shrink-0 bg-surface text-gray-600 border-2 border-gray-100 hover:border-primary/30 px-6 py-2.5 rounded-full text-sm font-bold transition-colors">Kelas A</button>
          <button className="shrink-0 bg-surface text-gray-600 border-2 border-gray-100 hover:border-primary/30 px-6 py-2.5 rounded-full text-sm font-bold transition-colors">Kelas B</button>
          <button className="shrink-0 bg-surface text-gray-600 border-2 border-gray-100 hover:border-primary/30 px-6 py-2.5 rounded-full text-sm font-bold transition-colors">Kelas C</button>
          <button className="shrink-0 bg-surface text-gray-600 border-2 border-gray-100 hover:border-primary/30 px-6 py-2.5 rounded-full text-sm font-bold transition-colors">Nonaktif</button>
        </div>

        {/* List */}
        <div className="bg-surface rounded-[32px] shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
          {santriData.map((s) => (
            <div key={s.id} className="p-5 flex items-center gap-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer group">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-sm ${s.color}`}>
                {s.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 text-base md:text-lg truncate tracking-tight">{s.name}</h3>
                <p className="text-gray-500 text-xs md:text-sm mt-1 font-medium tracking-wide">NIS {s.id} • {s.class} • {s.gender}</p>
              </div>
              <div className="flex flex-col items-end shrink-0 gap-2.5">
                <span className={`text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full ${
                  s.status === 'Aktif' ? 'bg-green-100/80 text-green-700' :
                  s.status === 'Izin' ? 'bg-orange-100/80 text-orange-700' :
                  'bg-red-100/80 text-red-700'
                }`}>
                  {s.status}
                </span>
                <span className="text-xs text-gray-500 font-bold bg-gray-100/80 px-2 py-1 rounded-lg">Juz {s.juz}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAB */}
      <button className="fixed bottom-28 md:bottom-8 right-6 md:right-8 w-16 h-16 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center hover:bg-primary-dark hover:scale-105 transition-all active:scale-95 z-40 border border-white/20">
        <Plus className="w-8 h-8" />
      </button>

    </div>
  );
}
