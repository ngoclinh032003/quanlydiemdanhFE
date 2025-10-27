export class SearchParam {
  public searchField01?: string;
  public searchField02?: string;
  public searchField03?: string;
  public searchField04?: string;
  public searchField05?: string;
  public searchField06?: string;
  public searchField07?: string;
  public searchField08?: string;
  public searchField09?: string;
  public searchField10?: string;
  public searchField11?: string;
  public searchField12?: string;

  public username?: string;
  public transDtFrom?: string;
  public transDtTo?: string;
  public page?: number;
  public size?: number;

  public initSearchDate(): void {
    this.transDtFrom = new Date().toISOString();
    this.transDtTo = new Date().toISOString();
  }
}
