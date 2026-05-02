export default function Zone2Map({ message }: { message: string }) {
  return (
    <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl border border-dashed border-gray-300 dark:border-slate-700 h-[400px] flex flex-col items-center justify-center text-center">
      <div className="text-[#264E70] dark:text-[#679186] mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      </div>
      <h3 className="text-xl font-bold dark:text-white mb-2">{message}</h3>
      <p className="text-gray-500 dark:text-gray-400 max-w-sm">
        ระบบโซน 2 กำลังอยู่ระหว่างการก่อสร้าง Layout และรอเชื่อมต่อข้อมูล API จริง
      </p>
    </div>
  );
}