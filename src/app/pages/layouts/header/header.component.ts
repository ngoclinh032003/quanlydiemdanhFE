import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { RouterModule, Router } from '@angular/router';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { FormBuilder, Validators, ValidatorFn, AbstractControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RouteInfo } from '../../../interface/router-info';
import { LoginService } from '../../../services/login.service';
import { MenuService } from '../../../shared/service/menu.service';
import { UserService } from '../../../services/user.service';
import { TokenStorageService } from '../../../services/token-storage-service';
import { ThemeConstantService } from '../../../shared/service/theme-constant.service';
import { routes } from '../../../app.routes';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { SearchComponent } from "../search/search.component";
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzListModule } from 'ng-zorro-antd/list';
import { QuickViewComponent } from "../quick-view/quick-view.component";
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NotificationService } from '../../../services/notification.service';

// date-fns cho format thời gian
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

// WebSocket
import SockJS from 'sockjs-client/dist/sockjs.js';

import { Client, IMessage } from '@stomp/stompjs';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [
    CommonModule,
    NzLayoutModule,
    NzDropDownModule,
    NzAvatarModule,
    NzIconModule,
    RouterModule,
    NzDrawerModule,
    SearchComponent,
    NzBadgeModule,
    NzListModule,
    QuickViewComponent,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    ReactiveFormsModule
  ],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit {

  // UI state
  searchVisible = false;
  quickViewVisible = false;
  isFolded = false;
  isExpand = false;
  isSideNavDark = false;
  isChangePasswordModalVisible = false;
  loading = true;

  // User info
  loginUserName: string;
  roleName: string;
  userAccountStatus = 'Đang hoạt động';

  // Menu
  menuItems: RouteInfo[] = [];
  routeItems: any[] = routes.filter((routeItem: any) => routeItem);
  children: any[] = [];

  // Forms
  changePasswordForm: FormGroup;

  // Notifications
  notificationList: any[] = [];
  unreadCount = 0;
  private stompClient!: Client;

  constructor(
    private fb: FormBuilder,
    public router: Router,
    public message: NzMessageService,
    public loginservice: LoginService,
    private menuService: MenuService,
    private userService: UserService,
    private tokenStorage: TokenStorageService,
    private themeService: ThemeConstantService,
    private notificationService: NotificationService
  ) {
    const user = this.tokenStorage.getUser();
    this.loginUserName = user?.username || 'Guest';
    this.roleName = user?.roleName || '';

    this.changePasswordForm = this.fb.group({
      oldPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', this.confirmPasswordValidator()],
    });

  }

  ngOnInit(): void {
    this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
    this.themeService.isExpandChanges.subscribe(isExpand => this.isExpand = isExpand);
    this.themeService.isSideNavDarkChanges.subscribe(isDark => this.isSideNavDark = isDark);

    const user = this.tokenStorage.getUser();
    this.loginUserName = user?.username;
    this.roleName = user?.roleName;

    // 1️⃣ Load danh sách cũ khi user đăng nhập (non-realtime)
    this.notificationService.fetchNotifications(this.loginUserName).subscribe();

    // 2️⃣ Kết nối realtime WebSocket
    this.notificationService.connect(this.loginUserName);

    // 3️⃣ Lắng nghe stream để cập nhật UI
    this.notificationService.notifications$.subscribe(list => {
      this.notificationList = list.map(n => ({
        ...n,
        color: n.read ? 'text-muted' : 'text-primary'
      }));
      this.unreadCount = list.filter(n => !n.read).length;
    });

  }

  /** =================== THEME & NAV ==================== */
  toggleFold() {
    this.isFolded = !this.isFolded;
    this.themeService.toggleFold(this.isFolded);
  }

  toggleExpand() {
    this.isFolded = false;
    this.isExpand = !this.isExpand;
    this.themeService.toggleExpand(this.isExpand);
    this.themeService.toggleFold(this.isFolded);
  }

  searchToggle(): void {
    this.searchVisible = !this.searchVisible;
  }

  quickViewToggle(): void {
    this.quickViewVisible = !this.quickViewVisible;
  }

  get drawerWidth(): number {
    return window.innerWidth < 600 ? window.innerWidth : 380;
  }

  /** =================== NOTIFICATIONS ==================== */

  formatTime(date: string | Date): string {
    if (!date) return '';
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: vi });
  }

  trackByNotificationId(index: number, item: any): number {
    return item.id;
  }


  markAsRead(id: number): void {
    // this.notificationService.markAsRead(id).subscribe(() => {
    //   const noti = this.notificationList.find(n => n.id === id);
    //   if (noti) {
    //     noti.isRead = true;
    //     noti.color = 'text-muted';
    //     this.unreadCount = Math.max(0, this.unreadCount - 1);
    //   }
    // });
    this.notificationService.markAsRead(id).subscribe();
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe(() => {
      this.notificationList.forEach(n => {
        n.isRead = true;
        n.color = 'text-muted';
      });
      this.unreadCount = 0;
    });
  }

  /** =================== PASSWORD ==================== */

  confirmPasswordValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      if (!control.value)
        return { required: true };

      if (this.changePasswordForm?.value.newPassword !== control.value)
        return { notMatch: true };

      return null;
    };
  }

  confirmPasswordErrorTip(): string {
    if (this.changePasswordForm.get('confirmPassword')?.hasError('notMatch'))
      return 'Confirm password does not match';
    return '';
  }

  doShowChangePasswordModal(): void {
    this.isChangePasswordModalVisible = true;
  }

  doHideChangePasswordModal(): void {
    this.isChangePasswordModalVisible = false;
  }

  doChangePassword(): void {
    const dataPass = {
      username: this.loginUserName,
      currentPassword: this.changePasswordForm.value.oldPassword,
      newPassword: this.changePasswordForm.value.newPassword,
    };

    if (confirm('Do you want to change your password ?')) {
      this.userService.userChangePassword(dataPass).subscribe(() => {
        this.loginservice.logout();
        this.message.success(
          'Your password has been changed successfully. Please login again.',
          { nzDuration: 7000 }
        );
      });
    }
  }

  /** =================== AUTH ==================== */
  doLogout(): void {
    this.loginservice.logout();
    this.message.info('Logout success');
  }
}
