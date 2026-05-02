"use client";
import { useState, useEffect } from "react";
import { Moon, Sun, Globe, Car, CheckCircle, Info } from "lucide-react";
import { translations } from "@/src/data/translations";
import ParkingMap from "@/src/components/ParkingMap";
import ParkingGraph from "@/src/components/ParkingGraph";

export default function Dashboard() {
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<"th" | "en">("th");
  const [activeZone, setActiveZone] = useState<1 | 2>(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;
  const t = translations[lang];

  // Mock Data Zone 1
  const zone1Spots = Array.from({ length: 43 }, (_, i) => ({
    id: `${i < 17 ? 'A' : i < 30 ? 'B' : 'C'}${String((i % 17) + 1).padStart(2, '0')}`,
    isOccupied: i % 4 === 0
  }));

  return (
    <div className={isDark ? "dark" : ""}>
      <main className="min-h-screen bg-[#F1F5F9] dark:bg-slate-950 p-6 md:p-10 transition-colors duration-500">
        
        {/* Top Navbar */}
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3">
            {/* Logo: Blue-Yellow Gradient (Fixed) */}
            <h1 className="text-3xl font-black italic tracking-tighter bg-gradient-to-br from-blue-600 via-blue-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-sm">
              VisionPark
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button onClick={() => setLang(lang === "th" ? "en" : "th")} className="w-10 h-10 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-sm text-[#264E70] font-bold">
              {lang.toUpperCase()}
            </button>
            {/* Theme Toggle */}
            <button onClick={() => setIsDark(!isDark)} className="w-10 h-10 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-sm text-yellow-500">
              {isDark ? <Sun size={20}/> : <Moon size={20} className="text-slate-600"/>}
            </button>
          </div>
        </header>

        {/* Total Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title={t.availableTotal} value={137} icon={<CheckCircle className="text-[#44A194]"/>} color="border-[#44A194]"/>
          <StatCard title={t.occupiedTotal} value={13} icon={<Car className="text-[#EC8F8D]"/>} color="border-[#EC8F8D]"/>
          <StatCard title={t.remainingTotal} value={150} icon={<Info className="text-blue-500"/>} color="border-blue-500"/>
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h2 className="text-2xl font-extrabold text-[#264E70] dark:text-white">{t.zone} {activeZone}</h2>
               {/* Zone Slider Switch */}
               <div className="bg-gray-200 dark:bg-slate-800 p-1.5 rounded-full flex relative w-56 shadow-inner">
                  <div className={`absolute top-1.5 bottom-1.5 w-[48%] bg-white dark:bg-slate-600 rounded-full shadow transition-all duration-300 ${activeZone === 2 ? 'translate-x-[97%]' : 'translate-x-0'}`} />
                  <button onClick={() => setActiveZone(1)} className={`flex-1 relative z-10 text-sm font-bold py-2 ${activeZone === 1 ? 'text-[#264E70] dark:text-white' : 'text-gray-500'}`}>{t.zone1}</button>
                  <button onClick={() => setActiveZone(2)} className={`flex-1 relative z-10 text-sm font-bold py-2 ${activeZone === 2 ? 'text-[#264E70] dark:text-white' : 'text-gray-500'}`}>{t.zone2}</button>
               </div>
            </div>
            
            <ParkingMap zone={activeZone} spots={zone1Spots} />

            <div className="grid grid-cols-2 gap-4">
               <div className="bg-[#44A194]/10 p-4 rounded-2xl border border-[#44A194]/20 flex justify-between items-center">
                  <span className="text-[#44A194] font-bold">{t.available} ({t.zone} {activeZone})</span>
                  <span className="text-2xl font-black text-[#44A194]">24</span>
               </div>
               <div className="bg-[#EC8F8D]/10 p-4 rounded-2xl border border-[#EC8F8D]/20 flex justify-between items-center">
                  <span className="text-[#EC8F8D] font-bold">{t.occupied} ({t.zone} {activeZone})</span>
                  <span className="text-2xl font-black text-[#EC8F8D]">10</span>
               </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <ParkingGraph t={t} />
          </div>
        </div>
      </main>
    </div>
  );
}

// Small StatCard internal component
function StatCard({ title, value, icon, color }: any) {
  return (
    <div className={`bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border-b-8 ${color} shadow-lg flex items-center justify-between`}>
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-wider">{title}</p>
        <h3 className="text-4xl font-black mt-1 dark:text-white">{value}</h3>
      </div>
      <div className="w-14 h-14 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center shadow-inner">
        {icon}
      </div>
    </div>
  );
}