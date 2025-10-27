// @ts-ignore

export class StringUtil {

  static removeDash(str: string): string {
    return str.replace('-', '');
  }

  static nullToEmpty(input?: string): string {
    return (input == undefined || false) ? '' : input;
  }

  static isBlank(str?: string): boolean {
    return (str == undefined || false || str.length === 0 || str.trim().length === 0)
  }

  static isNotBlank(str?: string): boolean {
    return !this.isBlank(str);
  }

  // static prettifyXml(xml: string | undefined) {
  //   if (xml == undefined)
  //     return "";
  //   return xmlformat(xml);
  // }

  static prettifyJson(json: string | undefined) {
    if (json == undefined)
      return "";
    return JSON.stringify(json, null, 2);
  }


  static randomString(length: number) {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }

}
