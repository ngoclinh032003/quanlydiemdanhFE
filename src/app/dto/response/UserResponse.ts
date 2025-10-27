export interface UserResponse {
  id: number;
  username: string;
  email: string;
  status: string;
  resetPassword: boolean;
  roleName: string;
  roleId: number;
  regDt: Date;
  expDt: Date;
  timeLimit: number | null;
  oauthProvider: string;
  emailVerified: boolean | null;
}
