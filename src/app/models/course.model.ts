export interface Course {
    courseId?: number;
    courseCode: string;
    courseName: string;
    credit: number;
  }
  
  export interface CourseRequest {
    courseCode: string;
    courseName: string;
    credit: number;
  }
  