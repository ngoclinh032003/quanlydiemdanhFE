import { IRoleMenuDetail } from "./i-role-menu-detail";

export interface RouteInfo {
    id?: number;
    path: string;
    title: string;
    icon: string;
    class: string;
    isParent: string;
    parentId?: number;
    subMenu?: string;
    isShowSubMenu?: boolean;
    subRoute?: RouteInfo[];
    allSubRoute?: IRoleMenuDetail[];
    hideAllSubRoute?: boolean;
}
