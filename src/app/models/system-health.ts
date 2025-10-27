import { Details } from "./detail-health";

export class SystemHealth {
  status!: string;
  components!: Components
}
export interface Components {
  db: Db
  diskSpace: DiskSpace
  ping: Ping
}

export interface Db {
  status: string
  details: Details
}

export interface DiskSpace {
  status: string
  details: Details2
}

export interface Details2 {
  total: number
  free: number
  threshold: number
  exists: boolean
}

export interface Ping {
  status: string
}

