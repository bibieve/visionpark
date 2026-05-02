import Image from "next/image";

interface Spot {
  id: string;
  isOccupied: boolean;
}

export default function ParkingMap({ zone, spots }: { zone: 1 | 2; spots: Spot[] }) {
  if (zone === 2) {
    return (
      <div className="h-[450px] bg-white/50 dark:bg-slate-900/50 backdrop-blur-md rounded-3xl border-2 border-dashed border-gray-300 dark:border-slate-700 flex flex-col items-center justify-center p-10 text-center">
        <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">โซน 2 ยังไม่เปิดใช้งาน</h3>
        <p className="text-gray-500 mt-2">Zone 2 is under construction</p>
      </div>
    );
  }

  const row1 = spots.slice(0, 17);
  const row2 = spots.slice(17, 30);
  const row3 = spots.slice(30, 43);

  // สกัด Component ออกมาพร้อมระบุ Type ให้ชัดเจน
  const SpotItem = ({ spot }: { spot: Spot }) => (
    <div 
      className={`relative min-w-[55px] h-24 rounded-lg flex flex-col items-center justify-start pt-2 font-mono text-[10px] font-bold shadow-sm transition-all
      ${spot.isOccupied ? 'bg-[#EC8F8D] text-white' : 'bg-[#44A194] text-white'}`}
    >
      <span className="opacity-80">{spot.id}</span>
      {spot.isOccupied && (
        <div className="absolute bottom-1 w-10 h-16 transition-transform hover:scale-110">
          <Image 
            src="/car.png" 
            alt={`Car at ${spot.id}`} 
            fill 
            sizes="40px" // แก้ไข: เพิ่มขนาดเพื่อลด Warning
            priority // แก้ไข: ช่วยเรื่อง LCP
            className="object-contain drop-shadow-lg" 
          />
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8 bg-slate-200/50 dark:bg-slate-900/80 p-6 rounded-[2rem] border border-white dark:border-slate-800 shadow-xl">
      {/* Row 1 */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {row1.map(s => <SpotItem key={s.id} spot={s} />)}
      </div>
      
      {/* Road Lane */}
      <div className="h-12 bg-slate-400 dark:bg-slate-700 rounded-lg flex items-center justify-around border-y-4 border-dashed border-white/30">
        {[...Array(6)].map((_, i) => <div key={i} className="w-10 h-1 bg-white/20" />)}
      </div>

      {/* Row 2 & 3 */}
      <div className="flex flex-col gap-8">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {row2.map(s => <SpotItem key={s.id} spot={s} />)}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {row3.map(s => <SpotItem key={s.id} spot={s} />)}
        </div>
      </div>
    </div>
  );
}