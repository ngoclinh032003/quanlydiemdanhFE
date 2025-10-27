import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzLayoutModule,
    NzMenuModule,
    NzIconModule,
    NzButtonModule,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  menus = [
    {
      title: 'Quản lý sinh viên',
      icon: 'user',
      children: [
        { label: 'Danh sách sinh viên', path: '/students' },
        { label: 'Thêm mới sinh viên', path: '/students/add' }
      ]
    },
    {
      title: 'Quản lý lớp học',
      icon: 'team',
      children: [
        { label: 'Danh sách lớp học', path: '/classes' }
      ]
    },
    {
      title: 'Quản lý khóa học',
      icon: 'book',
      children: [
        { label: 'Danh sách khóa học', path: '/courses' }
      ]
    },
    {
      title: 'Quản lý giảng viên',
      icon: 'solution',
      children: [
        { label: 'Danh sách giảng viên', path: '/teachers' }
      ]
    },
    {
      title: 'Thống kê & báo cáo',
      icon: 'bar-chart',
      children: [
        { label: 'Báo cáo tổng hợp', path: '/reports' }
      ]
    },
    {
      title: 'Quản trị hệ thống',
      icon: 'setting',
      children: [
        { label: 'Phân quyền', path: '/admin/roles' }
      ]
    }
  ];

  constructor(private router: Router) {}

  navigate(path: string): void {
    this.router.navigateByUrl(path);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/login');
  }
}
