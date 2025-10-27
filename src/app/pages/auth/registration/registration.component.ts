import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzTableFilterFn } from 'ng-zorro-antd/table';
import { finalize } from 'rxjs';
import { UserResponse } from '../../../dto/response/UserResponse';
import { IRole } from '../../../interface/i-role';
import { UserService } from '../../../services/user.service';
import { TokenStorageService } from '../../../services/token-storage-service';
import { RoleService } from '../../../services/role.service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {
  listOfUserData: UserResponse[] = [];
  listOfRoleOption: IRole[] = [];

  listOfFilter: Array<{ text: string; value: string }> = [];
  temp: Array<{ text: string; value: string }> = [];
  filterFn: NzTableFilterFn<UserResponse> = (roleName: string, item: UserResponse) =>
    item.roleName.indexOf(roleName) !== -1;
  sortFn = (a: UserResponse, b: UserResponse) => a.username.localeCompare(b.username);
  sortDirections = ['ascend', 'descend', null];
  isLoading = false;
  signUpForm: FormGroup;

  dataModal!: UserResponse;
  today: Date = new Date(new Date().getTime() + 1000 * 60 * 60 * 24);
  newPassword: string = '';
  isVisibleReset = false;

  disableProcess = true;

  constructor(
    private router: Router,
    private userService: UserService,
    private nzMessage: NzMessageService,
    private fb: FormBuilder,
    private tokenService: TokenStorageService,
    private roleService: RoleService
  ) {
    this.signUpForm = this.fb.group({
      // roleName: ['', [Validators.required]],
      email: ['', Validators.required],
      studentCode: ['', Validators.required],
      userName: ['', [Validators.required]],
      password: ['', [Validators.required]],
      checkPassword: ['', this.confirmValidatorCheckpass],
    });
  }

  ngOnInit(): void {
    // this.getListRole();
  }

  loadDataFromServer(): void {
    this.getListRole();
  }

  getListRole(): void {
    this.isLoading = true;

    this.roleService.getListRole()
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (data) => {
          this.listOfRoleOption = data;
          this.temp = data.map((ele: any) => ({
            text: ele.roleName,
            value: ele.roleName
          }));
          this.listOfFilter = this.temp;
        },
        error: (error) => {
          console.error(error);
          this.nzMessage.error('Không tìm thấy dữ liệu, liên hệ Quản trị viên kiểm tra network');
        }
      });
  }


  submitForm(): void {
    const formValue = this.signUpForm.value;
    const data = {
      username: formValue.userName,
      studentCode: formValue.studentCode,
      email: formValue.email,
      password: formValue.password,
      roleName: 'USER' // Mặc định là USER khi đăng ký
    };

    this.isLoading = true;

    this.userService.registration(data)
      .pipe(finalize(() => {
        this.isLoading = false;
      }))
      .subscribe({
        next: () => {
          this.nzMessage.success(
            `Đăng ký user ${data.username} thành công! Vui lòng đăng nhập lại để truy cập vào hệ thống.`
          );
          this.router.navigateByUrl('/');
          // this.signUpForm.reset(); // Nếu cần reset form sau khi navigate
        },
        error: (err) => {
          console.error(err);
          if (err.status === 409) {
            this.nzMessage.error(err.error || 'Username đã tồn tại. Vui lòng chọn username khác.');
          } else {
            this.nzMessage.error('Đăng ký thất bại. Vui lòng thử lại hoặc liên hệ quản trị viên.');
          }
        }
      });
  }


  confirmValidatorCheckpass = (control: FormControl): { [s: string]: boolean } => {
    if (!control.value) return { error: true, required: true };
    if (control.value !== this.signUpForm.value.password)
      return { confirm: true, error: true };
    return {};
  };


  doCancel(modelRef: NzModalRef) {
    modelRef.destroy();
  }

  getLength(arr: any) {
    return arr.length;
  }

  handleOk() {
    this.isVisibleReset = false;
  }

  password = '';
  isVisibleModalPassword = false;
  userDelete!: UserResponse;

  onRemoveUser(data: UserResponse) {
    this.password = '';
    this.isVisibleModalPassword = true;
    this.userDelete = data;
  }

}
