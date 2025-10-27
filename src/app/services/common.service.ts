import { Injectable } from '@angular/core';
import JSZip from 'jszip';
import { saveAs } from 'file-saver-es';
import differenceInSeconds from 'date-fns/differenceInSeconds';

import { Page } from '../models/page';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  static NORMAL_DATE_FORMAT = 'YYYY-MM-dd';

  static toDateString(date: Date, formatType: string): string {
    switch (formatType) {
      case this.NORMAL_DATE_FORMAT:
        return `${date.getFullYear()}-${this.pad(date.getMonth() + 1, 2)}-${this.pad(date.getDate(), 2)}T${date.toTimeString().slice(0, 5)}`;
      default:
        return '';
    }
  }

  static toShortDateString(dt: string): string {
    return dt.substring(0, 10);
  }

  static generate(n: number): string {
    let add = 1;
    let max = 12 - add;
    if (n > max) return this.generate(max) + this.generate(n - max);

    max = Math.pow(10, n + add);
    const min = max / 10;
    const number = Math.floor(Math.random() * (max - min + 1)) + min;
    return number.toString().substring(add);
  }

  static generateXrefNo(functionType: string): string {
    const prefix1 = '0200';
    const prefix2 = '970457';
    const prefix3 = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
    const prefix4 = this.generate(4);
    return `${prefix1}${functionType}${prefix2}${prefix3}${prefix4}`;
  }

  static toStringDate(date: Date): string {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  static toStringDateWithRegex(date: Date, regex: string): string {
    return `${date.getFullYear()}${regex}${this.pad(date.getMonth() + 1, 2)}${regex}${this.pad(date.getDate(), 2)}`;
  }

  static toStringDateTime(date: Date, timeType: string): string {
    const dateStr = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    return `${dateStr} ${timeType === '1' ? '00:00:00' : '23:59:59'}`;
  }

  static toStringDateWithTime(date: Date, timeValue: string): string {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${timeValue}`;
  }

  static getMiMEType(format: string): string {
    const map = new Map([
      ['zip', 'application/zip'],
      ['rar', 'application/x-rar-compressed'],
      ['7z', 'application/x-7z-compressedp'],
      ['jpg', 'image/jpeg'],
      ['png', 'image/png'],
      ['tiff', 'image/tiff'],
      ['pdf', 'application/pdf'],
      ['doc', 'application/msword'],
      ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
      ['xls', 'application/vnd.ms-excel'],
      ['xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
    ]);
    return map.get(format.toLowerCase()) || 'image/png';
  }

  static downloadBase64Zip(attchBinryObj: string, attchFormat: string, fileName: string = 'Archive.zip'): void {
    const binary = atob(attchBinryObj); // Giải mã base64
    const mimeType = this.getMiMEType(attchFormat); // Lấy loại MIME từ định dạng
    const byteArray = new Uint8Array([...binary].map(c => c.charCodeAt(0))); // Tạo Uint8Array
    const fileBlob = new Blob([byteArray], { type: mimeType }); // Tạo Blob từ dữ liệu

    const zip = new JSZip();
    const innerFileName = fileName.replace(/\.zip$/i, ''); // Tên file bên trong ZIP

    zip.file(innerFileName, fileBlob);

    zip.generateAsync({ type: 'blob' }).then((zipContent: File | Blob) => {
      saveAs(zipContent, fileName); // Dùng file-saver để tải xuống
    }).catch((err: any) => {
      console.error('Error generating zip:', err);
    });
  }


  static addCommas(x: string): string {
    if (!x) return x;
    const [intPart, decimalPart] = x.split('.');
    return [intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ','), decimalPart].filter(Boolean).join('.');
  }

  static getPage(data: Page<any>): Page<any> {
    data.numberOfElements = (data.pageable.pageNumber + 1) * data.pageable.pageSize;
    return data;
  }

  static pad(num: number, size: number): string {
    return num.toString().padStart(size, '0');
  }

  static getListData<T>(listData: T[], pageIndex: number, pageSize: number): T[] {
    return listData.slice((pageIndex - 1) * pageSize, pageIndex * pageSize);
  }

  parseAmount(strAmt: string, index: number): number | undefined {
    if (strAmt.length > 3) {
      return Number(strAmt.slice(0, strAmt.length - index));
    }
    alert('Tran amount không hợp lệ. Vui lòng kiểm tra lại hoặc liên hệ Admin để xử lý.');
    return;
  }

  static subStrDotAmount(amt: string): string {
    return amt.split('.')[0];
  }

  static isValidateSessionDate(fromDateTime: Date, toDateTime: Date): boolean {
    try {
      return differenceInSeconds(toDateTime, fromDateTime) === 86399;
    } catch (e) {
      console.error('Lỗi kiểm tra session date:', e);
      return false;
    }
  }

  static saveExcelFile(blob: Blob, fileName: string): void {
    const type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    saveAs(new Blob([blob], { type }), fileName);
  }

  static removeCommas(value: string): number {
    return parseFloat(value.replace(/,/g, ''));
  }
}
