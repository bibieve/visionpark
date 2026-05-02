import Image from "next/image";

// สร้างข้อมูลจำลองแบบ Static (ไม่ใช้ Random เพื่อกัน Error)
const generateStaticSpots = (count: number, prefix: string, occupiedIndexes: number[]) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}${String(i + 1).padStart(2, '0')}`,
    isOccupied: occupiedIndexes.includes(i)
  }));
};

const row1 = generateStaticSpots(17, 'A', [2, 5, 8, 14]);
const row2 = generateStaticSpots(13, 'B', [0, 4, 11]);
const row3 = generateStaticSpots(13, 'C', [1, 7, 10]);

export default function Zone1Map() {
  const renderRow = (spots: any[]) => (
    <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
      {spots.map((spot) => (
        <div
          key={spot.id}
          className={`relative min-w-[60px] h-24 rounded-lg flex flex-col items-center justify-start pt-2 font-bold text-xs shadow-inner
            ${spot.isOccupied ? 'bg-[#EC8F8D] text-white' : 'bg-[#44A194] text-white'}`}
        >
          <span className="z-10">{spot.id}</span>
          {spot.isOccupied && (
            <div className="absolute bottom-2 w-10 h-14">
               {/* ต้องมีไฟล์ car.png ในโฟลเดอร์ public */}
              <Image src="/car.png" alt="car" fill className="object-contain drop-shadow-md" />
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-700">
      <div className="space-y-6">
        {renderRow(row1)}
        
        {/* เลนถนนจำลอง */}
        <div className="w-full h-8 border-y-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
            <span className="text-gray-400 dark:text-gray-500 text-xs tracking-[0.5em]">DRIVEWAY</span>
        </div>

        {renderRow(row2)}
        {renderRow(row3)}
      </div>
    </div>
  );
}