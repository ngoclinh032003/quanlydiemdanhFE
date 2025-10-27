import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { HomeComponent } from './pages/dashboard/home/home.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { MainLayoutComponent } from './pages/layouts/main-layout/main-layout.component';
import { ChangePasswordComponent } from './pages/auth/change-password/change-password.component';
import { RegistrationComponent } from './pages/auth/registration/registration.component';
import { UserManComponent } from './pages/config/user-man/user-man.component';
import { ParamSystemManagementComponent } from './pages/config/param-system-management/param-system-management.component';
import { RoleManagementComponent } from './pages/config/role-management/role-management.component';
import { TraceUserActionComponent } from './pages/config/trace-user-action/trace-user-action.component';
import { ActivityManagementComponent } from './pages/activity/activity-management/activity-management.component';
import { ActivityListComponent } from './pages/activity/activity-list/activity-list.component';
import { RegistrationManagementComponent } from './pages/registration/registration-management/registration-management.component';
import { AttendanceManagementComponent } from './pages/attendance/attendance-management/attendance-management.component';
import { AttendanceCheckinComponent } from './pages/attendance/attendance-checkin/attendance-checkin.component';
import { ActivityReportComponent } from './pages/report/activity-report/activity-report.component';



export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'registration', component: RegistrationComponent },
  { path: 'change-password', component: ChangePasswordComponent },
  {
    path: 'dashboard',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' }, // 👈 redirect về home
      { path: 'home', component: HomeComponent },

      { path: 'activity-management', component: ActivityManagementComponent, canActivate: [AuthGuard] },

      { path: 'activity-list', component: ActivityListComponent, canActivate: [AuthGuard] },

      { path: 'registration-management', component: RegistrationManagementComponent, canActivate: [AuthGuard] },

      { path: 'attendance-management', component: AttendanceManagementComponent, canActivate: [AuthGuard] },

      { path: 'attendance-checkin', component: AttendanceCheckinComponent, canActivate: [AuthGuard] },

      { path: 'activity-report', component: ActivityReportComponent, canActivate: [AuthGuard] },

      { path: 'user-man', component: UserManComponent, canActivate: [AuthGuard] },

      {
        path: 'role-management', component: RoleManagementComponent, canActivate: [AuthGuard],
      },
      {
        path: 'param-system-management', component: ParamSystemManagementComponent, canActivate: [AuthGuard]
      },
      {
        path: 'trace-user-action', component: TraceUserActionComponent, canActivate: [AuthGuard],
      },
    ]
  },
  { path: '**', redirectTo: '' }
];
