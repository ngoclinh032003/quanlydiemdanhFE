import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { LoginService } from '../services/login.service';
import { TokenStorageService } from '../services/token-storage-service';
import { RoleService } from '../services/role.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(
    private router: Router,
    private loginService: LoginService,
    private tokenStorageService: TokenStorageService,
    private messageService: NzMessageService,
    private roleService: RoleService
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    const url = state.url;
    const currentUser = this.tokenStorageService.getUser();

    if (currentUser) {
      const roleName = currentUser.roleName;

      // Kiểm tra quyền truy cập menu theo role
      this.roleService.checkRoleMenu({ roleName, pathMenu: url }).subscribe({
        next: (resp) => {
          if (resp === 'Deactivate') {
            this.messageService.warning('Truy cập không hợp lệ.');
            this.router.navigate(['/dashboard/home']);
          }
        },
        error: (error) => {
          this.router.navigate(['/dashboard/home']);
          console.error(error);
        }
      });

      // Kiểm tra role có khớp với quyền yêu cầu của route không
      const allowedRoles = route.data['role'];
      if (allowedRoles && !allowedRoles.includes(roleName)) {
        this.messageService.error('Truy cập không hợp lệ, bạn sẽ bị đăng xuất!');
        this.loginService.logout();
        return false;
      }

      return true;
    }

    // Nếu chưa login thì kiểm tra trạng thái token
    return this.checkLogin(url);
  }

  canActivateChild(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    return this.canActivate(route, state);
  }

  private checkLogin(url: string): true | UrlTree {
    if (this.loginService.authToken) {
      return true;
    }

    // Lưu URL cần redirect sau khi login
    this.loginService.redirectUrl = url;

    // Chuyển hướng về trang login
    return this.router.parseUrl('/');
  }
}
