import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage-service';
import { environment } from '../../environments/environment';
import { LoginResponse } from '../dto/response/LoginResponse';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  private readonly authUrl = `${environment.baseUrl}/api/v1/auth`;
  authToken: string | null = '';
  redirectUrl: string = 'dashboard';
  public currentUser!: Observable<User>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private tokenService: TokenStorageService
  ) {

    if (window && window.sessionStorage) {
      this.authToken = this.tokenService.getToken();
      this.currentUser = this.tokenService.getUser();
    }
  }

  /** Gửi yêu cầu đăng nhập và trả về token + user */
  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authUrl}/login`, {
      username,
      password,
    });
  }

  /** Lấy token hiện tại từ session */
  getAuthToken(): string | null {
    this.authToken = this.tokenService.getToken();
    return this.tokenService.getToken();
  }

  /** Thực hiện logout: xóa session + chuyển hướng */
  logout(): void {
    this.tokenService.clearAllSessionStorage();
    this.router.navigateByUrl('/');
  }
}
