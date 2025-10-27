export interface Notification{
    id: number;
    title: string;
    content: string;
    time: string; // ISO string hoặc "2025-10-22T08:00:00Z"
    icon?: string; // icon nzType
    color?: string; // class màu icon (tùy)
    read?: boolean;
}
