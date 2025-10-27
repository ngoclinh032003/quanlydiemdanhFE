export interface Student {
  studentId?: number;             // Có thể undefined khi thêm mới
  fullName: string;
  studentCode?: string;    // Hệ thống sinh ra, không cần gửi khi tạo
  className: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;       // Định dạng 'dd/MM/yyyy'
  email: string;
  phone: string;
  createdAt: string;
}
