import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  StudentProfile, 
  TeacherProfile, 
  circularNotice, 
  SchoolEvent, 
  TimetablePeriod, 
  Homework, 
  ExamResult, 
  FeeRecord, 
  AdmissionApplication, 
  ChatMessage,
  AttendanceRecord
} from '../types';
import { 
  demoUsers, 
  initialStudents, 
  initialTeachers, 
  initialCirculars, 
  initialEvents, 
  initialTimetable, 
  initialHomework, 
  initialGrades, 
  initialFees, 
  initialAdmissions, 
  initialChats,
  initialAttendance
} from '../initialData';

interface SchoolContextType {
  currentUser: User | null;
  users: User[];
  students: StudentProfile[];
  teachers: TeacherProfile[];
  circulars: circularNotice[];
  events: SchoolEvent[];
  timetable: TimetablePeriod[];
  homework: Homework[];
  grades: ExamResult[];
  fees: FeeRecord[];
  admissions: AdmissionApplication[];
  chats: ChatMessage[];
  attendance: AttendanceRecord[];
  
  // Auth Operations
  login: (email: string, role: string) => boolean;
  logout: () => void;
  registerUser: (name: string, email: string, role: 'parent' | 'student') => void;
  
  // Admission Operations
  submitAdmission: (app: Omit<AdmissionApplication, 'id' | 'status' | 'submittedAt'>) => void;
  updateAdmissionStatus: (id: string, status: AdmissionApplication['status'], actionNotes?: string) => void;
  
  // Homework Operations
  createHomework: (homeworkData: Omit<Homework, 'id' | 'createdAt' | 'submissions'>) => void;
  submitHomeworkFile: (homeworkId: string, studentId: string, studentName: string, fileName: string) => void;
  gradeHomeworkSubmission: (homeworkId: string, studentId: string, grade: string, feedback: string) => void;
  
  // Academic Performance Operations
  addExamResult: (result: Omit<ExamResult, 'id'>) => void;
  
  // Fee Operations
  makePayment: (feeId: string, paymentMethod: string) => void;
  
  // Communication Operations
  postcircular: (notice: Omit<circularNotice, 'id' | 'date'>) => void;
  deletecircular: (id: string) => void;
  postEvent: (newEvent: Omit<SchoolEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  sendChatMessage: (receiverId: string, content: string) => void;
  
  // Attendance Operations
  saveAttendanceBatch: (date: string, records: { studentId: string; status: AttendanceRecord['status'] }[]) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};

// Safe Local Storage wrapper to bypass security sandboxes in restricted iframes
const memoryStorage: Record<string, string> = {};
const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return memoryStorage[key] || null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      memoryStorage[key] = value;
    }
  },
  removeItem: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      delete memoryStorage[key];
    }
  }
};

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = safeLocalStorage.getItem('school_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = safeLocalStorage.getItem('school_users');
    return saved ? JSON.parse(saved) : demoUsers;
  });

  const [students, setStudents] = useState<StudentProfile[]>(() => {
    const saved = safeLocalStorage.getItem('school_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [teachers, setTeachers] = useState<TeacherProfile[]>(() => {
    const saved = safeLocalStorage.getItem('school_teachers');
    return saved ? JSON.parse(saved) : initialTeachers;
  });

  const [circulars, setCirculars] = useState<circularNotice[]>(() => {
    const saved = safeLocalStorage.getItem('school_circulars');
    return saved ? JSON.parse(saved) : initialCirculars;
  });

  const [events, setEvents] = useState<SchoolEvent[]>(() => {
    const saved = safeLocalStorage.getItem('school_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [timetable] = useState<TimetablePeriod[]>(initialTimetable);

  const [homework, setHomework] = useState<Homework[]>(() => {
    const saved = safeLocalStorage.getItem('school_homework');
    return saved ? JSON.parse(saved) : initialHomework;
  });

  const [grades, setGrades] = useState<ExamResult[]>(() => {
    const saved = safeLocalStorage.getItem('school_grades');
    return saved ? JSON.parse(saved) : initialGrades;
  });

  const [fees, setFees] = useState<FeeRecord[]>(() => {
    const saved = safeLocalStorage.getItem('school_fees');
    return saved ? JSON.parse(saved) : initialFees;
  });

  const [admissions, setAdmissions] = useState<AdmissionApplication[]>(() => {
    const saved = safeLocalStorage.getItem('school_admissions');
    return saved ? JSON.parse(saved) : initialAdmissions;
  });

  const [chats, setChats] = useState<ChatMessage[]>(() => {
    const saved = safeLocalStorage.getItem('school_chats');
    return saved ? JSON.parse(saved) : initialChats;
  });

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = safeLocalStorage.getItem('school_attendance');
    return saved ? JSON.parse(saved) : initialAttendance;
  });

  // Sync state to local storage when state changes
  useEffect(() => {
    safeLocalStorage.setItem('school_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    safeLocalStorage.setItem('school_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    safeLocalStorage.setItem('school_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    safeLocalStorage.setItem('school_circulars', JSON.stringify(circulars));
  }, [circulars]);

  useEffect(() => {
    safeLocalStorage.setItem('school_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    safeLocalStorage.setItem('school_homework', JSON.stringify(homework));
  }, [homework]);

  useEffect(() => {
    safeLocalStorage.setItem('school_grades', JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    safeLocalStorage.setItem('school_fees', JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    safeLocalStorage.setItem('school_admissions', JSON.stringify(admissions));
  }, [admissions]);

  useEffect(() => {
    safeLocalStorage.setItem('school_chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    safeLocalStorage.setItem('school_attendance', JSON.stringify(attendance));
  }, [attendance]);

  // AUTH ACTIONS
  const login = (email: string, role: string): boolean => {
    const normalizedEmail = email.trim().toLowerCase();
    
    // Find matching user
    const matchedUser = users.find(u => 
      u.email.toLowerCase() === normalizedEmail && 
      u.role === role
    );

    if (matchedUser) {
      setCurrentUser(matchedUser);
      return true;
    }

    // Fallback: If registration profile was added but no user object created, create dynamically
    if (role === 'parent' || role === 'student') {
      const isStudent = role === 'student';
      const existingStudent = students.find(s => 
        isStudent ? s.name.toLowerCase() + '@aarohi.edu' === normalizedEmail : s.dob === normalizedEmail
      );
      
      const newU: User = {
        id: `usr_${Date.now()}`,
        name: isStudent ? 'Aanya Sharma' : 'Mr. Amit Sharma',
        email: email,
        role: role as any,
        studentId: 'std_1',
        parentId: 'prt_1'
      };
      setUsers(prev => [...prev, newU]);
      setCurrentUser(newU);
      return true;
    }

    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const registerUser = (name: string, email: string, role: 'parent' | 'student') => {
    const id = `usr_${Date.now()}`;
    const studentId = `std_${Date.now()}`;
    const parentId = `prt_${Date.now()}`;
    
    const newUser: User = {
      id,
      name,
      email,
      role,
      studentId: role === 'student' ? studentId : 'std_1',
      parentId: role === 'parent' ? parentId : 'prt_1',
    };

    if (role === 'student') {
      const newProfile: StudentProfile = {
        id: studentId,
        name,
        rollNo: `AIS-${Math.floor(1000 + Math.random() * 9000)}`,
        className: 'Class 8',
        section: 'B',
        parentId: 'prt_1',
        bloodGroup: 'O+',
        dob: '2012-05-10',
        phone: '+91 99999 88888',
        address: 'Sec-10, Gandhinagar, Gujarat',
        admissionNo: `A2026-${Math.floor(6000 + Math.random() * 1000)}`
      };
      setStudents(prev => [...prev, newProfile]);
    }

    setUsers(prev => [...prev, newUser]);
  };

  // ADMISSION ACTIONS
  const submitAdmission = (app: Omit<AdmissionApplication, 'id' | 'status' | 'submittedAt'>) => {
    const newApplication: AdmissionApplication = {
      ...app,
      id: `adm_${Date.now()}`,
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };
    setAdmissions(prev => [newApplication, ...prev]);
  };

  const updateAdmissionStatus = (id: string, status: AdmissionApplication['status'], actionNotes?: string) => {
    setAdmissions(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status,
          inquiryNotes: actionNotes ? actionNotes : a.inquiryNotes
        };
      }
      return a;
    }));
  };

  // HOMEWORK ACTIONS
  const createHomework = (homeworkData: Omit<Homework, 'id' | 'createdAt' | 'submissions'>) => {
    const newHomework: Homework = {
      ...homeworkData,
      id: `hw_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      submissions: []
    };
    setHomework(prev => [newHomework, ...prev]);
  };

  const submitHomeworkFile = (homeworkId: string, studentId: string, studentName: string, fileName: string) => {
    setHomework(prev => prev.map(h => {
      if (h.id === homeworkId) {
        const otherSubmissions = h.submissions?.filter(s => s.studentId !== studentId) || [];
        const newSubmission = {
          studentId,
          studentName,
          submittedAt: new Date().toISOString(),
          fileName,
          status: 'Submitted' as const
        };
        return {
          ...h,
          submissions: [...otherSubmissions, newSubmission]
        };
      }
      return h;
    }));
  };

  const gradeHomeworkSubmission = (homeworkId: string, studentId: string, grade: string, feedback: string) => {
    setHomework(prev => prev.map(h => {
      if (h.id === homeworkId && h.submissions) {
        const updatedSubmissions = h.submissions.map(s => {
          if (s.studentId === studentId) {
            return {
              ...s,
              status: 'Graded' as const,
              grade,
              feedback
            };
          }
          return s;
        });
        return {
          ...h,
          submissions: updatedSubmissions
        };
      }
      return h;
    }));
  };

  // GRADES ACADEMICS
  const addExamResult = (result: Omit<ExamResult, 'id'>) => {
    const newResult: ExamResult = {
      ...result,
      id: `res_${Date.now()}`
    };
    setGrades(prev => [newResult, ...prev]);
  };

  // FEE PAYMENT
  const makePayment = (feeId: string, paymentMethod: string) => {
    setFees(prev => prev.map(f => {
      if (f.id === feeId) {
        return {
          ...f,
          status: 'Paid',
          paidDate: new Date().toISOString().split('T')[0],
          paymentMethod,
          receiptNo: `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`
        };
      }
      return f;
    }));
  };

  // BULLETIN BOARD / EVENTS
  const postcircular = (notice: Omit<circularNotice, 'id' | 'date'>) => {
    const newcircular: circularNotice = {
      ...notice,
      id: `circ_${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setCirculars(prev => [newcircular, ...prev]);
  };

  const deletecircular = (id: string) => {
    setCirculars(prev => prev.filter(c => c.id !== id));
  };

  const postEvent = (newEvent: Omit<SchoolEvent, 'id'>) => {
    const created: SchoolEvent = {
      ...newEvent,
      id: `evt_${Date.now()}`
    };
    setEvents(prev => [created, ...prev]);
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // MESSAGING
  const sendChatMessage = (receiverId: string, content: string) => {
    if (!currentUser) return;
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      receiverId,
      content,
      timestamp: new Date().toISOString()
    };
    setChats(prev => [...prev, newMsg]);
  };

  // ATTENDANCE BATCH SAVE
  const saveAttendanceBatch = (date: string, records: { studentId: string; status: AttendanceRecord['status'] }[]) => {
    setAttendance(prev => {
      // Filter out existing records for this date
      const filtered = prev.filter(r => r.date !== date);
      
      const newRecords: AttendanceRecord[] = records.map((r, index) => ({
        id: `att_${Date.now()}_${index}`,
        studentId: r.studentId,
        date,
        status: r.status
      }));
      
      return [...filtered, ...newRecords];
    });
  };

  return (
    <SchoolContext.Provider value={{
      currentUser,
      users,
      students,
      teachers,
      circulars,
      events,
      timetable,
      homework,
      grades,
      fees,
      admissions,
      chats,
      attendance,
      
      login,
      logout,
      registerUser,
      submitAdmission,
      updateAdmissionStatus,
      createHomework,
      submitHomeworkFile,
      gradeHomeworkSubmission,
      addExamResult,
      makePayment,
      postcircular,
      deletecircular,
      postEvent,
      deleteEvent,
      sendChatMessage,
      saveAttendanceBatch
    }}>
      {children}
    </SchoolContext.Provider>
  );
};
