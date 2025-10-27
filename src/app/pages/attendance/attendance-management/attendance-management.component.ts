import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { finalize, switchMap } from 'rxjs';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SharedZorroModules } from '../../../shared/SharedUiModule';
import { AttendanceResponse } from '../../../dto/response/attendance';
import { AttendanceService } from '../../../services/attendance.service';
import { ActivityService } from '../../../services/activity.service';
import { UserService } from '../../../services/user.service';
import { TokenStorageService } from '../../../services/token-storage-service';

@Component({
  selector: 'app-attendance-management',
  standalone: true,
  imports: [...SharedZorroModules],
  templateUrl: './attendance-management.component.html',
  styleUrls: ['./attendance-management.component.scss'],
})
export class AttendanceManagementComponent implements OnInit {
  filterForm!: FormGroup;
  activities: any[] = [];
  attendances: any[] = [];

  isLoading = false;
  isActivityLoading = false;

  editingItem: any = null;
  isEditModalVisible = false;

  // Phân trang
  pageIndex = 1;
  pageSize = 10;
  total = 0;

  constructor(
    private fb: FormBuilder,
    private activityService: ActivityService,
    private attendanceService: AttendanceService,
    private tokenService: TokenStorageService,
    private msg: NzMessageService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      activityId: [null],
      username: [''],
      status: [null],
      method: [null]
    });
    this.loadActivities();

    const userId = this.tokenService.getUser()?.id;
    this.attendanceService.getOngoingActivities(userId).subscribe({
      next: (res) => this.activities = res,
      error: () => this.msg.error('Không thể tải danh sách hoạt động đang diễn ra!')
    });
  }

  /** 🔹 Tải danh sách hoạt động để admin chọn */
  loadActivities(): void {
    this.isActivityLoading = true;

    // Ở đây ta không cần search/status, chỉ lấy tất cả hoạt động đang hiển thị
    this.activityService
      .getAll(0, 100, '', '') // ví dụ: lấy 100 hoạt động có trạng thái ACTIVE
      .pipe(finalize(() => (this.isActivityLoading = false)))
      .subscribe({
        next: (res: any) => {
          this.activities = res.content.sort(
            (a: any, b: any) => a.activityId - b.activityId
          );
        },
        error: () => {
          this.msg.error('Không thể tải danh sách hoạt động!');
        }
      });
  }

  onSearch(): void {
    const { activityId, username, status, method } = this.filterForm.value;

    if (!activityId && !username) {
      this.msg.warning('Vui lòng chọn hoạt động hoặc nhập username để tìm kiếm!');
      return;
    }

    // đảm bảo page/size hợp lệ
    const page = this.pageIndex ? this.pageIndex - 1 : 0; // nếu dùng pagination UI (pageIndex bắt đầu từ 1)
    const size = this.pageSize && this.pageSize > 0 ? this.pageSize : 10;

    const payload = {
      page,
      size,
      searchField01: activityId ? String(activityId) : null, // theo backend bạn đặt
      searchField02: username?.trim() || null,
      searchField03: status || null,
      searchField04: method || null
    };

    this.isLoading = true;
    this.attendanceService.searchParticipants(payload)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (res) => {
          // res là Page<ParticipantResponse>
          this.attendances = (res?.content || []).sort(
            (a: any, b: any) => a.attendanceId - b.attendanceId
          );
          this.total = res?.totalElements || this.attendances.length;
        },
        error: () => this.msg.error('Không thể tải dữ liệu điểm danh!')
      });
  }




  // 🔹 Tag màu cho trạng thái
  colorForStatus(status: string): string {
    switch (status) {
      case 'PRESENT':
        return 'green';
      case 'LATE':
        return 'orange';
      case 'ABSENT':
        return 'red';
      default:
        return 'default';
    }
  }

  labelForStatus(status: string): string {
    switch (status) {
      case 'PRESENT':
        return 'Có mặt';
      case 'LATE':
        return 'Muộn';
      case 'ABSENT':
        return 'Vắng';
      default:
        return 'Không xác định';
    }
  }

  /** 🟩 Mở modal chỉnh sửa trạng thái */
  openEditModal(item: any): void {

    this.editingItem = { ...item };
    console.log('DATA OPEN_MODAL=>>>>>>', JSON.stringify(this.editingItem));
    this.isEditModalVisible = true;
    setTimeout(() => this.cdr.detectChanges(), 0); // ép update sau tick
  }



  /** 🟩 Cập nhật trạng thái điểm danh */
  updateAttendanceStatus(): void {
    if (!this.editingItem) return;
    const { attendanceId, status } = this.editingItem;

    console.log('DATA UPDATE=>>>>>>', JSON.stringify(this.editingItem));

    this.attendanceService.updateStatus(attendanceId, { status }).subscribe({
      next: () => {
        this.msg.success('Cập nhật trạng thái thành công!');
        this.isEditModalVisible = false;
        this.onSearch(); // làm mới danh sách
      },
      error: () => this.msg.error('Không thể cập nhật trạng thái!')
    });
  }

  /** 🟩 Xoá bản ghi điểm danh */
  deleteAttendance(item: any): void {
    if (!item?.id) return;

    // Xác nhận trước khi xoá
    if (confirm(`Bạn có chắc muốn xoá điểm danh của "${item.userName}" không?`)) {
      this.attendanceService.delete(item.id).subscribe({
        next: () => {
          this.msg.success('Xoá điểm danh thành công!');
          this.onSearch(); // load lại dữ liệu
        },
        error: () => this.msg.error('Không thể xoá điểm danh!')
      });
    }
  }
}

