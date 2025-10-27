export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  id: number;
  username: string;
  roles: string[]; // phản ánh kiểu Set<String> bên backend
}
