import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService, NzModalRef } from 'ng-zorro-antd/modal';
import { finalize } from 'rxjs';
import { TokenStorageService } from '../../../services/token-storage-service';
import { ActivityService } from '../../../services/activity.service';
import { ActivityResponse } from '../../../dto/response/ActivityResponse';
import { SharedZorroModules } from '../../../shared/SharedUiModule';

@Component({
  selector: 'app-activity-management',
  standalone: true,
  imports: [...SharedZorroModules],
  templateUrl: './activity-management.component.html',
  styleUrls: ['./activity-management.component.scss'],
})
export class ActivityManagementComponent implements OnInit {
  listOfActivity: ActivityResponse[] = [];
  isLoading = false;
  addForm!: FormGroup;
  isAdmin = false;
  editForm!: FormGroup;
  currentModalRef?: NzModalRef;
  selectedActivity: any = null;

  // 🔍 Biến tìm kiếm
  searchTitle: string = '';
  searchStatus: string = '';
  startDate?: string;
  endDate?: string;

  // 🔢 Phân trang
  pageIndex = 1;
  pageSize = 10;
  total = 0;

  constructor(
    private fb: FormBuilder,
    private msg: NzMessageService,
    private modal: NzModalService,
    private tokenService: TokenStorageService,
    private activityService: ActivityService
  ) { }

  ngOnInit(): void {
    const user = this.tokenService.getUser();
    this.isAdmin = user?.roleName === 'ADMIN';

    this.addForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      startTime: [null, Validators.required],
      endTime: [null, Validators.required],
      location: ['', Validators.required],
      maxParticipants: [10, [Validators.required, Validators.min(1)]],
    });

    this.editForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      location: ['', Validators.required],
      maxParticipants: [10, Validators.required],
    });

    this.loadActivities();
  }

  // 🟢 Load danh sách hoạt động (có thể kết hợp tìm kiếm)
  loadActivities(): void {
    this.isLoading = true;

    this.activityService
      .getAllPaginated(this.pageIndex - 1, this.pageSize, this.searchTitle, this.searchStatus)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res: any) => {
          const content = res.content || res.data || [];
          this.listOfActivity = content.sort((a: any, b: any) => a.activityId - b.activityId);
          this.total = res.totalElements ?? content.length;
        },
        error: () => this.msg.error('Không thể tải danh sách hoạt động!'),
      });
  }

  // 🟣 Gọi khi bấm nút tìm kiếm
  onSearch(): void {
    this.isLoading = true;

    const params = {
      title: this.searchTitle || '',
      status: this.searchStatus || '',
      startDate: this.startDate || '',
      endDate: this.endDate || '',
      page: this.pageIndex - 1,
      size: this.pageSize,
    };

    this.activityService
      .search(params)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res: any) => {
          const content = res.content || [];
          this.listOfActivity = content.sort((a: any, b: any) => a.activityId - b.activityId);
          this.total = res.totalElements ?? content.length;
        },
        error: () => this.msg.error('Không thể tìm kiếm hoạt động!'),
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


  // 🟢 Mở modal thêm mới
  openAddModal(tplTitle: TemplateRef<{}>, tplContent: TemplateRef<{}>, tplFooter: TemplateRef<{}>): void {
    if (!this.isAdmin) {
      this.msg.warning('Chỉ Admin mới có quyền thêm hoạt động!');
      return;
    }

    this.currentModalRef = this.modal.create({
      nzTitle: tplTitle,
      nzContent: tplContent,
      nzFooter: tplFooter,
      nzMaskClosable: false,
      nzClosable: false,
      nzWidth: 700,
    });
  }

  // 🟢 Xác nhận thêm
  doAddActivity(modalRef: NzModalRef): void {
    if (this.addForm.invalid) return;

    const formValue = this.addForm.value;
    const userId = this.tokenService.getUser()?.id ?? null;

    const payload = {
      ...formValue,
      createdById: userId,
    };

    this.isLoading = true;
    this.activityService
      .create(payload)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.msg.success('Tạo hoạt động thành công!');
          modalRef.destroy();
          this.addForm.reset();
          this.loadActivities();
        },
        error: () => this.msg.error('Tạo hoạt động thất bại!'),
      });
  }

  openEditModal(titleTpl: TemplateRef<{}>, contentTpl: TemplateRef<{}>, footerTpl: TemplateRef<{}>, activity: any): void {
    this.editForm.patchValue(activity);
    this.selectedActivity = activity;
    this.currentModalRef = this.modal.create({
      nzTitle: titleTpl,
      nzContent: contentTpl,
      nzFooter: footerTpl,
    });
  }

  doEditActivity(modal: NzModalRef): void {
    if (this.editForm.invalid) {
      this.msg.warning('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    const id = this.selectedActivity.activityId;
    const updatedActivity = this.editForm.value;

    this.activityService.update(id, updatedActivity).subscribe({
      next: (res: any) => {
        this.msg.success('Cập nhật hoạt động thành công!');
        modal.destroy();

        const index = this.listOfActivity.findIndex((a) => a.activityId === id);
        if (index !== -1) {
          this.listOfActivity[index] = res;
          this.listOfActivity.sort((a, b) => a.activityId - b.activityId);
          this.listOfActivity = [...this.listOfActivity];
        }
      },
      error: (err) => {
        console.error(err);
        this.msg.error('Cập nhật hoạt động thất bại!');
      },
    });
  }

  deleteActivity(activity: ActivityResponse): void {
    if (!this.isAdmin) {
      this.msg.warning('Chỉ Admin mới có quyền xóa!');
      return;
    }
    if (!confirm(`Bạn có chắc muốn xóa hoạt động "${activity.title}" không?`)) return;

    this.isLoading = true;
    this.activityService
      .delete(activity.activityId!)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.msg.success('Xóa thành công!');
          this.loadActivities();
        },
        error: () => this.msg.error('Xóa thất bại!'),
      });
  }

  registerActivity(activity: any): void {
    console.log('Đăng ký tham gia:', activity);
  }

  cancelModal(): void {
    this.currentModalRef?.destroy();
  }
}
