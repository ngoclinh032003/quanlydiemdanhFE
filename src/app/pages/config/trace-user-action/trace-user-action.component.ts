import { Component, OnInit, ViewChild } from '@angular/core';

import { NzMessageService } from 'ng-zorro-antd/message';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzDatePickerComponent } from 'ng-zorro-antd/date-picker';
import { IUserLog } from '../../../interface/i-user-log';
import { SearchParam } from '../../../models/search-param';
import { ConfigService } from '../../../services/config-service';
import { DateUtil } from '../../../shared/utils';
import { CommonService } from '../../../services/common.service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';

@Component({
  selector: 'app-trace-user-action',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './trace-user-action.component.html',
  styleUrls: ['./trace-user-action.component.scss'],
})
export class TraceUserActionComponent implements OnInit {
  listOfTransaction: IUserLog[] = [];
  listOfTransactionOrg: IUserLog[] = [];
  searchParam: SearchParam = new SearchParam();
  total: number = 0;
  pageSize: number = 10;
  pageIndex: number = 1;
  loading = false;
  isLoading = false;
  today: Date = new Date();

  @ViewChild('endDatePicker') endDatePicker!: NzDatePickerComponent;

  disabledStartDate = (startValue: Date): boolean => {
    if (!startValue || !this.searchForm.value.toDate) {
      return false;
    }
    return startValue.getTime() > this.searchForm.value.toDate.getTime();
  };

  disabledEndDate = (endValue: Date): boolean => {
    if (!endValue || !this.searchForm.value.fromDate) {
      return false;
    }
    return (
      endValue.getTime() <= this.searchForm.value.fromDate.getTime() ||
      endValue.getTime() > this.today.getTime()
    );
  };
  searchForm: FormGroup;
  constructor(
    private configService: ConfigService,
    private nzMessage: NzMessageService,
    private fb: FormBuilder
  ) {
    this.searchForm = this.fb.group({
      fromDate: [this.today, [Validators.required]],
      toDate: [this.today, [Validators.required]],
      username: [''],
    });
  }

  ngOnInit(): void {
    this.searchParam.page = 0;
    this.searchParam.size = 1000;
  }

  doSearch(): void {
    this.searchParam.searchField01 = this.searchForm.value.username;
    this.searchParam.transDtFrom =
      DateUtil.formatDate_yyyyMMdd_withDash(this.searchForm.value.fromDate) +
      ' 00:00:00';
    this.searchParam.transDtTo =
      DateUtil.formatDate_yyyyMMdd_withDash(this.searchForm.value.toDate) +
      ' 22:59:59';

    this.loading = true;
    this.configService.getUserLog(this.searchParam).subscribe(
      (data) => {
        console.log(JSON.stringify(data));
        this.total = data.content.length;
        this.listOfTransactionOrg = data.content;
        this.loading = false;
        this.listOfTransaction = CommonService.getListData(
          data.content,
          this.pageIndex,
          this.pageSize
        );
        if (this.listOfTransaction.length === 0)
          this.nzMessage.info(
            'Không có dữ liệu. Vui lòng nhập lại thông tin tìm kiếm và chọn thời gian phù hợp .'
          );
      },
      (error) => {
        console.log(error);
        this.loading = false;
        if (error.status != 404) {
          this.nzMessage.error('Tác vụ bị từ chối');
        } else {
          this.nzMessage.error('Không tìm thấy dữ liệu.');
        }
      }
    );
  }

  getLength(arr: any) {
    return arr.length;
  }

  onChangeDateFrom(open: boolean): void {
    if (!open) {
      this.endDatePicker.open();
    }
    console.log('handleStartOpenChange', open);
  }

  onPageIndexChange(pageindex: number): void {
    this.pageIndex = pageindex;
    this.listOfTransaction = CommonService.getListData(
      this.listOfTransactionOrg,
      this.pageIndex,
      this.pageSize
    );

    if (this.listOfTransaction.length === 0)
      this.nzMessage.info(
        'Không có dữ liệu. Vui lòng nhập lại Trace no và chọn thời gian phù hợp .'
      );
  }
  onPageSizeChange(pageSize: number): void {
    this.pageSize = pageSize;
    this.listOfTransaction = CommonService.getListData(
      this.listOfTransactionOrg,
      this.pageIndex,
      this.pageSize
    );
  }
}
