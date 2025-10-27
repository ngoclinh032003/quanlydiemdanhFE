import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegistrationRequest } from '../dto/request/registration-request';
import { RegistrationResponse } from '../dto/response/registration-response';
import { environment } from '../../environments/environment';

export interface RegistrationStatusUpdateRequest {
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class RegistrationService {

  private baseUrl = `${environment.baseUrl}/api/v1/registrations`;

  constructor(private http: HttpClient) { }

  // Gọi API tạo đăng ký
  create(request: RegistrationRequest): Observable<RegistrationResponse> {
    return this.http.post<RegistrationResponse>(this.baseUrl, request);
  }

  // 🟢 Lấy danh sách đăng ký phân trang
  getAllPaginated(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}?page=${page}&size=${size}`);
  }

  // 🟢 Cập nhật trạng thái đăng ký
  updateStatus(registrationId: number, request: RegistrationStatusUpdateRequest): Observable<any> {
    return this.http.patch<any>(`${this.baseUrl}/${registrationId}`, request);
  }

  // 🟢 Xoá đăng ký
  delete(registrationId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${registrationId}`);
  }

  // 🟢 Lấy đăng ký theo hoạt động
  getByActivity(activityId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/activity/${activityId}`);
  }

  // 🟢 Lấy đăng ký theo user
  getByUser(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);
  }
}
