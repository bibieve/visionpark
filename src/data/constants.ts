// ควบคุมคำแปลภาษาตามที่คุณต้องการ
export const translations = {
  th: {
    available: "ช่องจอดว่าง",
    occupied: "ใช้งานแล้ว",
    total: "ช่องจอดทั้งหมด",
    zone1: "โซน 1",
    zone2: "โซน 2",
    search: "ค้นหาช่องจอด...",
    statsTitle: "สถิติการจอดรถรายชั่วโมง",
    zone2Mock: "โซน 2 กำลังอยู่ระหว่างการก่อสร้าง / เชื่อมต่อ API",
  },
  en: {
    available: "Available spots",
    occupied: "Occupied spots",
    total: "Total spots",
    zone1: "Zone 1",
    zone2: "Zone 2",
    search: "Search parking spot...",
    statsTitle: "Hourly Parking Statistics",
    zone2Mock: "Zone 2 is under construction / API pending",
  }
};

export type Lang = 'th' | 'en';

// ข้อมูลจำลองกราฟ
export const mockChartData = [
  { time: "06:00", count: 10 },
  { time: "09:00", count: 45 },
  { time: "12:00", count: 85 },
  { time: "15:00", count: 70 },
  { time: "18:00", count: 90 },
  { time: "21:00", count: 30 },
];