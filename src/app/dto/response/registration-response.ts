export interface RegistrationResponse {
  registrationId: number;
  activityId: number;
  userId: number;
  userName: string;
  activityTitle: string;
  status: string;
  registeredAt: string; // hoặc Date nếu bạn muốn convert
  isDeleted: boolean;
}
