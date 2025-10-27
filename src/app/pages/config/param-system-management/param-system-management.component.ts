import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { UpdateConfigRequest } from "../../../dto/request/update-config-request";
import { AppConfigResponse } from '../../../dto/response/AppConfigResponse';
import { ConfigService } from '../../../services/config-service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';

@Component({
  selector: 'app-param-system-management',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './param-system-management.component.html',
  styleUrls: ['./param-system-management.component.scss'],
})
export class ParamSystemManagementComponent implements OnInit {
  loading = false;
  editForm: FormGroup;
  titleParam = '';
  paramId!: string;
  dataType!: string;
  isDisableEdit = false;
  listOfData: AppConfigResponse[] = [];

  constructor(
    private nzMessage: NzMessageService,
    private configService: ConfigService,
    private fb: FormBuilder,
    private modal: NzModalService
  ) {
    this.editForm = this.fb.group({
      value: ['', Validators.required],
      description: ['', Validators.required],
      isEdit: ['0']
    });
  }

  ngOnInit(): void {
    this.getAllParam();
  }

  getAllParam(): void {
    this.loading = true;
    this.configService.findListParam().subscribe({
      next: (data) => {
        this.listOfData = data;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.nzMessage.error('Chưa tồn tại tham số mật khẩu.');
        console.error('Lỗi xảy ra khi lấy danh sách tham số hệ thống:', error);
      }
    });
  }

  onEditParam(
    data: AppConfigResponse,
    tplTitle: TemplateRef<{}>,
    tplContent: TemplateRef<{}>,
    tplFooter: TemplateRef<{}>
  ) {
    this.titleParam = `Chỉnh sửa tham số ${data.configCode}`;
    this.paramId = data.configCode;
    this.dataType = data.dataType;
    this.isDisableEdit = data.isEdit !== '0';

    this.editForm.setValue({
      value: data.value,
      description: data.description,
      isEdit: data.isEdit
    });

    this.modal.create({
      nzTitle: tplTitle,
      nzContent: tplContent,
      nzFooter: tplFooter,
      nzMaskClosable: false,
      nzClosable: false,
      nzWidth: 600
    });
  }

  doConfirmEditParam(ref: NzModalRef, paramId: string, dataType: string) {
    const formValue = this.editForm.value;

    if (dataType === '2' && isNaN(+formValue.value)) {
      this.nzMessage.warning('Tham số này yêu cầu giá trị là số. Vui lòng nhập lại!');
      return;
    }

    if (!confirm('Bạn muốn sửa tham số này?')) return;

    const data: UpdateConfigRequest = {
      configCode: paramId,
      value: formValue.value,
      description: formValue.description,
      isEdit: formValue.isEdit
    };

    this.configService.updateParamSystem(data).subscribe({
      next: () => {
        ref.destroy();
        this.nzMessage.success('Sửa giá trị tham số thành công!');
        this.getAllParam();
      },
      error: (error) => {
        console.error(error);
        this.nzMessage.error(
          `Lỗi khi sửa tham số. Chi tiết: ${error.message}`
        );
      }
    });

    this.editForm.reset();
  }

  doCancel(ref: NzModalRef) {
    ref.destroy();
  }
}


function isNumber(value: any): boolean {
  return value != null && value !== '' && !isNaN(Number(value.toString()));
}
