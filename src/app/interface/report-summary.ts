import { TopActivity } from "./top-activity";
import { TopItem } from "./top-item";
import { TopStudent } from "./top-student";

export interface ReportSummary {
  startDate: string;
  endDate: string;
  totalActivities: number;
  totalParticipants: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  topActivities: TopActivity[];
  topStudents: TopStudent[];
}