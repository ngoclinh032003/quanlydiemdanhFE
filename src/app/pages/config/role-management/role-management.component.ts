import { Component, OnInit, TemplateRef } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';

import { IRole } from '../../../interface/i-role';

import { NzTableFilterFn } from 'ng-zorro-antd/table';
import { WebMenuResponse } from "../../../dto/response/WebMenuResponse";
import { SearchParam } from '../../../models/search-param';
import { Roles } from '../../../models/roles';
import { RoleService } from '../../../services/role.service';
import { MenuService } from '../../../shared/service/menu.service';
import { TokenStorageService } from '../../../services/token-storage-service';
import { IRoleMenuDetail } from '../../../interface/i-role-menu-detail';
import { DateUtil } from '../../../shared/utils';
import { SharedZorroModules } from '../../../shared/SharedUiModule';

@Component({
  selector: 'app-role-management',
  standalone: true,
  imports: [
    ...SharedZorroModules],
  templateUrl: './role-management.component.html',
  styleUrls: ['./role-management.component.scss'],
})
export class RoleManagementComponent implements OnInit {
  listOfData: IRole[] = [];
  searchParam: SearchParam = new SearchParam();
  listOfFilter: Array<{ text: string; value: string }> = [];
  filterFn: NzTableFilterFn<IRole> = (roleName: string, item: IRole) =>
    item.roleName.indexOf(roleName) !== -1;

  addForm: FormGroup;
  roles = Roles;
  loading = true;
  isLoading = false;

  today: Date = new Date(new Date().getTime() + 1000 * 60 * 60 * 24);
  total = 0;
  hideTableRoleResult: boolean;
  searchRole: string;
  roleMenuPageSize = 10;
  sortFn = (a: IRole, b: IRole) => a.roleName.localeCompare(b.roleName);
  sortDirections = ['ascend', 'descend', null];

  listOfOption: Array<{ value: string; label: string }> = [];
  listOfSelectedValue = [];
  titleRole = '';
  roleName = '';
  listMenu = '';

  constructor(
    private roleService: RoleService,
    private menuService: MenuService,
    private nzMessage: NzMessageService,
    private fb: FormBuilder,
    private modal: NzModalService,
    private tokenService: TokenStorageService
  ) {
    this.addForm = this.fb.group({
      roleName: ['', [Validators.required]],
      listMenuRole: ['', [Validators.required]],
    });

    this.hideTableRoleResult = false;
    this.searchRole = '';
  }

  ngOnInit(): void {
    this.getAllMenuList();
    this.initSearchParam();
    this.loadDataFromServer();
  }

  getAllMenuList(): void {
    this.menuService.getAllMenu().subscribe(
      (data) => {

        this.listOfOption = data.filter(m => m.parentId != null).map(m => ({
          value: m.id.toString(),
          label: m.title
        }));
      },
      error => {
        console.log(error);
        this.nzMessage.error("Lỗi không lấy được menu !");

      }
    )
  }


  nulltoEmptyArray(data?: IRoleMenuDetail[]): IRoleMenuDetail[] {
    return (data == undefined || data == null) ? [] : data;
  }



  doAddRole(tplTitle: TemplateRef<{}>, tplContent: TemplateRef<{}>, tplFooter: TemplateRef<{}>) {
    this.addForm.controls['roleName'].enable()
    this.titleRole = 'Add Role';
    this.listOfSelectedValue = [];
    this.roleName = '';
    // this.listMenu = '';
    this.modal.create({
      nzTitle: tplTitle,
      nzContent: tplContent,
      nzFooter: tplFooter,
      nzMaskClosable: false,
      nzClosable: false,
      nzWidth: 800,
      nzOnOk: () => console.log('Click ok'),
    });

    this.hideTableRoleResult = false;
    this.addForm.reset();
  }

  onEditRole(data: IRole, tplTitle: TemplateRef<{}>, tplContent: TemplateRef<{}>, tplFooter: TemplateRef<{}>) {
    console.log(data);
    this.listOfSelectedValue = [];
    this.titleRole = 'Edit Role ' + data.roleName;
    this.roleName = data.roleName;
    this.addForm.controls['roleName'].disable()
    this.roleService.getMenuByRole(data.roleName).subscribe(
      value => {
        this.listOfSelectedValue = value.split(',');
        console.log(JSON.stringify(this.listOfSelectedValue));
      }, error => {
        console.log(error);
        this.nzMessage.error("Khong lay dc role ! , ket thuc !");
        return;
      }
    )
    this.modal.create({
      nzTitle: tplTitle,
      nzContent: tplContent,
      nzFooter: tplFooter,
      nzMaskClosable: false,
      nzClosable: false,
      nzWidth: 800,
      nzOnOk: () => console.log('Click ok'),
    });

    this.hideTableRoleResult = false;
    this.addForm.reset();
  }

  doConfirmAddRole(ref: NzModalRef) {
    // this.listOfMenuAdd = this.addForm.value.listMenuRole.join(",");
    if (this.listOfSelectedValue.length < 1) {
      this.nzMessage.warning("Bạn chưa chọn Role !");
      return;
    }

    if (!confirm("Bạn muốn thêm role này ?")) {
      return;
    }

    const data = {
      roleName: this.addForm.value.roleName.toUpperCase(),
      createdBy: this.tokenService.getUser().username,
      roleMenuIds: this.listOfSelectedValue.join(',')
    };

    console.log(JSON.stringify(data));
    this.roleService.create(data).subscribe(
      (resp) => {
        console.log(JSON.stringify(resp));
        ref.destroy();
        this.nzMessage.success('Tạo Role ' + data.roleName + ' thành công !!!');
        this.loadDataFromServer();
      },
      (error) => {
        console.log(error);
        this.nzMessage.error(
          'Xảy ra lỗi khi tạo mới role ' +
          data.roleName +
          '. Vui lòng kiểm tra lại !!! . Chi tiết : ' +
          error.message
        );
      }
    );
  }

  doConfirmEditRole(ref: NzModalRef) {
    if (this.listOfSelectedValue.length < 1) {
      this.nzMessage.warning("Bạn chưa chọn Role !");
      return;
    }

    if (!confirm("Bạn muốn sửa role này ?")) {
      return;
    }

    const data = {
      roleName: this.roleName.toUpperCase(),
      createdBy: this.tokenService.getUser().username,
      roleMenuIds: this.listOfSelectedValue.join(',')
    };
    console.log(JSON.stringify(data));
    this.roleService.editRole(data).subscribe(
      (resp) => {
        console.log(JSON.stringify(resp));
        ref.destroy();
        this.nzMessage.success('Sửa Role ' + data.roleName + ' thành công !!!');
        this.loadDataFromServer();
      },
      (error) => {
        console.log(error);
        this.nzMessage.error(
          'Xảy ra lỗi khi sửa role ' +
          data.roleName +
          '. Vui lòng kiểm tra lại !!! . Chi tiết : ' +
          error.message
        );
      }
    );

  }

  doCancel(modelRef: NzModalRef) {
    modelRef.destroy();
  }

  loadDateDefault(): void {
    if (this.tokenService.getUser().roleName === 'ADMIN') {
      this.searchParam.transDtFrom = '2016-01-01';
    } else {
      this.searchParam.transDtFrom = this.tokenService.getUser().username;
    }
    this.searchParam.transDtTo = DateUtil.formatDate_yyyyMMdd_withDash(
      this.today
    );
  }

  initSearchParam() {
    this.loadDateDefault();
  }

  loadDataFromServer(): void {
    this.loading = true;
    this.initSearchParam();

    this.roleService.getListRole().subscribe(
      (data) => {
        this.total = data.length;
        this.listOfData = data;
        this.listOfFilter = [];
        data.forEach((ele: any) => {
          this.listOfFilter.push({ text: ele.roleName, value: ele.roleName });
        });
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.nzMessage.error(
          'Không tìm thấy dữ liệu , liên hệ Quản trị viên kiểm tra network'
        );
        console.log(error);
      }
    );
  }

  getLength(arr: any) {
    return arr.length;
  }

  onChangeStatus(username: string, action: string) {
    this.roleService.changeStatus(username, action).subscribe(
      (response) => {
        console.log(response);
        this.loadDataFromServer();
      },
      (error) => {
        console.log(error);
      }
    );
  }

  onRemoveRole(id: number, roleName: string) {
    if (!confirm("Bạn có muốn xóa role này " + roleName)) {
      return;
    }
    this.roleService.removeRole(id).subscribe(
      value => {
        this.nzMessage.success("Xóa role thành công : " + roleName);
        this.loadDataFromServer();
      },
      error => {
        console.log(error);
        this.nzMessage.error("Xóa role thất bại : " + roleName);
      }
    )
  }



}
