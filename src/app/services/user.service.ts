import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { SearchParam } from '../models/search-param';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  baseUrl = environment.baseUrl;

  constructor(
    public httpClient: HttpClient) { }

  search(param: SearchParam): Observable<any> {
    if ((param.searchField02 == '' || param.searchField02 == undefined) && param.searchField01 == '-1')
      return this.getAll(param);
    else
      return this.getByUser(param);

  }

  getAll(param: SearchParam): Observable<any> {
    const url = this.baseUrl + '/api/v1/get-user'
    return this.httpClient.put(url, param);
  }

  getByUser(param: SearchParam): Observable<any> {
    const url = this.baseUrl + '/api/v1/search'
    return this.httpClient.put(url, param);
  }

  create(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/create-user'
    return this.httpClient.post(url, data);
  }

  registration(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/registration'
    return this.httpClient.post(url, data);
  }

  changeStatus(username: string, action: string): Observable<any> {
    const url = this.baseUrl + '/api/v1/user-action/' + action;
    return this.httpClient.put(`${url}/${username}`, null);
  }

  getListAccount(request: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/get-account'
    return this.httpClient.put(url, request);
  }

  resetPassword(userName: string): Observable<any> {
    const url = this.baseUrl + '/api/v1/reset-password'
    return this.httpClient.put(url, userName);
  }

  userChangePassword(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/user-change-password';
    return this.httpClient.put(url, data);
  }

  updateCifNumber(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/update-cif-number';
    return this.httpClient.put(url, data);
  }

  deleteUser(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/delete-user';
    return this.httpClient.put(url, data, { responseType: "text" });
  }

  editRoleUser(data: any): Observable<any> {
    const url = this.baseUrl + '/api/v1/edit-user-role';
    return this.httpClient.put(url, data, { responseType: "text" });
  }

getByUsername(username: string): Observable<any> {
  const url = `${this.baseUrl}/api/v1/users/${username}`;
  return this.httpClient.get(url);
}


}
