export type UserRole = 'admin' | 'teacher' | 'parent' | 'student' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  // Role-specific cross-references
  studentId?: string;
  parentId?: string;
  teacherId?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNo: string;
  className: string;
  section: string;
  parentId: string;
  bloodGroup: string;
  dob: string;
  phone: string;
  address: string;
  admissionNo: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  email: string;
  subject: string;
  classTeacherOf?: string;
  phone: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Leave';
}

export interface TimetablePeriod {
  day: string; // Monday, Tuesday...
  period: number;
  subject: string;
  teacher: string;
  time: string;
}

export interface Homework {
  id: string;
  className: string;
  subject: string;
  title: string;
  description: string;
  dueDate: string;
  createdBy: string; // Teacher name/ID
  createdAt: string;
  submissions?: {
    studentId: string;
    studentName: string;
    submittedAt: string;
    fileName: string;
    status: 'Pending' | 'Submitted' | 'Graded';
    grade?: string;
    feedback?: string;
  }[];
}

export interface ExamResult {
  id: string;
  studentId: string;
  examName: string; // e.g., "Term 1 Evaluation"
  subject: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
  remarks: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  fileName?: string;
  amount: number;
  feeType: 'Tuition Fee' | 'Term Fee' | 'Transportation' | 'Lab & Activities' | 'Sports Fee';
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  paidDate?: string;
  paymentMethod?: string;
  receiptNo?: string;
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  classApplied: string;
  previousSchool?: string;
  guardianOccupation?: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Document Required';
  submittedAt: string;
  documentName?: string;
  inquiryNotes?: string;
}

export interface circularNotice {
  id: string;
  title: string;
  content: string;
  category: 'General' | 'Academic' | 'Exams' | 'Sports' | 'Admission';
  date: string;
  important: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: 'cultural' | 'sports' | 'academic' | 'holiday';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  receiverId: string; // 'all-parents', 'all-teachers', or specific user ID
  content: string;
  timestamp: string;
}
