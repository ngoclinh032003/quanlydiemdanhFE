import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from './token-storage-service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private router: Router,
    private tokenStorage: TokenStorageService
  ) {}

  isLoggedIn(): boolean {
    const token = this.tokenStorage.getToken();
    return !!token;
  }

  logout() {
    this.tokenStorage.clearAllSessionStorage();
    this.router.navigate(['/login']);
  }
}
