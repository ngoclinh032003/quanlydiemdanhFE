import { Component, OnInit, TemplateRef } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { FormBuilder, FormControl, FormGroup, Validators, } from '@angular/forms';
import { NzTableFilterFn } from 'ng-zorro-antd/table';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { UserResponse } from "../../../dto/response/UserResponse";
import { finalize } from "rxjs";
import { IRole } from '../../../interface/i-role';
import { UserService } from '../../../services/user.service';
import { TokenStorageService } from '../../../services/token-storage-service';
import { RoleService } from '../../../services/role.service';
import { StringUtil } from '../../../shared/utils';

// NgZorro modules
import { SharedZorroModules } from '../../../shared/SharedUiModule';


@Component({
  selector: 'app-user-man',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './user-man.component.html',
  styleUrls: ['./user-man.component.scss'],
})
export class UserManComponent implements OnInit {
  listOfUserData: UserResponse[] = [];
  listOfRoleOption: IRole[] = [];
  listOfFilter: Array<{ text: string; value: string }> = [];
  temp: Array<{ text: string; value: string }> = [];

  searchForm: FormGroup;
  addForm: FormGroup;
  formChangePassword: FormGroup;

  dataModal!: UserResponse;
  newPassword: string = '';
  newRole: string = '';
  searchRole: string = '';

  isVisibleReset = false;
  isVisibleModalPassword = false;
  isLoading = false;

  password = '';
  userDelete!: UserResponse;
  today: Date = new Date(Date.now() + 86400000);
  disableProcess = true;

  filterFn: NzTableFilterFn<UserResponse> = (roleName: string, item: UserResponse) =>
    item.roleName.includes(roleName);

  sortFn = (a: UserResponse, b: UserResponse) => a.username.localeCompare(b.username);
  sortDirections = ['ascend', 'descend', null];

  constructor(
    private userService: UserService,
    private nzMessage: NzMessageService,
    private fb: FormBuilder,
    private modal: NzModalService,
    private tokenService: TokenStorageService,
    private roleService: RoleService
  ) {
    this.searchForm = this.fb.group({
      roleName: [''],
      username: ['']
    });

    this.addForm = this.fb.group({
      roleName: ['', [Validators.required]],
      userName: ['', [Validators.required]],
      addPassword: ['', [Validators.required]],
      addConfirmPassword: ['', this.confirmValidatorAdd],
      studentCode: ['']
    });

    this.formChangePassword = this.fb.group({
      password: ['', [Validators.required]],
      confirmPassword: ['', this.confirmValidator],
      oldPassword: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.getListRole();
      this.addForm.get('roleName')?.valueChanges.subscribe(role => {
    if (role === 'ADMIN') {
      // Nếu là ADMIN → gán mặc định studentCode
      this.addForm.patchValue({ studentCode: '000000' });
      // và disable luôn input studentCode để admin không sửa nhầm
      this.addForm.get('studentCode')?.disable();
    } else {
      // Nếu là role khác → enable lại để nhập bình thường
      this.addForm.get('studentCode')?.enable();
      this.addForm.patchValue({ studentCode: '' });
    }
  });
  }

  loadDataFromServer(): void {
    this.getListAccount();
    this.getListRole();
  }

  getListAccount(): void {
    const { username, roleName } = this.searchForm.value;

    const request = {
      username: username?.trim() || null,
      roleName: roleName?.trim() ? roleName : null  // "" → null
    };
    this.isLoading = true;

    this.userService
      .getListAccount(request)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (data) => (this.listOfUserData = data),
        error: () =>
          this.nzMessage.error('Không tìm thấy dữ liệu, liên hệ Quản trị viên kiểm tra network')
      });
  }

  getListRole(): void {
    this.isLoading = true;
    this.roleService
      .getListRole()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (data) => {
          this.listOfRoleOption = data;
          this.listOfFilter = data.map((ele: any) => ({ text: ele.roleName, value: ele.roleName }));
        },
        error: () =>
          this.nzMessage.error('Không tìm thấy dữ liệu , liên hệ Quản trị viên kiểm tra network')
      });
  }

  doSearch(): void {
    this.loadDataFromServer();
  }

  resetPassword(element: UserResponse): void {
    if (!confirm('Bạn có muốn dùng tính năng này ?')) return;

    this.isVisibleReset = false;
    this.isLoading = true;

    this.userService
      .resetPassword(element.username)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (result: any) => {
          this.newPassword = result.data;
          this.isVisibleReset = true;
        },
        error: () => this.nzMessage.error('Lỗi khi reset mật khẩu!')
      });
  }

  doAddUser(tplTitle: TemplateRef<{}>, tplContent: TemplateRef<{}>, tplFooter: TemplateRef<{}>): void {
    this.modal.create({
      nzTitle: tplTitle,
      nzContent: tplContent,
      nzFooter: tplFooter,
      nzMaskClosable: false,
      nzClosable: false,
      nzWidth: 600
    });
  }

  doConfirmAddUser(ref: NzModalRef): void {
    const { userName, addPassword, roleName, cif } = this.addForm.value;

    this.isLoading = true;

    this.userService
      .create({ username: userName, password: addPassword, roleName, cif })
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          ref.destroy();
          this.nzMessage.success(`Tạo user ${userName} thành công!`);
          this.loadDataFromServer();
          this.addForm.reset();
        },
        error: (err) => console.error(err)
      });
  }

  confirmValidator = (control: FormControl): { [s: string]: boolean } => {
    const value = control.value;
    if (!value) return { error: true, required: true };
    if (value !== this.formChangePassword?.value?.password)
      return { confirm: true, error: true };
    return {};
  };

  confirmValidatorAdd = (control: FormControl): { [s: string]: boolean } => {
    const value = control.value;
    if (!value) return { error: true, required: true };
    if (value !== this.addForm?.value?.addPassword) return { confirm: true, error: true };
    return {};
  };

  getAccountStatus(data: UserResponse): string {
    switch (data.status) {
      case 'O': return 'Active';
      case 'C': return 'Deactive';
      case 'L': return 'Lock';
      default: return 'Unknown';
    }
  }

  onChangeStatus(username: string, action: string): void {
    if (!confirm('Bạn có muốn dùng tính năng này ?')) return;

    this.isLoading = true;

    this.userService
      .changeStatus(username, action)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => this.loadDataFromServer(),
        error: (err) => console.error(err)
      });
  }

  doCancel(modelRef: NzModalRef): void {
    modelRef.destroy();
  }

  getLength(arr: any[]): number {
    return arr.length;
  }

  handleOk(): void {
    this.isVisibleReset = false;
  }

  onRemoveUser(data: UserResponse): void {
    this.password = '';
    this.userDelete = data;
    this.isVisibleModalPassword = true;
  }

  handleDeleteUserCancel(): void {
    this.isVisibleModalPassword = false;
  }

  handleDeleteUserOk(data: UserResponse): void {
    if (!confirm(`Bạn muốn xóa user này ${data.username} ?`)) return;

    if (StringUtil.isBlank(this.password)) {
      this.nzMessage.info('Bạn chưa nhập password');
      return;
    }

    const request = { username: data.username, passwordAdmin: this.password };

    this.isLoading = true;

    this.userService
      .deleteUser(request)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.nzMessage.success(`Xóa User ${data.username} thành công`);
          this.listOfUserData = this.listOfUserData.filter(
            (item) => item.username !== data.username
          );
          this.isVisibleModalPassword = false;
        },
        error: () => {
          this.nzMessage.error(`Xóa User ${data.username} thất bại`);
          this.isVisibleModalPassword = false;
        }
      });
  }

  editRole(data: UserResponse, tplTitleEditRole: TemplateRef<{}>, tplContentEditRole: TemplateRef<{}>): void {
    this.newRole = data.roleName;

    this.modal.create({
      nzTitle: tplTitleEditRole,
      nzContent: tplContentEditRole,
      nzMaskClosable: false,
      nzClosable: false,
      nzWidth: 600,
      nzOnOk: () => {
        this.isLoading = true;
        this.userService
          .editRoleUser({ username: data.username, roleName: this.newRole })
          .pipe(finalize(() => (this.isLoading = false)))
          .subscribe({
            next: () => {
              this.nzMessage.success(`Sửa Role User ${data.username} thành công`);
              const user = this.listOfUserData.find((u) => u.username === data.username);
              if (user) user.roleName = this.newRole;
            },
            error: () => this.nzMessage.error(`Sửa Role User ${data.username} thất bại`)
          });
      }
    });
  }

  resetLimitPassword(data: UserResponse): void {
    if (!confirm('Bạn có muốn dùng tính năng này ?')) return;

    this.isLoading = true;

    this.userService
      .changeStatus(data.username, 'reset-limit')
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.nzMessage.success(`${data.username} reset số lần sai mật khẩu thành công!`);
          const user = this.listOfUserData.find((u) => u.username === data.username);
          if (user) user.timeLimit = 0;
        }
      });
  }
}
