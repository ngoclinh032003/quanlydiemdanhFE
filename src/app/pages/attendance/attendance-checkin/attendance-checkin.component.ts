import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AttendanceService } from '../../../services/attendance.service';
import { ActivityService } from '../../../services/activity.service';
import { TokenStorageService } from '../../../services/token-storage-service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { SharedZorroModules } from '../../../shared/SharedUiModule';
import QRCode from 'qrcode';

@Component({
  selector: 'app-attendance-checkin',
  standalone: true,
  imports: [...SharedZorroModules],
  templateUrl: './attendance-checkin.component.html',
  styleUrls: ['./attendance-checkin.component.scss']
})
export class AttendanceCheckinComponent implements OnInit {

  activities: any[] = [];
  attendances: any[] = [];
  isLoading = false;
  isActivityLoading = false;

  filterForm: FormGroup;

  // Modal chỉnh sửa trạng thái
  isEditModalVisible = false;
  editingItem: any = null;

  isQrModalVisible = false;
  selectedActivity: any = null;
  qrImageSrc: string = '';

  constructor(
    private fb: FormBuilder,
    private activityService: ActivityService,
    private attendanceService: AttendanceService,
    private tokenService: TokenStorageService,
    private msg: NzMessageService
  ) {
    // Khởi tạo form filter
    this.filterForm = this.fb.group({
      activityId: [null],
      username: [''],
      status: [null],
      method: [null],
      activityName: ['']
    });
  }

  ngOnInit(): void {
    this.loadActivities();
  }

  // 🔹 Load danh sách hoạt động
  loadActivities() {
    this.isActivityLoading = true;
    const userId = this.tokenService.getUser()?.id;

    this.attendanceService.getOngoingActivities(userId).subscribe({
      next: (res) => {
        this.activities = res;
        this.isActivityLoading = false;
      },
      error: () => {
        this.msg.error('Không thể tải danh sách hoạt động đang diễn ra!');
        this.isActivityLoading = false;
      }
    });
  }

  onSearchActivities() {
    const { activityId } = this.filterForm.value; // lấy activityId từ dropdown
    this.isActivityLoading = true;

    this.loadActivitiesbyId(activityId);
  }

  loadActivitiesbyId(activityId?: number) {
    const userId = this.tokenService.getUser()?.id;

    this.attendanceService.getOngoingActivityById(userId, activityId).subscribe({
      next: (res) => {
        this.activities = res;
        this.isActivityLoading = false;
      },
      error: () => {
        this.msg.error('Không thể tải danh sách hoạt động!');
        this.isActivityLoading = false;
      }
    });
  }

  // Nút làm mới
  onRefreshActivities() {
    this.isActivityLoading = true;
    this.filterForm.reset(); // reset form để clear selection
    this.loadActivities(); // load toàn bộ hoạt động
  }


  // Hàm điểm danh chung
  checkIn(activityId: number, method: 'MANUAL' | 'QR' | 'IMPORT') {
    const userId = this.tokenService.getUser()?.id;
    if (!userId) {
      this.msg.error('Không tìm thấy thông tin người dùng!');
      return;
    }

    const req = {
      activityId,
      userId,
      status: 'PRESENT' as const,
      method
    };

    this.attendanceService.create(req).subscribe({
      next: () => {
        this.msg.success('Điểm danh thành công!');
        this.loadActivities();
        if (method === 'QR') this.isQrModalVisible = false; // đóng modal sau khi check-in
      },
      error: () => this.msg.error('Điểm danh thất bại!')
    });
  }


  async openQrModal(activity: any) {
    this.selectedActivity = activity;
    this.isQrModalVisible = true;

    const data = JSON.stringify({ activityId: activity.activityId });

    try {
      this.qrImageSrc = await QRCode.toDataURL(data);
    } catch (err: any) {
      console.error(err);
    }
  }


  // updateAttendanceStatus() {
  //   if (!this.editingItem) return;

  //   this.attendanceService.updateAttendanceStatus(this.editingItem).subscribe({
  //     next: () => {
  //       this.msg.success('Cập nhật trạng thái thành công!');
  //       this.isEditModalVisible = false;
  //       this.loadAttendances();
  //     },
  //     error: () => this.msg.error('Cập nhật thất bại!')
  //   });
  // }

  // 🔹 Hàm hiển thị màu tag trạng thái
  colorForStatus(status: string): string {
    switch (status) {
      case 'PRESENT': return 'green';
      case 'LATE': return 'orange';
      case 'ABSENT': return 'red';
      default: return 'default';
    }
  }

  // 🔹 Hàm hiển thị nhãn tag trạng thái
  labelForStatus(status: string): string {
    switch (status) {
      case 'PRESENT': return 'Có mặt';
      case 'LATE': return 'Muộn';
      case 'ABSENT': return 'Vắng';
      default: return 'Chưa xác định';
    }
  }

}
