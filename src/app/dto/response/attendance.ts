export interface AttendanceResponse {
  attendanceId: number;
  activityId: number;
  userId?: number;
  activityTitle?: string;
  attendanceTime?: string; // ISO string
  status?: 'PRESENT' | 'ABSENT' | 'LATE';
  method?: 'QR' | 'MANUAL' | 'IMPORT';
  isDeleted?: boolean;
}