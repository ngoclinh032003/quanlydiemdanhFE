import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { finalize } from 'rxjs';
import { LoginService } from '../../../services/login.service';
import { LoginResponse } from '../../../dto/response/LoginResponse';
import { TokenStorageService } from '../../../services/token-storage-service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  validateForm!: FormGroup;
  isSpinning = false;
  loginError = false;
  today: Date = new Date();

  constructor(
    private fb: FormBuilder,
    public router: Router,
    private loginService: LoginService,
    private tokenStorage: TokenStorageService,
    private message: NzMessageService
  ) { }

  ngOnInit(): void {
    this.validateForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  submitForm(): void {
    this.loginError = false;

    if (this.validateForm.invalid) {
      // Đánh dấu tất cả control là dirty để hiển thị lỗi
      Object.values(this.validateForm.controls).forEach(control => {
        control.markAsDirty();
        control.updateValueAndValidity();
      });
      return;
    }

    const { username, password } = this.validateForm.value;
    this.isSpinning = true;

    this.loginService.login(username, password)
      .pipe(finalize(() => this.isSpinning = false))
      .subscribe({
        next: (data: LoginResponse) => {
          this.tokenStorage.saveToken(data.accessToken);
          this.tokenStorage.saveUser(data);
          this.message.success('Đăng nhập thành công!');
          this.router.navigate(['dashboard/home']);
        },
        error: (error: any) => {
          if (error.status === 423) {
            // Trường hợp yêu cầu đổi mật khẩu
            this.router.navigate(['change-password'], { queryParams: { username } });
          } else if (error.status === 401) {
            this.loginError = true;
            this.message.error('Tài khoản hoặc mật khẩu không đúng.');
          } else {
            console.error('Login error', error);
            this.message.error('Đã xảy ra lỗi. Vui lòng thử lại sau.');
          }
        }
      });
  }

}
