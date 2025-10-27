export class SearchParam {
  public searchField01!: any;
  public searchField02!: any;
  public searchField03?: any;
  public searchField04?: any;
  public searchField05?: any;
  public searchField06?: any;
  public searchField07?: any;
  public searchField08?: any;
  public searchField09?: any;
  public searchField10?: any;
  public searchField11?: any;
  public searchField12?: any;

  public userName?: string;
  public roleName?: string;
  public transDtFrom?: string;
  public transDtTo?: string;
  public page!: number;
  public size!: number;

  public initSearchDate(transDtFrom?: string, transDtTo?: string): void {
    this.transDtFrom = transDtFrom;
    this.transDtTo = transDtTo;
  }
}
