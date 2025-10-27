export interface CheckInRequest {
  activityId: number;
  userId: number;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  method: 'QR' | 'MANUAL' | 'IMPORT';
}
