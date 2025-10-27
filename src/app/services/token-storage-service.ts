import { Injectable } from '@angular/core';
import { RouteInfo } from '../interface/router-info';

const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';
const MENU_KEY = 'menu-key';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  public saveToken(token: string): void {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.setItem(TOKEN_KEY, token);
  }

  public getToken(): string | null {
    return window.sessionStorage.getItem(TOKEN_KEY);
  }

  public saveUser(user: any): void {
    window.sessionStorage.removeItem(USER_KEY);
    window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public saveListMenuOfUser(routeInfos: RouteInfo[]) {
    window.sessionStorage.removeItem(MENU_KEY);
    window.sessionStorage.setItem(MENU_KEY, JSON.stringify(routeInfos));
  }

  public getUser(): any {
    const user = window.sessionStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  public clearAllSessionStorage(): void {
    window.sessionStorage.clear();
  }
}
