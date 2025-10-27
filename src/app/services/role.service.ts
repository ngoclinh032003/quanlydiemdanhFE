import { Injectable } from '@angular/core';
import { HttpClient  } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class RoleService {

  baseUrl = environment.baseUrl;

  constructor(
    public httpClient: HttpClient) { }

  create(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/create-role'
    return this.httpClient.post(url, data);
  }

  editRole(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/edit-role'
    return this.httpClient.put(url, data);
  }

  getListRole(): Observable<any> {
    const url = this.baseUrl + '/api/v1/get-role'
    return this.httpClient.put(url , null);
  }

  changeStatus(id: any, action: string): Observable<any> {
    const url = this.baseUrl + '/api/v1/role/action/' + action;
    return this.httpClient.put(`${url}/${id}`, null);
  }

  checkRoleMenu(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/role/find/checkRoleMenu';
    return this.httpClient.put(url, data, {responseType: 'text'});
  }

  removeRole(data: number): Observable<any> {
    const url = this.baseUrl + '/api/v1/role/remove';
    return this.httpClient.put(url, data);
  }


  getMenuByRole(data: string): Observable<any> {
    const url = this.baseUrl + '/api/v1/role/get-menu-ids';
    return this.httpClient.put(url, data, {responseType: 'text'});
  }



}
