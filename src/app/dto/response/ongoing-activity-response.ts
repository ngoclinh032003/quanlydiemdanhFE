export interface OngoingActivityResponse {
    activityId?: number;
    title?: string;
    location?: string;
    startTime?: string; // ISO string, ví dụ: '2025-10-21T09:43:00'
    endTime?: string;   // ISO string
    status?: string;    // luôn là 'ongoing'
    attendanceStatus?: 'PRESENT' | 'ABSENT' | 'LATE' | 'NOT_CHECKED_IN';
    attendanceTime?: string; // ISO string
    method?: 'QR' | 'MANUAL' | 'IMPORT';
}
