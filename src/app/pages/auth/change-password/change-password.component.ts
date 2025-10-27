import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators, } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { finalize } from "rxjs";
import { LoginService } from '../../../services/login.service';
import { UserService } from '../../../services/user.service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {
  validateForm: FormGroup;
  isSpinning = false;


  constructor(
    private fb: FormBuilder,
    public router: Router,
    private activatedRoute: ActivatedRoute,
    private nzMessage: NzMessageService,
    private loginService: LoginService,
    private userService: UserService,
  ) {
    this.validateForm = this.fb.group({
      username: ['', Validators.required],
      oldPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', this.confirmPasswordValidator()],
    });
  }

  ngOnInit(): void {

    this.activatedRoute.queryParams.subscribe((params) => {
      this.validateForm.patchValue({
        username: params['username']
      })
    });
  }

  confirmPasswordValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      if (
        control.value == undefined ||
        control.value == ''
      )
        return { required: true };

      if (this.validateForm.value.newPassword != control.value)
        return { notMatch: true };

      return null;
    };
  }

  confirmPasswordErrorTip(): string {
    if (this.validateForm.get('confirmPassword')?.hasError('notMatch'))
      return 'Confirm password do not match';
    return '';
  }

  submitForm() {
    this.changePassword();
  }

  changePassword(): void {
    const dataPass = {
      username: this.validateForm.value.username,
      currentPassword: this.validateForm.value.oldPassword,
      newPassword: this.validateForm.value.newPassword,
    };
    if (confirm('Do you want to confirm your new password ?')) {

      this.isSpinning = true;
      this.userService.userChangePassword(dataPass)
        .pipe(finalize(() => {
          this.isSpinning = false
        }))
        .subscribe(
          (data) => {
            this.nzMessage.success("Đổi password thành công , mời bạn đăng nhập lại !")
            this.loginService.logout();
          }
        );
    }
  }



  cancel(): void {
    this.loginService.logout();
  }
}
