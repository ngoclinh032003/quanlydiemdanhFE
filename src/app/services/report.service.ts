import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportSummary } from '../interface/report-summary';
import { environment } from '../../environments/environment';


@Injectable({
    providedIn: 'root'
})
export class ReportService {

    private baseUrl = `${environment.baseUrl}/api/v1/reports`;

    constructor(private http: HttpClient) { }

    getSummary(startDate?: string, endDate?: string, limit?: number): Observable<ReportSummary> {
        let params = new HttpParams();
        if (startDate) params = params.set('startDate', startDate);
        if (endDate) params = params.set('endDate', endDate);
        if (limit) params = params.set('limit', limit);
        return this.http.get<ReportSummary>(`${this.baseUrl}/summary`, { params });
    }

    downloadFile(type: 'pdf' | 'excel', startDate?: string, endDate?: string, limit?: number): Observable<Blob> {
        let params = new HttpParams();
        if (startDate) params = params.set('startDate', startDate);
        if (endDate) params = params.set('endDate', endDate);
        if (limit) params = params.set('limit', limit);
        return this.http.get(`${this.baseUrl}/summary/${type}`, { params, responseType: 'blob' });
    }
}
