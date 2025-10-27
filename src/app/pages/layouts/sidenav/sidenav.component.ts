import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ThemeConstantService } from '../../../shared/service/theme-constant.service';
import { MenuService } from '../../../shared/service/menu.service'; // chỉnh đường dẫn theo cấu trúc bạn
import { RouteInfo } from '../../../interface/router-info';
import { TokenStorageService } from '../../../services/token-storage-service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { LoginService } from '../../../services/login.service';
import { UserService } from '../../../services/user.service';
import { routes } from '../../../app.routes';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzLayoutModule,
    NzMenuModule,
    NzIconModule
  ],
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss'],
})
export class SidenavComponent implements OnInit {
   @Input() isFolded: boolean = false;
  menus: any[] = [];
  isSideNavDark: boolean = false;
  isExpand: boolean = false;
  menuItems: RouteInfo[];
  loginUserName: string;
  cif: string;
  roleName: string;
  loading = true;
  routeItems: any[];
  children: any[] = [];

  constructor(
    private themeService: ThemeConstantService,
    private menuService: MenuService,
    public router: Router,
    public message: NzMessageService,
    public loginservice: LoginService,
    private tokenStorage: TokenStorageService
  ) {

    this.loginUserName = this.tokenStorage.getUser().username;
    this.cif = this.tokenStorage.getUser().cif;
    // this.menuItems = ROUTES.filter((menuItem) => menuItem);
    this.menuItems = [];
    this.roleName = this.tokenStorage.getUser().roleName;
    this.routeItems = routes.filter((routeItem: any) => routeItem);

    this.getMenuList();
  }

  ngOnInit(): void {
    // Lấy danh sách menu từ MenuService
    for (const iterator of this.routeItems) {
      if (iterator.path === 'dashboard') {
        this.children = iterator.children;
      }
    }
    this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
    this.themeService.isExpandChanges.subscribe(isExpand => this.isExpand = isExpand);
    this.themeService.isSideNavDarkChanges.subscribe(isDark => this.isSideNavDark = isDark);

    // Theo dõi thay đổi trạng thái gập menu
    this.themeService.isMenuFoldedChanges.subscribe(
      (isFolded) => (this.isFolded = isFolded)
    );
  }


  getMenuList(): void {
    this.menuService.getMenuListByRoleName(this.roleName).subscribe(
      (data) => {
        if (data && data.length > 0) {

          this.menuItems = data;
          this.tokenStorage.saveListMenuOfUser(this.menuItems);
        } else this.message.error('Menu not found');
      },
      (error) => {
        console.log(error);
        this.message.error('Error occur when loading menu !');
      }
    );
  }
}
