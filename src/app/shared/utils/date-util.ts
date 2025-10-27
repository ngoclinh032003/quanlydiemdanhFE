import {differenceInCalendarDays, format, isAfter, isBefore} from "date-fns";
import parse from "date-fns/parse";

export class DateUtil {

  static getPreviousMonths(date: Date, month: number): Date {
    let result = new Date(date);
    result.setMonth(date.getMonth() - 3);
    return result;
  }

  static differenceInCalendarDays(date: Date, dateToCompare: Date): number {
    return differenceInCalendarDays(date, dateToCompare);
  }

  static isBefore(date: Date, dateToCompare: Date): boolean {
    return isBefore(date, dateToCompare);
  }

  static isAfter(date: Date, dateToCompare: Date): boolean {
    return isAfter(date, dateToCompare);
  }

  static formatDate_yyyyMMdd(d: Date): string {
    return format(d, "yyyyMMdd")
  }

  static formatDate_ddMMyyyy_withDash(d: Date): string {
    return format(d, "dd-MM-yyyy");
  }

  static formatDate_ddMMyyyy_HHmmss_withDash(d: Date): string {
    return format(d, "dd/MM/yyyy HH:mm:ss");
  }

  static parseDate_ddMMyyyy_HHmmss_withDash(d: string): Date {
    return parse(d, "dd/MM/yyyy HH:mm:ss" , new Date());
  }

  static formatDate_ddMMyyyy_HHmmss_SSS_withDash(d: Date): string {
    return format(d, "dd/MM/yyyy HH:mm:ss SSS");
  }

  static formatDate_ddMMyyyy_withForwardSlash(d: Date): string {
    return format(d, "dd/MM/yyyy");
  }

  static formatDate_yyyyMMdd_withDash(d: Date): string {
    return format(d, "yyyy-MM-dd");
  }

  static formatDate_yyyyMMdd_withForwardSlash(d: Date): string {
    return format(d, "yyyy/MM/dd");
  }

  static formatDate_yyyyMMdd_HHmm_withDash(d: Date): string {
    return format(d, "yyyy-MM-dd HH:mm");
  }

  static formatDate_yyyyMMdd_HHmmss_withDash(d: Date): string {
    return format(d, "yyyy-MM-dd HH:mm:ss");
  }

  static formatDate_yyyyMMdd_HHmmss_SSS_withDash(d: Date): string {
    return format(d, "yyyy-MM-dd HH:mm:ss.SSS");
  }


  static getPreviousDate(currentDate: Date): Date {
    let yesterday = new Date();
    yesterday.setDate(currentDate.getDate() - 1);
    return yesterday;
  }

  static formatDate(d: Date): string {
    var month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;

    return [year, month, day].join('');
  }

  static getDaysBetweenDates(dateOne : Date, dateTwo : Date) {
    let differenceInMs = dateTwo.getTime() - dateOne.getTime()

    if (differenceInMs < 0) {
      differenceInMs = dateOne.getTime() - dateTwo.getTime()
    }

    return this.convertMsToDays(differenceInMs);
  }


  static convertMsToDays(ms : number) {
    const msInOneSecond = 1000;
    const secondsInOneMinute = 60;
    const minutesInOneHour = 60;
    const hoursInOneDay = 24;

    const minutesInOneDay = hoursInOneDay * minutesInOneHour;
    const secondsInOneDay = secondsInOneMinute * minutesInOneDay;
    const msInOneDay = msInOneSecond * secondsInOneDay;

    return Math.ceil(ms / msInOneDay);
  }

}
