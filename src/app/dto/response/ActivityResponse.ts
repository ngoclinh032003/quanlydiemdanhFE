export interface ActivityResponse {
  activityId: number;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  maxParticipants: number;
  createdBy: number;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  status: string;
}
