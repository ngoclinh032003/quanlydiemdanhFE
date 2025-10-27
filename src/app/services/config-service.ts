import { Injectable } from '@angular/core';
import { HttpClient  } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {UpdateConfigRequest} from "../dto/request/update-config-request";
import { SearchParam } from '../dto/request/search-param-request';
import { AppConfigResponse } from '../dto/response/AppConfigResponse';


@Injectable({
  providedIn: 'root'
})
export class ConfigService {

  baseUrl = environment.baseUrl;

  constructor(
    public httpClient: HttpClient) { }


  getUserLog(searchParam: SearchParam): Observable<any>{
    const url = this.baseUrl + '/api/v1/log/get-log';
    console.log("searchParam:" + JSON.stringify(searchParam));
    console.log("url:" + url);
    return this.httpClient.put(url, searchParam);
  }

  findJobReports(searchParam: SearchParam): Observable<any>{
    const url = this.baseUrl + '/api/v1/job/findJobReports';
    return this.httpClient.put(url, searchParam);
  }

  findListSchedule(searchParam: SearchParam): Observable<any>{
    const url = this.baseUrl + '/api/v1/getAllJob';
    return this.httpClient.put(url, searchParam);
  }


  findListNotification(searchParam: SearchParam): Observable<any> {
    const url = this.baseUrl + '/api/v1/event/getListEventInfo';
    return this.httpClient.put(url, searchParam);
  }

  findSystemInfo(searchParam: SearchParam): Observable<any> {
    let url = '';
    if(searchParam.searchField01 === 'info'){
      url = this.baseUrl + '/api/v1/getSystemInfo';
    }else{
      url = this.baseUrl + '/api/v1/getSystemHealth';
    }
    return this.httpClient.put(url, searchParam);
  }

  findListParam(): Observable<AppConfigResponse[]> {
    const url = this.baseUrl + '/api/v1/param/getAllParam';
    return this.httpClient.put<AppConfigResponse[]>(url , null);
  }
  updateParamSystem(data: UpdateConfigRequest): Observable<any> {
    const url = this.baseUrl + '/api/v1/param/updateParamSystemById';
    return this.httpClient.put(url, data);
  }

}
