import { 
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
  User
} from './types';

// Preset Users for demo sign-ins
export const demoUsers: User[] = [
  {
    id: 'usr_admin',
    name: 'Mrs. Shweta Shah',
    email: 'admin@aarohi.edu',
    role: 'admin'
  },
  {
    id: 'usr_teacher',
    name: 'Mr. Rajesh Kumar',
    email: 'rajesh.kumar@aarohi.edu',
    role: 'teacher',
    teacherId: 'tch_1'
  },
  {
    id: 'usr_parent',
    name: 'Mr. Amit Sharma',
    email: 'parent@gmail.com',
    role: 'parent',
    parentId: 'prt_1',
    studentId: 'std_1'
  },
  {
    id: 'usr_student',
    name: 'Aanya Sharma',
    email: 'aanya@aarohi.edu',
    role: 'student',
    studentId: 'std_1'
  }
];

export const initialStudents: StudentProfile[] = [
  {
    id: 'std_1',
    name: 'Aanya Sharma',
    rollNo: 'AIS-1042',
    className: 'Class 8',
    section: 'A',
    parentId: 'prt_1',
    bloodGroup: 'B+',
    dob: '2012-04-15',
    phone: '+91 98765 43210',
    address: 'Flat 402, Royal Residency, Galaxy Road, Near Central Park, Sector 5',
    admissionNo: 'A2021-4402'
  },
  {
    id: 'std_2',
    name: 'Kabir Mehta',
    rollNo: 'AIS-1045',
    className: 'Class 8',
    section: 'A',
    parentId: 'prt_2',
    bloodGroup: 'O+',
    dob: '2012-08-22',
    phone: '+91 91234 56789',
    address: 'Block C-12, Elite Orchid Homes, Golf link Rd, Sector 8',
    admissionNo: 'A2021-4405'
  },
  {
    id: 'std_3',
    name: 'Rohan Patel',
    rollNo: 'AIS-1088',
    className: 'Class 9',
    section: 'B',
    parentId: 'prt_3',
    bloodGroup: 'A-',
    dob: '2011-11-03',
    phone: '+91 98989 12345',
    address: 'House No 34, Green Meadows Bungalows, Airport Ring Rd',
    admissionNo: 'A2020-3991'
  },
  {
    id: 'std_4',
    name: 'Prisha Iyer',
    rollNo: 'AIS-1112',
    className: 'Class 7',
    section: 'A',
    parentId: 'prt_4',
    bloodGroup: 'AB+',
    dob: '2013-02-14',
    phone: '+91 97771 88822',
    address: 'Skyline Heights, Tower B-102, High Street',
    admissionNo: 'A2022-5102'
  }
];

export const initialTeachers: TeacherProfile[] = [
  {
    id: 'tch_1',
    name: 'Mr. Rajesh Kumar',
    email: 'rajesh.kumar@aarohi.edu',
    subject: 'Computer Science',
    classTeacherOf: 'Class 8-A',
    phone: '+91 99112 23344'
  },
  {
    id: 'tch_2',
    name: 'Mrs. Neha Verma',
    email: 'neha.verma@aarohi.edu',
    subject: 'Mathematics',
    classTeacherOf: 'Class 9-B',
    phone: '+91 99112 55667'
  },
  {
    id: 'tch_3',
    name: 'Dr. Vivek Joshi',
    email: 'vivek.joshi@aarohi.edu',
    subject: 'Science & Chemistry',
    classTeacherOf: 'Class 10-A',
    phone: '+91 95432 10987'
  },
  {
    id: 'tch_4',
    name: 'Ms. Preeti Sen',
    email: 'preeti.sen@aarohi.edu',
    subject: 'English & Personality Development',
    classTeacherOf: 'Class 7-A',
    phone: '+91 93311 44556'
  }
];

export const initialCirculars: circularNotice[] = [
  {
    id: 'circ_1',
    title: 'Admissions Open for Academic Year 2026-2027',
    content: 'Aarohi AIS School announces the start of Online Registration for Pre-Nursery to Class 11. Early Bird registrations receive waiver on prospectus fee. Visually optimized online admission modules are open on our official portal.',
    category: 'Admission',
    date: '2026-06-15',
    important: true
  },
  {
    id: 'circ_2',
    title: 'Upcoming Mid-Term Exam Schedules',
    content: 'The Mid-Term assessments are scheduled to start from July 14th, 2026. The full timetable with exam modules is updated in the Student Portal. Practical exams for Computer Lab & Science Lab will be held preceding the written exams.',
    category: 'Exams',
    date: '2026-06-20',
    important: true
  },
  {
    id: 'circ_3',
    title: 'Karate Championship & Grading Seminar',
    content: 'The school is hosting the Regional Inter-School Karate Championship on July 3rd, 2026. Students enrolled in karate programs must report in full whites by 8:00 AM. Refreshments will be provided. Attendance is mandatory for participants.',
    category: 'Sports',
    date: '2026-06-22',
    important: false
  },
  {
    id: 'circ_4',
    title: 'Introduction of AI & Robotics in Curriculum',
    content: 'As part of our commitment to leading CBSE technologies, Aarohi AIS School is integrating hands-on Automation, Artificial Intelligence, and Coding blocks into our Digital Classrooms and Computer Laboratory beginning next term.',
    category: 'Academic',
    date: '2026-06-18',
    important: false
  }
];

export const initialEvents: SchoolEvent[] = [
  {
    id: 'evt_1',
    title: 'Inter-School Football Tournament',
    description: 'Championship finals vs St. Xavier School on our main sports arena. Parents are cordially invited to cheer the team!',
    date: '2026-06-28',
    time: '09:00 AM - 01:00 PM',
    location: 'Aarohi Main Sports Complex',
    category: 'sports'
  },
  {
    id: 'evt_2',
    title: 'Monthly Medical & Dental Checkup',
    description: 'Pediatricians from Fortis Memorial are visiting the campus for the thorough monthly health appraisal and reports compilation.',
    date: '2026-07-02',
    time: '08:30 AM - 02:00 PM',
    location: 'Auditorium & Medical Bay',
    category: 'academic'
  },
  {
    id: 'evt_3',
    title: 'Monsoon Rhythms: Annual Dance & Music Fest',
    description: 'Celebrating the heavy rains with captivating cultural expressions and stage acts from classical dance classes.',
    date: '2026-07-10',
    time: '04:00 PM - 07:30 PM',
    location: 'School Open-Air Amphitheater',
    category: 'cultural'
  }
];

export const initialTimetable: TimetablePeriod[] = [
  // Monday
  { day: 'Monday', period: 1, subject: 'Mathematics', teacher: 'Mrs. Neha Verma', time: '08:30 AM - 09:15 AM' },
  { day: 'Monday', period: 2, subject: 'English', teacher: 'Ms. Preeti Sen', time: '09:15 AM - 10:00 AM' },
  { day: 'Monday', period: 3, subject: 'Physics & Chemistry', teacher: 'Dr. Vivek Joshi', time: '10:05 AM - 10:50 AM' },
  { day: 'Monday', period: 4, subject: 'Computer Lab Practice', teacher: 'Mr. Rajesh Kumar', time: '10:50 AM - 11:35 AM' },
  { day: 'Monday', period: 5, subject: 'Karate / Self-Defense', teacher: 'Sensei Vikram Rathore', time: '12:05 PM - 12:45 PM' },
  { day: 'Monday', period: 6, subject: 'Social Studies', teacher: 'Mrs. Sunita Roy', time: '12:45 PM - 01:25 PM' },
  
  // Tuesday
  { day: 'Tuesday', period: 1, subject: 'Computer Science Theory', teacher: 'Mr. Rajesh Kumar', time: '08:30 AM - 09:15 AM' },
  { day: 'Tuesday', period: 2, subject: 'Social Studies', teacher: 'Mrs. Sunita Roy', time: '09:15 AM - 10:00 AM' },
  { day: 'Tuesday', period: 3, subject: 'Mathematics', teacher: 'Mrs. Neha Verma', time: '10:05 AM - 10:50 AM' },
  { day: 'Tuesday', period: 4, subject: 'Dance Class', teacher: 'Ms. Pooja Batra', time: '10:50 AM - 11:35 AM' },
  { day: 'Tuesday', period: 5, subject: 'English Communication', teacher: 'Ms. Preeti Sen', time: '12:05 PM - 12:45 PM' },
  { day: 'Tuesday', period: 6, subject: 'Personality Development', teacher: 'Ms. Preeti Sen', time: '12:45 PM - 01:25 PM' },
  
  // Wednesday
  { day: 'Wednesday', period: 1, subject: 'Biology', teacher: 'Dr. Vivek Joshi', time: '08:30 AM - 09:15 AM' },
  { day: 'Wednesday', period: 2, subject: 'Mathematics', teacher: 'Mrs. Neha Verma', time: '09:15 AM - 10:00 AM' },
  { day: 'Wednesday', period: 3, subject: 'Hindi Lit', teacher: 'Mrs. Rekha Joshi', time: '10:05 AM - 10:50 AM' },
  { day: 'Wednesday', period: 4, subject: 'Computer Coding', teacher: 'Mr. Rajesh Kumar', time: '10:50 AM - 11:35 AM' },
  { day: 'Wednesday', period: 5, subject: 'Outdoor Sports', teacher: 'Coach Manoj Dubey', time: '12:05 PM - 12:45 PM' },
  { day: 'Wednesday', period: 6, subject: 'Arts & Creative Craft', teacher: 'Mrs. Anita Das', time: '12:45 PM - 01:25 PM' },

  // Thursday
  { day: 'Thursday', period: 1, subject: 'Physics & Chemistry', teacher: 'Dr. Vivek Joshi', time: '08:30 AM - 09:15 AM' },
  { day: 'Thursday', period: 2, subject: 'English', teacher: 'Ms. Preeti Sen', time: '09:15 AM - 10:00 AM' },
  { day: 'Thursday', period: 3, subject: 'Mathematics', teacher: 'Mrs. Neha Verma', time: '10:05 AM - 10:50 AM' },
  { day: 'Thursday', period: 4, subject: 'Social Studies', teacher: 'Mrs. Sunita Roy', time: '10:50 AM - 11:35 AM' },
  { day: 'Thursday', period: 5, subject: 'Karate Class', teacher: 'Sensei Vikram Rathore', time: '12:05 PM - 12:45 PM' },
  { day: 'Thursday', period: 6, subject: 'Library Hour', teacher: 'Mrs. Sarala Bose', time: '12:45 PM - 01:25 PM' },

  // Friday
  { day: 'Friday', period: 1, subject: 'English Writing Skills', teacher: 'Ms. Preeti Sen', time: '08:30 AM - 09:15 AM' },
  { day: 'Friday', period: 2, subject: 'Biochemistry', teacher: 'Dr. Vivek Joshi', time: '09:15 AM - 10:00 AM' },
  { day: 'Friday', period: 3, subject: 'Mathematics Workshop', teacher: 'Mrs. Neha Verma', time: '10:05 AM - 10:50 AM' },
  { day: 'Friday', period: 4, subject: 'Computer Web Design', teacher: 'Mr. Rajesh Kumar', time: '10:50 AM - 11:35 AM' },
  { day: 'Friday', period: 5, subject: 'Dance Studio Rehearsals', teacher: 'Ms. Pooja Batra', time: '12:05 PM - 12:45 PM' },
  { day: 'Friday', period: 6, subject: 'Weekly Creative Presentation', teacher: 'Mrs. Anita Das', time: '12:45 PM - 01:25 PM' }
];

export const initialHomework: Homework[] = [
  {
    id: 'hw_1',
    className: 'Class 8',
    subject: 'Computer Science',
    title: 'Conditional Branches in Python',
    description: 'Write a small script in Python that takes student scores and outputs corresponding letter grades according to a decision-tree structure. Save raw file name as index.py and upload below.',
    dueDate: '2026-06-27',
    createdBy: 'Mr. Rajesh Kumar',
    createdAt: '2026-06-22',
    submissions: [
      {
        studentId: 'std_1',
        studentName: 'Aanya Sharma',
        submittedAt: '2026-06-23T11:20:00Z',
        fileName: 'aanya_decision_tree.py',
        status: 'Submitted'
      },
      {
        studentId: 'std_2',
        studentName: 'Kabir Mehta',
        submittedAt: '2026-06-23T09:15:00Z',
        fileName: 'kabir_hw_decision.py',
        status: 'Graded',
        grade: 'A+',
        feedback: 'Excellent clean indentation!'
      }
    ]
  },
  {
    id: 'hw_2',
    className: 'Class 8',
    subject: 'Mathematics',
    title: 'Quadratic Equations Exercise 4.2',
    description: 'Complete problems 1 to 10 on page 78 on factorization techniques in real integers and submit scanned PDF copies.',
    dueDate: '2026-06-29',
    createdBy: 'Mrs. Neha Verma',
    createdAt: '2026-06-21',
    submissions: []
  },
  {
    id: 'hw_3',
    className: 'Class 8',
    subject: 'Physics & Chemistry',
    title: 'Refraction & Index Calculations',
    description: 'Determine the refractive index of glass blocks when incident angle is 30 degrees and refracted angle is 18 degrees. Solve all five exercise problems from the worksheet.',
    dueDate: '2026-06-26',
    createdBy: 'Dr. Vivek Joshi',
    createdAt: '2026-06-20',
    submissions: [
      {
        studentId: 'std_1',
        studentName: 'Aanya Sharma',
        submittedAt: '2026-06-22T14:45:00Z',
        fileName: 'aanya_refraction_hw.pdf',
        status: 'Graded',
        grade: 'A',
        feedback: 'Correct calculations, make sure your diagrams have arrows.'
      }
    ]
  }
];

export const initialGrades: ExamResult[] = [
  {
    id: 'g_1',
    studentId: 'std_1',
    examName: 'First Periodic Assessment (PA-1)',
    subject: 'Mathematics',
    marksObtained: 48,
    maxMarks: 50,
    grade: 'A+',
    remarks: 'Brilliant display of analytical reasoning.'
  },
  {
    id: 'g_2',
    studentId: 'std_1',
    examName: 'First Periodic Assessment (PA-1)',
    subject: 'Science',
    marksObtained: 45,
    maxMarks: 50,
    grade: 'A',
    remarks: 'Clear understanding of lab procedures.'
  },
  {
    id: 'g_3',
    studentId: 'std_1',
    examName: 'First Periodic Assessment (PA-1)',
    subject: 'Computer Science',
    marksObtained: 50,
    maxMarks: 50,
    grade: 'A+',
    remarks: 'Perfect coding structures.'
  },
  {
    id: 'g_4',
    studentId: 'std_1',
    examName: 'First Periodic Assessment (PA-1)',
    subject: 'English',
    marksObtained: 42,
    maxMarks: 50,
    grade: 'B+',
    remarks: 'Focus on structuring argumentative paragraphs.'
  }
];

export const initialFees: FeeRecord[] = [
  {
    id: 'fee_1',
    studentId: 'std_1',
    amount: 14500,
    feeType: 'Tuition Fee',
    dueDate: '2026-07-10',
    status: 'Unpaid'
  },
  {
    id: 'fee_2',
    studentId: 'std_1',
    amount: 3500,
    feeType: 'Lab & Activities',
    dueDate: '2026-06-15',
    status: 'Paid',
    paidDate: '2026-06-12',
    paymentMethod: 'UPI (Paytm)',
    receiptNo: 'REC-2026-8941'
  },
  {
    id: 'fee_3',
    studentId: 'std_1',
    amount: 2000,
    feeType: 'Sports Fee',
    dueDate: '2026-05-15',
    status: 'Paid',
    paidDate: '2026-05-10',
    paymentMethod: 'Netbanking (HDFC)',
    receiptNo: 'REC-2026-7112'
  },
  {
    id: 'fee_4',
    studentId: 'std_2',
    amount: 14500,
    feeType: 'Tuition Fee',
    dueDate: '2026-07-10',
    status: 'Unpaid'
  },
  {
    id: 'fee_5',
    studentId: 'std_3',
    amount: 15500,
    feeType: 'Tuition Fee',
    dueDate: '2026-07-10',
    status: 'Unpaid'
  }
];

export const initialAdmissions: AdmissionApplication[] = [
  {
    id: 'adm_1',
    studentName: 'Vihaan Sharma',
    parentName: 'Mr. Amit Sharma',
    parentEmail: 'parent@gmail.com',
    parentPhone: '+91 98765 43210',
    classApplied: 'Playgroup',
    previousSchool: 'None',
    guardianOccupation: 'Software Manager',
    status: 'Approved',
    submittedAt: '2026-06-19T08:30:00Z',
    documentName: 'vihaan_birth_certificate.pdf',
    inquiryNotes: 'Age boundary matches perfectly, safe play areas highlighted. Admission letter emailed.'
  },
  {
    id: 'adm_2',
    studentName: 'Myra Singhal',
    parentName: 'Mrs. Shalini Singhal',
    parentEmail: 'shalini@ymail.com',
    parentPhone: '+91 88998 11223',
    classApplied: 'Class 6',
    previousSchool: 'Sunrise Global Academy',
    guardianOccupation: 'Doctor',
    status: 'Pending',
    submittedAt: '2026-06-22T10:14:00Z',
    documentName: 'myra_reportcard_v.pdf',
    inquiryNotes: 'CBSE migration status verification pending from previous principal.'
  },
  {
    id: 'adm_3',
    studentName: 'Shaurya Roy',
    parentName: 'Mr. Dev Roy',
    parentEmail: 'devroy@gmail.com',
    parentPhone: '+91 90050 40030',
    classApplied: 'Class 11',
    previousSchool: 'National Public School',
    guardianOccupation: 'Chartered Accountant',
    status: 'Document Required',
    submittedAt: '2026-06-20T15:20:00Z',
    documentName: 'None',
    inquiryNotes: 'Scanned Class 10 Board certificate of marks and character certificate required. Intimation sent.'
  }
];

export const initialChats: ChatMessage[] = [
  {
    id: 'msg_1',
    senderId: 'usr_teacher',
    senderName: 'Mr. Rajesh Kumar',
    senderRole: 'teacher',
    receiverId: 'usr_parent',
    content: 'Good morning Mr. Sharma. Aanya is performing exceptionally well in computer lab coding. I recommend enrolling her in the upcoming Inter-School Coding seminar.',
    timestamp: '2026-06-22T09:12:00Z'
  },
  {
    id: 'msg_2',
    senderId: 'usr_parent',
    senderName: 'Mr. Amit Sharma',
    senderRole: 'parent',
    receiverId: 'usr_teacher',
    content: 'Thank you Mr. Rajesh! That is wonderful to hear. She speaks highly of your coding blocks. Please let us know the registration procedure so we can submit the approvals.',
    timestamp: '2026-06-22T10:25:00Z'
  },
  {
    id: 'msg_3',
    senderId: 'usr_teacher',
    senderName: 'Mr. Rajesh Kumar',
    senderRole: 'teacher',
    receiverId: 'usr_parent',
    content: 'Excellent, I will upload her registration sheet directly inside the circular center tomorrow. She can practice the lists and tuples over the weekend.',
    timestamp: '2026-06-22T11:05:00Z'
  }
];

// Facilities Data
export interface Facility {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  bgImageUrl: string;
}

export const schoolFacilities: Facility[] = [
  {
    id: 'fac-1',
    title: 'Digital Classrooms',
    description: 'Smart board teaching systems, modular seating, and high definition digital projection to enrich explanations visually.',
    longDescription: 'All classrooms at Aarohi AIS School are enabled with cutting edge digital projection, hybrid whiteboards, and immersive audio systems designed by BenQ and Promethean. This layout helps educators seamlessly weave interactive animations, geometric graphs, and digital worksheets into their lectures.',
    icon: 'MonitorCheck',
    bgImageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-2',
    title: 'Fully AC Campus',
    description: 'Central HVAC climate regulation systems to ensure fresh, cool, air-purified learning spaces year-round.',
    longDescription: 'Extreme climates should never impair a child’s concentration. Our entire academic, lab, arts, and athletic facilities are secured with central variable refrigerant flow (VRF) Daikin air conditioning. This ecosystem maintains healthy air circulation and consistent 24°C environments.',
    icon: 'Wind',
    bgImageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-3',
    title: 'CBSE Curriculum',
    description: 'Rigorous national standards, holistic continuous assessments, and continuous skill workshops.',
    longDescription: 'Aligned with NCERT guidelines, our syllabus builds sound scientific, numerical, and verbal capabilities while focusing on experiential learning. Assessment grids balance written boards with oral defenses, interactive models, and exploratory term journals.',
    icon: 'GraduationCap',
    bgImageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-4',
    title: 'Sports & Arts',
    description: 'Extensive tracks, certified athletic instructors, multi-purpose badminton courts, and fine arts workspaces.',
    longDescription: 'With a focus on bodily and creative intelligences, Aarohi hosts spacious fields for track sports, basketball courts, table tennis grids, sketch studios, and fine potters wheels, ensuring every child finds expression.',
    icon: 'Trophy',
    bgImageUrl: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-5',
    title: 'Karate Training',
    description: 'Self-defense discipline, physical fitness, mental resilience under dedicated black belt instructors.',
    longDescription: 'Aarohi leads defense intelligence through mandatory Karate courses. Trained under registered black-belt instructors, students master stance defense, agility evasion techniques, and respectful martial code structures.',
    icon: 'Shield',
    bgImageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-6',
    title: 'Dance Classes',
    description: 'Kathak, Bharatnatyam, contemporary choreography and rhythmic movement training in spacious mirror-walled studios.',
    longDescription: 'Motion is medicine. Our specialized dance wings coordinate musical rhythms with physically expressive techniques, fostering posture stability, spatial memory, and deep synchronization across groups speaking diverse music forms.',
    icon: 'Music',
    bgImageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-7',
    title: 'Computer Lab',
    description: 'High performance Intel systems, optical mouse nets, high-speed safe internet, and foundational coding platforms.',
    longDescription: 'With one system per child, our lab contains high-grade desktops for learning Python logic, Scratch code, digital graphic design suites, HTML mechanics, and interactive computer models.',
    icon: 'Cpu',
    bgImageUrl: 'https://images.unsplash.com/photo-1562774053-faf01d67024f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-8',
    title: 'Safe & Secure',
    description: 'Continuous CC surveillance, RFID gate cards, safe transport buses, and strict identity screenings.',
    longDescription: 'Your child’s sanctuary is our highest responsibility. Over 150+ ultra-high-definition cameras monitor building perimeters, classroom entries, hallways, and fields, integrated with strict RFID turnstiles and professional guard crews.',
    icon: 'Eye',
    bgImageUrl: 'https://images.unsplash.com/photo-1557597774-9d2739f85a63?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-9',
    title: 'Personality Development',
    description: 'Confidence seminars, voice modulation practice, group discussions, and etiquette training.',
    longDescription: 'Academic intellect needs interpersonal charisma. Our weekly workshops drill poise, confident body posture, firm handshakes, collaborative team facilitation, leadership gestures, and dynamic public expression.',
    icon: 'Sparkles',
    bgImageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-10',
    title: 'Monthly Medical Checkups',
    description: 'Thorough health status indices, vision and oral logs, BMI appraisals, and professional practitioner visits.',
    longDescription: 'Partnered with key family practices, our dedicated on-campus clinic maintains logs on vitals, posture health, dental cavities, vision updates, and standard immunizations, warning parents of pediatric considerations instantly.',
    icon: 'HeartPulse',
    bgImageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fac-11',
    title: 'Communication Skills',
    description: 'Elocutions, debate cycles, narrative theatrical courses, and advanced spoken diction structures.',
    longDescription: 'We focus closely on elocutions, public debates, and dynamic theater games. This trains high speed syntax articulation, clarity under pressure, listening patience, and active group vocabulary assimilation.',
    icon: 'MessageSquareText',
    bgImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop'
  }
];

// Presets for photo gallery
export const galleryPhotos = [
  {
    id: 'gal-1',
    category: 'Campus',
    title: 'State-of-the-Art Main Building',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop',
    description: 'The elegant front facade of our central academic campus blocks.'
  },
  {
    id: 'gal-2',
    category: 'Classroom',
    title: 'Digital Smart Classroom',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop',
    description: 'Students interacting with the high-definition BenQ smartboards under teacher guidance.'
  },
  {
    id: 'gal-3',
    category: 'Sports',
    title: 'Karate Grading Ceremony',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    description: 'Students displaying self-defense maneuvers in full white outfits.'
  },
  {
    id: 'gal-4',
    category: 'Cultural',
    title: 'Annual Day Kathak Dance',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    description: 'Stunning classical rhythmic display on our open-air stage arena.'
  },
  {
    id: 'gal-5',
    category: 'Classroom',
    title: 'Computer Intelligence Center',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-faf01d67024f?q=80&w=800&auto=format&fit=crop',
    description: 'Students writing Python scripts during computing hours.'
  },
  {
    id: 'gal-6',
    category: 'Sports',
    title: 'Annual Inter-House Football',
    imageUrl: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?q=80&w=800&auto=format&fit=crop',
    description: 'Our junior athletes demonstrating outstanding coordination on the grassy arena.'
  },
  {
    id: 'gal-7',
    category: 'Cultural',
    title: 'Vocal Choir Assembly',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    description: 'The primary wing presenting an inspiring classical greeting anthem.'
  },
  {
    id: 'gal-8',
    category: 'Campus',
    title: 'Integrated Science Laboratory',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop',
    description: 'Clean workspaces featuring premium microscopes, flasks, and safe diagnostic scales.'
  }
];

export const initialAttendance = [
  // Student 1 (Aanya) - Last 5 school days
  { id: 'att_1', studentId: 'std_1', date: '2026-06-19', status: 'Present' },
  { id: 'att_2', studentId: 'std_1', date: '2026-06-20', status: 'Present' },
  { id: 'att_3', studentId: 'std_1', date: '2026-06-21', status: 'Leave' },
  { id: 'att_4', studentId: 'std_1', date: '2026-06-22', status: 'Present' },
  { id: 'att_5', studentId: 'std_1', date: '2026-06-23', status: 'Present' },
  
  // Student 2 (Kabir)
  { id: 'att_6', studentId: 'std_2', date: '2026-06-19', status: 'Present' },
  { id: 'att_7', studentId: 'std_2', date: '2026-06-20', status: 'Absent' },
  { id: 'att_8', studentId: 'std_2', date: '2026-06-21', status: 'Present' },
  { id: 'att_9', studentId: 'std_2', date: '2026-06-22', status: 'Present' },
  { id: 'att_10', studentId: 'std_2', date: '2026-06-23', status: 'Present' },
];
