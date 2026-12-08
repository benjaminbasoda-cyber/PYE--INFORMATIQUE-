import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Course,
  Enrollment,
  RegistrationRequest,
  Payment,
  Certificate,
  CourseAnnouncement,
  Message,
  CenterSettings,
  NewsArticle,
  FAQItem,
  ExerciseSubmission,
  Lesson,
  UserRole
} from '../types';
import {
  initialUsers,
  initialCourses,
  initialEnrollments,
  initialCertificates,
  initialRegistrations,
  initialPayments,
  initialAnnouncements,
  initialSubmissions,
  initialMessages,
  initialNews,
  initialFAQs,
  initialSettings
} from '../data/mockData';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  courses: Course[];
  enrollments: Enrollment[];
  registrations: RegistrationRequest[];
  payments: Payment[];
  certificates: Certificate[];
  announcements: CourseAnnouncement[];
  submissions: ExerciseSubmission[];
  messages: Message[];
  settings: CenterSettings;
  news: NewsArticle[];
  faqs: FAQItem[];
  activeView: string;
  setActiveView: (view: string) => void;
  selectedCourseId: string | null;
  setSelectedCourseId: (id: string | null) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authModalTab: 'login' | 'register';
  setAuthModalTab: (tab: 'login' | 'register') => void;
  paymentModalOpen: boolean;
  setPaymentModalOpen: (open: boolean) => void;
  pendingPaymentCourse: Course | null;
  setPendingPaymentCourse: (course: Course | null) => void;
  certificateModalOpen: boolean;
  setCertificateModalOpen: (open: boolean) => void;
  selectedCertificate: Certificate | null;
  setSelectedCertificate: (cert: Certificate | null) => void;
  registrationsModalOpen: boolean;
  setRegistrationsModalOpen: (open: boolean) => void;

  // Actions
  loginAsRole: (role: UserRole | 'guest') => void;
  loginUser: (email: string) => boolean;
  logout: () => void;
  registerStudent: (data: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    gender?: string;
    courseId: string;
    preferredFormat: any;
    availability: string;
    password?: string;
    paymentMethod?: 'airtel' | 'orange' | 'mpesa' | 'cash';
    paymentPhone?: string;
    transactionRef?: string;
  }) => { success: boolean; message: string };
  enrollInCourse: (courseId: string, studentId?: string) => void;
  updateLessonProgress: (courseId: string, lessonId: string, isCompleted: boolean) => void;
  submitQuizScore: (courseId: string, quizId: string, scorePercent: number) => void;
  submitExerciseWork: (courseId: string, lessonId: string, exerciseId: string, content: string) => void;
  gradeStudentSubmission: (submissionId: string, score: number, feedback: string) => void;
  addCourse: (course: Course) => void;
  updateCourse: (courseId: string, updates: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  addLessonToCourse: (courseId: string, moduleId: string, lesson: Lesson) => void;
  updateRegistrationStatus: (regId: string, status: 'accepted' | 'rejected') => void;
  processPayment: (paymentData: Omit<Payment, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => Payment;
  updatePaymentStatus: (paymentId: string, status: Payment['status']) => void;
  issueCertificateForStudent: (studentId: string, courseId: string, honors?: string) => Certificate;
  verifyCertificate: (code: string) => Certificate | null;
  addAnnouncement: (announcement: Omit<CourseAnnouncement, 'id' | 'publishedAt'>) => void;
  sendMessage: (msg: Omit<Message, 'id' | 'sentAt' | 'read'>) => void;
  updateSettings: (updates: Partial<CenterSettings>) => void;
  updateUserProfile: (userId: string, updates: Partial<User>) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const CURRENT_DATA_VERSION = 'v7_zero_students_espace';

function getStored<T>(key: string, fallback: T): T {
  try {
    const version = localStorage.getItem('pye_version');
    if (version !== CURRENT_DATA_VERSION) {
      return fallback;
    }
    const item = localStorage.getItem(`pye_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error('Error loading localStorage key:', key, e);
    return fallback;
  }
}

function setStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`pye_${key}`, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving localStorage key:', key, e);
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    localStorage.setItem('pye_version', CURRENT_DATA_VERSION);
  }, []);

  const [users, setUsers] = useState<User[]>(() => getStored('users', initialUsers));
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = getStored<User | null>('currentUser', initialUsers[0]); // default to demo student
    return saved;
  });
  const [courses, setCourses] = useState<Course[]>(() => getStored('courses', initialCourses));
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => getStored('enrollments', initialEnrollments));
  const [registrations, setRegistrations] = useState<RegistrationRequest[]>(() => getStored('registrations', initialRegistrations));
  const [payments, setPayments] = useState<Payment[]>(() => getStored('payments', initialPayments));
  const [certificates, setCertificates] = useState<Certificate[]>(() => getStored('certificates', initialCertificates));
  const [announcements, setAnnouncements] = useState<CourseAnnouncement[]>(() => getStored('announcements', initialAnnouncements));
  const [submissions, setSubmissions] = useState<ExerciseSubmission[]>(() => getStored('submissions', initialSubmissions));
  const [messages, setMessages] = useState<Message[]>(() => getStored('messages', initialMessages));
  const [settings, setSettings] = useState<CenterSettings>(() => getStored('settings', initialSettings));
  const [news] = useState<NewsArticle[]>(initialNews);
  const [faqs] = useState<FAQItem[]>(initialFAQs);

  // Navigation and UI state
  const [activeView, setActiveView] = useState<string>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');
  const [paymentModalOpen, setPaymentModalOpen] = useState<boolean>(false);
  const [pendingPaymentCourse, setPendingPaymentCourse] = useState<Course | null>(null);
  const [certificateModalOpen, setCertificateModalOpen] = useState<boolean>(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [registrationsModalOpen, setRegistrationsModalOpen] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => { setStored('users', users); }, [users]);
  useEffect(() => { setStored('currentUser', currentUser); }, [currentUser]);
  useEffect(() => { setStored('courses', courses); }, [courses]);
  useEffect(() => { setStored('enrollments', enrollments); }, [enrollments]);
  useEffect(() => { setStored('registrations', registrations); }, [registrations]);
  useEffect(() => { setStored('payments', payments); }, [payments]);
  useEffect(() => { setStored('certificates', certificates); }, [certificates]);
  useEffect(() => { setStored('announcements', announcements); }, [announcements]);
  useEffect(() => { setStored('submissions', submissions); }, [submissions]);
  useEffect(() => { setStored('messages', messages); }, [messages]);
  useEffect(() => { setStored('settings', settings); }, [settings]);

  // Auth / Role switching
  const loginAsRole = (role: UserRole | 'guest') => {
    if (role === 'guest') {
      setCurrentUser(null);
      setActiveView('home');
      return;
    }
    const found = users.find(u => u.role === role);
    if (found) {
      setCurrentUser(found);
      if (role === 'student') setActiveView('student-dashboard');
      else if (role === 'trainer') setActiveView('trainer-dashboard');
      else if (role === 'admin') setActiveView('admin-dashboard');
    } else if (role === 'student') {
      setAuthModalTab('register');
      setAuthModalOpen(true);
    }
  };

  const loginUser = (email: string): boolean => {
    const trimmed = email.trim().toLowerCase();
    const found = users.find(u => u.email.toLowerCase() === trimmed);
    if (found) {
      setCurrentUser(found);
      if (found.role === 'student') setActiveView('student-dashboard');
      else if (found.role === 'trainer') setActiveView('trainer-dashboard');
      else if (found.role === 'admin') setActiveView('admin-dashboard');
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveView('home');
  };

  const registerStudent = (data: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    gender?: string;
    courseId: string;
    itLevel: any;
    preferredFormat: any;
    availability: string;
    password?: string;
  }) => {
    // Check duplicate
    const existing = users.find(u => u.email.toLowerCase() === data.email.trim().toLowerCase());
    const course = courses.find(c => c.id === data.courseId);

    const newStudentId = `u-student-${Date.now()}`;
    const newUser: User = {
      id: newStudentId,
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      city: data.city,
      role: 'student',
      enrolledCourseIds: [data.courseId],
      createdAt: new Date().toISOString().split('T')[0],
      status: 'active'
    };

    const newRegistration: RegistrationRequest = {
      id: `reg-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      city: data.city,
      gender: data.gender,
      courseId: data.courseId,
      courseTitle: course ? course.title : 'Formation PYE',
      itLevel: data.itLevel,
      preferredFormat: data.preferredFormat,
      availability: data.availability,
      createdAt: new Date().toISOString(),
      status: 'accepted'
    };

    const newEnrollment: Enrollment = {
      id: `enr-${Date.now()}`,
      studentId: newStudentId,
      courseId: data.courseId,
      enrolledAt: new Date().toISOString().split('T')[0],
      progressPercent: 0,
      completedLessonIds: [],
      status: 'active'
    };

    if (!existing) {
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
    } else {
      setCurrentUser(existing);
    }

    setRegistrations(prev => [newRegistration, ...prev]);
    setEnrollments(prev => [...prev, newEnrollment]);
    setRegistrationsModalOpen(true);
    setActiveView('student-dashboard');

    return { success: true, message: 'Inscription réussie ! Bienvenue chez PYE – COMPUTER SCIENCE.' };
  };

  const enrollInCourse = (courseId: string, studentId?: string) => {
    const sId = studentId || currentUser?.id;
    if (!sId) return;

    // Check if already enrolled
    const exists = enrollments.some(e => e.studentId === sId && e.courseId === courseId);
    if (!exists) {
      const newEnrollment: Enrollment = {
        id: `enr-${Date.now()}`,
        studentId: sId,
        courseId,
        enrolledAt: new Date().toISOString().split('T')[0],
        progressPercent: 0,
        completedLessonIds: [],
        status: 'active'
      };
      setEnrollments(prev => [...prev, newEnrollment]);

      // update user enrolled courses
      setUsers(prev => prev.map(u => {
        if (u.id === sId) {
          const list = u.enrolledCourseIds || [];
          return { ...u, enrolledCourseIds: Array.from(new Set([...list, courseId])) };
        }
        return u;
      }));

      if (currentUser && currentUser.id === sId) {
        const list = currentUser.enrolledCourseIds || [];
        setCurrentUser({ ...currentUser, enrolledCourseIds: Array.from(new Set([...list, courseId])) });
      }
    }
  };

  const updateLessonProgress = (courseId: string, lessonId: string, isCompleted: boolean) => {
    if (!currentUser) return;
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Total lessons in course
    let totalLessonsCount = 0;
    course.modules.forEach(m => {
      totalLessonsCount += m.lessons.length;
    });
    if (totalLessonsCount === 0) totalLessonsCount = 1;

    setEnrollments(prev => prev.map(enr => {
      if (enr.studentId === currentUser.id && enr.courseId === courseId) {
        let updatedCompleted = [...enr.completedLessonIds];
        if (isCompleted && !updatedCompleted.includes(lessonId)) {
          updatedCompleted.push(lessonId);
        } else if (!isCompleted && updatedCompleted.includes(lessonId)) {
          updatedCompleted = updatedCompleted.filter(id => id !== lessonId);
        }
        const percent = Math.min(100, Math.round((updatedCompleted.length / totalLessonsCount) * 100));
        return {
          ...enr,
          completedLessonIds: updatedCompleted,
          progressPercent: percent,
          status: percent === 100 ? 'completed' : 'active',
          lastAccessedLessonId: lessonId
        };
      }
      return enr;
    }));
  };

  const submitQuizScore = (courseId: string, quizId: string, scorePercent: number) => {
    if (!currentUser) return;
    // Auto-mark lesson as completed if score >= passingScore
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    let targetLessonId: string | null = null;
    course.modules.forEach(m => {
      m.lessons.forEach(l => {
        if (l.quiz && l.quiz.id === quizId) {
          targetLessonId = l.id;
        }
      });
    });

    if (targetLessonId && scorePercent >= 70) {
      updateLessonProgress(courseId, targetLessonId, true);
    }
  };

  const submitExerciseWork = (courseId: string, lessonId: string, exerciseId: string, content: string) => {
    if (!currentUser) return;
    const newSubmission: ExerciseSubmission = {
      id: `sub-${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      courseId,
      lessonId,
      exerciseId,
      submittedAt: new Date().toISOString(),
      fileOrText: content,
      status: 'pending',
      maxScore: 20
    };
    setSubmissions(prev => [newSubmission, ...prev]);
    updateLessonProgress(courseId, lessonId, true);
  };

  const gradeStudentSubmission = (submissionId: string, score: number, feedback: string) => {
    setSubmissions(prev => prev.map(sub => {
      if (sub.id === submissionId) {
        return {
          ...sub,
          status: 'graded',
          score,
          trainerFeedback: feedback,
          gradedBy: currentUser?.name || 'Formateur PYE',
          gradedAt: new Date().toISOString()
        };
      }
      return sub;
    }));
  };

  const addCourse = (newCourse: Course) => {
    setCourses(prev => [newCourse, ...prev]);
  };

  const updateCourse = (courseId: string, updates: Partial<Course>) => {
    setCourses(prev => prev.map(c => c.id === courseId ? { ...c, ...updates } : c));
  };

  const deleteCourse = (courseId: string) => {
    setCourses(prev => prev.filter(c => c.id !== courseId));
  };

  const addLessonToCourse = (courseId: string, moduleId: string, lesson: Lesson) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const updatedModules = c.modules.map(m => {
          if (m.id === moduleId) {
            return { ...m, lessons: [...m.lessons, lesson] };
          }
          return m;
        });
        return { ...c, modules: updatedModules };
      }
      return c;
    }));
  };

  const updateRegistrationStatus = (regId: string, status: 'accepted' | 'rejected') => {
    setRegistrations(prev => prev.map(r => r.id === regId ? { ...r, status } : r));
  };

  const processPayment = (data: Omit<Payment, 'id' | 'orderNumber' | 'createdAt' | 'status'>): Payment => {
    const orderNumber = `PYE-PAY-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment: Payment = {
      ...data,
      id: `pay-${Date.now()}`,
      orderNumber,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      confirmedAt: new Date().toISOString()
    };
    setPayments(prev => [newPayment, ...prev]);
    enrollInCourse(data.courseId, data.studentId);
    return newPayment;
  };

  const updatePaymentStatus = (paymentId: string, status: Payment['status']) => {
    setPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        return {
          ...p,
          status,
          confirmedAt: status === 'confirmed' ? new Date().toISOString() : p.confirmedAt
        };
      }
      return p;
    }));
  };

  const issueCertificateForStudent = (studentId: string, courseId: string, honors?: string): Certificate => {
    const student = users.find(u => u.id === studentId);
    const course = courses.find(c => c.id === courseId);
    const certNum = `PYE-${new Date().getFullYear()}-CS-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCert: Certificate = {
      id: `cert-${Date.now()}`,
      certificateNumber: certNum,
      studentId,
      studentName: student ? student.name : 'Étudiant PYE',
      courseId,
      courseTitle: course ? course.title : 'Formation en Informatique',
      durationHours: course ? course.hoursTotal : 45,
      issueDate: new Date().toISOString().split('T')[0],
      authorizedBy: 'Alain Maboko',
      authorizedRole: 'Directeur Général PYE – COMPUTER SCIENCE',
      verificationHash: Math.random().toString(36).substring(2, 12),
      isVerified: true,
      honors: honors || 'Avec Félicitations du Jury PYE'
    };
    setCertificates(prev => [newCert, ...prev]);
    return newCert;
  };

  const verifyCertificate = (code: string): Certificate | null => {
    const clean = code.trim().toUpperCase();
    const found = certificates.find(c => c.certificateNumber.toUpperCase() === clean);
    return found || null;
  };

  const addAnnouncement = (data: Omit<CourseAnnouncement, 'id' | 'publishedAt'>) => {
    const newAnn: CourseAnnouncement = {
      ...data,
      id: `ann-${Date.now()}`,
      publishedAt: new Date().toISOString().split('T')[0]
    };
    setAnnouncements(prev => [newAnn, ...prev]);
  };

  const sendMessage = (msg: Omit<Message, 'id' | 'sentAt' | 'read'>) => {
    const newMsg: Message = {
      ...msg,
      id: `msg-${Date.now()}`,
      sentAt: new Date().toISOString(),
      read: false
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const updateSettings = (updates: Partial<CenterSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const updateUserProfile = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updates } : u));
    if (currentUser && currentUser.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const resetAllData = () => {
    localStorage.clear();
    setUsers(initialUsers);
    setCurrentUser(initialUsers[0]);
    setCourses(initialCourses);
    setEnrollments(initialEnrollments);
    setRegistrations(initialRegistrations);
    setPayments(initialPayments);
    setCertificates(initialCertificates);
    setAnnouncements(initialAnnouncements);
    setSubmissions(initialSubmissions);
    setMessages(initialMessages);
    setSettings(initialSettings);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        courses,
        enrollments,
        registrations,
        payments,
        certificates,
        announcements,
        submissions,
        messages,
        settings,
        news,
        faqs,
        activeView,
        setActiveView,
        selectedCourseId,
        setSelectedCourseId,
        authModalOpen,
        setAuthModalOpen,
        authModalTab,
        setAuthModalTab,
        paymentModalOpen,
        setPaymentModalOpen,
        pendingPaymentCourse,
        setPendingPaymentCourse,
        certificateModalOpen,
        setCertificateModalOpen,
        selectedCertificate,
        setSelectedCertificate,
        registrationsModalOpen,
        setRegistrationsModalOpen,
        loginAsRole,
        loginUser,
        logout,
        registerStudent,
        enrollInCourse,
        updateLessonProgress,
        submitQuizScore,
        submitExerciseWork,
        gradeStudentSubmission,
        addCourse,
        updateCourse,
        deleteCourse,
        addLessonToCourse,
        updateRegistrationStatus,
        processPayment,
        updatePaymentStatus,
        issueCertificateForStudent,
        verifyCertificate,
        addAnnouncement,
        sendMessage,
        updateSettings,
        updateUserProfile,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
