// โครงสร้างข้อมูลช่องจอดรถ
export interface ParkingSpot {
  id: string;
  isOccupied: boolean;
  zone: number;
}

// สร้างข้อมูลจำลอง 43 ช่อง (แถว 1: 17, แถว 2: 13, แถว 3: 13)
export const mockSpotsZone1: ParkingSpot[] = Array.from({ length: 43 }, (_, i) => ({
  id: `${i < 17 ? 'A' : i < 30 ? 'B' : 'C'}${String((i % 17) + 1).padStart(2, '0')}`,
  isOccupied: i % 3 === 0, // ให้ช่องที่หาร 3 ลงตัวมีรถจอด (จะเหมือนกันทุกครั้ง)
  zone: 1
}));