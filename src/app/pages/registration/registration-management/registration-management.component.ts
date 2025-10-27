import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { SharedZorroModules } from '../../../shared/SharedUiModule';
import { RegistrationService } from '../../../services/registration.service';
import { TokenStorageService } from '../../../services/token-storage-service';
import { RegistrationResponse } from '../../../dto/response/registration-response';

@Component({
  selector: 'app-registration-management',
  standalone: true,
  imports: [...SharedZorroModules],
  templateUrl: './registration-management.component.html',
  styleUrls: ['./registration-management.component.scss'],
})
export class RegistrationManagementComponent implements OnInit {
  registrations: RegistrationResponse[] = [];
  isLoading = false;
  pageIndex = 1;
  pageSize = 10;
  total = 0;
  isAdmin = false;

  constructor(
    private registrationService: RegistrationService,
    private tokenService: TokenStorageService,
    private msg: NzMessageService,
    private modal: NzModalService
  ) {}

  ngOnInit(): void {
    const user = this.tokenService.getUser();
    this.isAdmin = user?.roleName === 'ADMIN';
    this.loadRegistrations();
  }

  // ✅ Load danh sách đăng ký
  loadRegistrations(): void {
    this.isLoading = true;
    this.registrationService
      .getAllPaginated(this.pageIndex - 1, this.pageSize)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res: any) => {
          this.registrations = res.content || [];
          this.total = res.totalElements ?? this.registrations.length;
        },
        error: () => this.msg.error('Không thể tải danh sách đăng ký!'),
      });
  }

  // ✅ Phân trang
  onPageChange(page: number): void {
    this.pageIndex = page;
    this.loadRegistrations();
  }

  // ✅ Xác nhận hành động (Duyệt / Từ chối / Xoá)
  confirmAction(action: 'APPROVED' | 'REJECTED' | 'DELETE', item: any): void {
    const actionText =
      action === 'APPROVED'
        ? 'duyệt'
        : action === 'REJECTED'
        ? 'từ chối'
        : 'xoá';

    this.modal.confirm({
      nzTitle: `Xác nhận ${actionText}?`,
      nzContent: `Bạn có chắc chắn muốn ${actionText.toUpperCase()} đăng ký này không?`,
      nzOkText: 'Xác nhận',
      nzCancelText: 'Huỷ',
      nzOnOk: () => {
        if (action === 'DELETE') {
          this.deleteRegistration(item);
        } else {
          this.updateRegistrationStatus(item, action);
        }
      },
    });
  }

  // ✅ Cập nhật trạng thái trực tiếp
  updateRegistrationStatus(item: any, status: 'APPROVED' | 'REJECTED'): void {
    this.isLoading = true;
    this.registrationService
      .updateStatus(item.registrationId, { status })
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res) => {
          this.msg.success(
            status === 'APPROVED'
              ? 'Đã duyệt đăng ký thành công!'
              : 'Đã từ chối đăng ký!'
          );
          const index = this.registrations.findIndex(
            (r) => r.registrationId === item.registrationId
          );
          if (index !== -1) this.registrations[index].status = status;
        },
        error: () => this.msg.error('Cập nhật trạng thái thất bại!'),
      });
  }

  // ✅ Xoá đăng ký
  deleteRegistration(item: any): void {
    this.isLoading = true;
    this.registrationService
      .delete(item.registrationId)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.msg.success('Xoá đăng ký thành công!');
          this.registrations = this.registrations.filter(
            (r) => r.registrationId !== item.registrationId
          );
          this.total--;
        },
        error: () => this.msg.error('Xoá đăng ký thất bại!'),
      });
  }
}
