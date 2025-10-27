import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityResponse } from '../dto/response/ActivityResponse';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  register(activityId: number, userId: number) {
    throw new Error('Method not implemented.');
  }
  private baseUrl = `${environment.baseUrl}/api/v1/activities`;

  constructor(private http: HttpClient) { }

  getAll(page = 0, size = 10, search?: string, status?: string): Observable<any> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (search) params = params.set('search', search);
    if (status) params = params.set('status', status);

    return this.http.get<any>(this.baseUrl, { params });
  }

  create(activity: any): Observable<any> {
    return this.http.post(this.baseUrl, activity);
  }

  update(id: number, activity: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, activity);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
  // 🟢 1️⃣ Lấy danh sách (phân trang, search cơ bản)
  getAllPaginated(page: number = 0, size: number = 10, search: string = '', status?: string): Observable<any> {
    let url = `${this.baseUrl}?page=${page}&size=${size}`;
    if (search) url += `&search=${search}`;
    if (status) url += `&status=${status}`;
    return this.http.get(url);
  }

  // 🟣 2️⃣ Tìm kiếm nâng cao (lọc theo ngày, trạng thái, title)
  search(params: any = {}): Observable<any> {
    const query = new URLSearchParams();
    if (params.title) query.append('title', params.title);
    if (params.status) query.append('status', params.status);
    if (params.startDate) query.append('startDate', params.startDate);
    if (params.endDate) query.append('endDate', params.endDate);
    query.append('page', params.page ?? 0);
    query.append('size', params.size ?? 10);

    return this.http.get(`${this.baseUrl}/search?${query.toString()}`);
  }

}
