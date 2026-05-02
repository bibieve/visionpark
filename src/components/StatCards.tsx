import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  colorClass: string;
}

export default function StatCard({ title, value, icon, colorClass }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm flex items-center justify-between border border-gray-100 dark:border-slate-700">
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold dark:text-white">{value}</h3>
      </div>
      <div className={`p-4 rounded-full ${colorClass} bg-opacity-20 dark:bg-opacity-20`}>
        {icon}
      </div>
    </div>
  );
}