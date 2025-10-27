import { Component } from '@angular/core';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { ReportService } from '../../../services/report.service';
import { SharedZorroModules } from '../../../shared/SharedUiModule';
import { ReportSummary } from '../../../interface/report-summary';

@Component({
  selector: 'app-activity-report',
  standalone: true,
  imports: [
    ...SharedZorroModules
  ],
  templateUrl: './activity-report.component.html',
  styleUrls: ['./activity-report.component.scss']
})
export class ActivityReportComponent {
  summary: ReportSummary | null = null;
  dateRange: [Date, Date] | null = null;
  limit = 10;

  constructor(private reportService: ReportService) { }

  fetchSummary() {
    const startDate = this.dateRange ? moment(this.dateRange[0]).format('YYYY-MM-DD') : undefined;
    const endDate = this.dateRange ? moment(this.dateRange[1]).format('YYYY-MM-DD') : undefined;

    this.reportService.getSummary(startDate, endDate, this.limit).subscribe(
      data => this.summary = data,
      err => console.error('Lỗi tải báo cáo', err)
    );
  }

  download(type: 'pdf' | 'excel') {
    const startDate = this.dateRange ? moment(this.dateRange[0]).format('YYYY-MM-DD') : undefined;
    const endDate = this.dateRange ? moment(this.dateRange[1]).format('YYYY-MM-DD') : undefined;

    this.reportService.downloadFile(type, startDate, endDate, this.limit).subscribe(blob => {
      saveAs(blob, `baocao_tonghop.${type === 'pdf' ? 'pdf' : 'xlsx'}`);
    }, err => console.error('Tải file thất bại', err));
  }
}
