import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: "06:00", today: 20, yesterday: 40, before: 30 },
  { time: "10:00", today: 70, yesterday: 60, before: 50 },
  { time: "14:00", today: 40, yesterday: 90, before: 70 },
  { time: "18:00", today: 85, yesterday: 70, before: 60 },
  { time: "22:00", today: 30, yesterday: 20, before: 40 },
];

export default function ParkingGraph({ t }: any) {
  const [day, setDay] = useState<"today" | "yesterday" | "before">("today");

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-lg border border-gray-100 dark:border-slate-800">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-700 dark:text-white text-sm">{t.graphTitle}</h3>
        <select onChange={(e:any) => setDay(e.target.value)} className="text-xs bg-gray-100 dark:bg-slate-800 p-2 rounded-xl outline-none">
          <option value="today">{t.historyDay1}</option>
          <option value="yesterday">{t.historyDay2}</option>
          <option value="before">{t.historyDay3}</option>
        </select>
      </div>
      <div className="h-[200px] w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" fontSize={10} axisLine={false} tickLine={false} />
            <YAxis fontSize={10} axisLine={false} tickLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey={day} stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}