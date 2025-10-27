export class ArrayUtil {

  static getLength(arr?: any[]): number {
    return (arr == undefined || arr == null) ? 0 : arr.length;
  }

}
