import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WebMenuResponse } from '../../dto/response/WebMenuResponse';
import { RouteInfo } from '../../interface/router-info';
import { SearchParam } from '../../models/search-param';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  baseUrl = environment.baseUrl;

  constructor(
    public httpClient: HttpClient
  ) { }

  getAllMenu(): Observable<WebMenuResponse[]> {
    const url = this.baseUrl + '/api/v1/menu/getAll';
    return this.httpClient.get<WebMenuResponse[]>(url);
  }

  getMenuListByRoleName(roleName: string): Observable<RouteInfo[]> {
    const url = this.baseUrl + '/api/v1/menu/get-menu-list/' + roleName;
    return this.httpClient.get<RouteInfo[]>(url);
  }
  updateActiveStatus(searchParam: SearchParam): Observable<any> {
    const url = this.baseUrl + '/api/v1/role-menu/update-active-status';
    return this.httpClient.put(url, searchParam);
  }
}
