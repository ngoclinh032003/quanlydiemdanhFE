// src/app/services/attendance.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AttendanceResponse } from '../dto/response/attendance';
import { CheckInRequest } from '../dto/request/checkin-request';
import { UpdateStatusRequest } from '../dto/request/update-status-request';
import { environment } from '../../environments/environment';
import { OngoingActivityResponse } from '../dto/response/ongoing-activity-response';

@Injectable({ providedIn: 'root' })
export class AttendanceService {

  private baseUrl = `${environment.baseUrl}/api/v1/attendances`;

  constructor(private http: HttpClient) { }

  // 1. Ghi nhận điểm danh (Check-in)zzzzz
  create(checkIn: CheckInRequest): Observable<AttendanceResponse> {
    return this.http.post<AttendanceResponse>(`${this.baseUrl}`, checkIn);
  }

  // 2. Lấy danh sách điểm danh theo activity
  getByActivity(activityId: number): Observable<AttendanceResponse[]> {
    return this.http.get<AttendanceResponse[]>(`${this.baseUrl}/activity/${activityId}`);
  }

  // 3. Lấy lịch sử điểm danh của 1 user
  getByUser(userId: number): Observable<AttendanceResponse[]> {
    return this.http.get<AttendanceResponse[]>(`${this.baseUrl}/user/${userId}`);
  }

  // 4. Cập nhật trạng thái
  updateStatus(attendanceId: number | string, body: UpdateStatusRequest) {
    return this.http.patch<AttendanceResponse>(`${this.baseUrl}/${attendanceId}`, body);
  }

  // 5. Xóa (soft delete)
  delete(attendanceId: number | string) {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${attendanceId}`);
  }

  searchParticipants(params: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/search`, params);
  }

  getOngoingActivities(userId: number): Observable<OngoingActivityResponse[]> {
    return this.http.get<OngoingActivityResponse[]>(`${this.baseUrl}/ongoing-activities/${userId}`);
  }

  // attendance.service.ts
  getOngoingActivityById(userId: number, activityId?: number): Observable<OngoingActivityResponse[]> {
    let url = `${this.baseUrl}/ongoing-activities/${userId}`;
    if (activityId !== undefined) {
      url += `?activityId=${activityId}`;
    }
    return this.http.get<OngoingActivityResponse[]>(url);
  }





}


