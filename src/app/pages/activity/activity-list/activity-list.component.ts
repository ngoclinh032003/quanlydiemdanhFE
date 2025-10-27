import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivityService } from '../../../services/activity.service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';
import { RegistrationService } from '../../../services/registration.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { TokenStorageService } from '../../../services/token-storage-service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-activity-list',
  standalone: true,
  imports: [
    ...SharedZorroModules
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './activity-list.component.html',
  styleUrls: ['./activity-list.component.scss'],
})
export class ActivityListComponent implements OnInit {
  listOfActivity: any[] = [];
  isLoading = false;

  // Biến tìm kiếm
  searchTitle: string = '';
  searchStatus: string = '';
  startDate?: string;
  endDate?: string;

  // Phân trang
  pageIndex = 1;
  pageSize = 10;
  total = 0;

  // 🔹 Lưu danh sách activityId mà user đã đăng ký
  registeredActivityIds: Set<number> = new Set<number>();

  constructor(
    private activityService: ActivityService,
    private registrationService: RegistrationService,
    private msg: NzMessageService,
    private tokenService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.loadActivities();
    this.loadUserRegistrations();
  }

  // 🔹 Load danh sách đăng ký của user hiện tại
  loadUserRegistrations(): void {
    const userId = this.tokenService.getUser()?.id;
    if (!userId) return;

    this.registrationService.getByUser(userId).subscribe({
      next: (res: any[]) => {
        this.registeredActivityIds = new Set(res.map(r => r.activityId));
      },
      error: () => this.msg.error('Không tải được danh sách đăng ký')
    });
  }

  // ✅ Load toàn bộ danh sách
  loadActivities() {
    this.isLoading = true;
    this.activityService
      .getAllPaginated(this.pageIndex - 1, this.pageSize)
      .subscribe({
        next: (res: any) => {
          this.listOfActivity = res.content.sort(
            (a: any, b: any) => a.activityId - b.activityId
          );
          this.total = res.totalElements;
          this.isLoading = false;
        },
        error: () => (this.isLoading = false),
      });
  }

  // ✅ Tìm kiếm
  searchActivities() {
    this.isLoading = true;
    this.activityService
      .search({
        title: this.searchTitle,
        status: this.searchStatus,
        startDate: this.startDate,
        endDate: this.endDate,
        page: this.pageIndex - 1,
        size: this.pageSize,
      })
      .subscribe({
        next: (res: any) => {
          this.listOfActivity = res.content.sort(
            (a: any, b: any) => a.activityId - b.activityId
          );
          this.total = res.totalElements;
          this.isLoading = false;
        },
        error: () => (this.isLoading = false),
      });
  }

  // ✅ Reset
  resetSearch() {
    this.searchTitle = '';
    this.searchStatus = '';
    this.startDate = undefined;
    this.endDate = undefined;
    this.pageIndex = 1;
    this.loadActivities();
  }

  // ✅ Khi chuyển trang
  onPageChange(page: number) {
    this.pageIndex = page;
    if (this.searchTitle || this.searchStatus || this.startDate || this.endDate) {
      this.searchActivities();
    } else {
      this.loadActivities();
    }
  }

  // 🧭 Đăng ký
  registerActivity(activity: any): void {
    const userId = this.tokenService.getUser()?.id;
    if (!userId) {
      this.msg.warning('Vui lòng đăng nhập để đăng ký!');
      return;
    }

    const request = { activityId: activity.activityId, userId: userId };
    this.isLoading = true;

    this.registrationService.create(request)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (res) => {
          this.msg.success(`Đăng ký thành công cho hoạt động "${activity.title}"`);
          activity.participantCount = (activity.participantCount || 0) + 1;

          // 🔹 Cập nhật Set đã đăng ký để hiển thị "Đã đăng ký"
          this.registeredActivityIds.add(activity.activityId);
        },
        error: (err) => {
          console.error(err);
          this.msg.error(err?.error?.message || 'Đăng ký thất bại!');
        }
      });
  }

  // ✅ Kiểm tra có được đăng ký không (activity sắp diễn ra & chưa đăng ký)
  canRegister(activity: any): boolean {
    return activity.status === 'upcoming' && !this.registeredActivityIds.has(activity.activityId);
  }

  // 🔹 Kiểm tra đã đăng ký
  hasRegistered(activity: any): boolean {
    return this.registeredActivityIds.has(activity.activityId);
  }


}
