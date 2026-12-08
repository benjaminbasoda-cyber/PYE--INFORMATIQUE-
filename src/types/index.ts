export type UserRole = 'student' | 'trainer' | 'admin';

export type CourseLevel = 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Tous niveaux';
export type CourseFormat = 'En ligne' | 'Présentiel' | 'Hybride';

export type CourseCategory =
  | 'Design Graphique'
  | 'Collecte et Traitement de Données'
  | 'Informatique générale'
  | 'Bureautique (Word, Excel, PowerPoint)'
  | 'Infographie et design graphique'
  | 'Adobe Photoshop et Illustrator'
  | 'Intelligence artificielle et outils IA'
  | 'Maintenance informatique'
  | 'Réseaux informatiques'
  | 'Cybersécurité'
  | 'Gestion de bases de données'
  | 'Marketing digital'
  | 'Création de sites web'
  | 'Initiation à l\'informatique';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  specialty?: string;
  enrolledCourseIds?: string[];
  createdAt: string;
  status: 'active' | 'inactive';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  passingScore: number; // e.g. 70 (%)
  questions: QuizQuestion[];
}

export interface Exercise {
  id: string;
  title: string;
  instructions: string;
  maxScore: number;
  starterCodeOrTemplate?: string;
  dueDate?: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  type: 'video' | 'pdf' | 'exercise' | 'quiz';
  videoUrl?: string;
  contentSummary: string;
  textContent?: string;
  pdfDownloadUrl?: string;
  pdfFileName?: string;
  exercise?: Exercise;
  quiz?: Quiz;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  category: CourseCategory;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  durationWeeks: number;
  hoursTotal: number;
  level: CourseLevel;
  format: CourseFormat;
  priceUSD: number;
  priceCDF: number;
  isPopular?: boolean;
  isPublished: boolean;
  startDate?: string;
  trainerId: string;
  trainerName: string;
  trainerRole?: string;
  trainerAvatar?: string;
  objectives: string[];
  skills: string[];
  prerequisites: string[];
  modules: Module[];
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledAt: string;
  progressPercent: number; // 0 - 100
  completedLessonIds: string[];
  status: 'active' | 'completed' | 'suspended';
  lastAccessedLessonId?: string;
}

export interface ExerciseSubmission {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  lessonId: string;
  exerciseId: string;
  content?: string; // Text answer or link
  fileOrText?: string;
  submittedAt: string;
  score?: number;
  grade?: number; // 0 - 20
  maxScore?: number;
  feedback?: string;
  trainerFeedback?: string;
  gradedBy?: string;
  status: 'pending' | 'graded';
}

export interface RegistrationRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  gender?: string;
  courseId: string;
  courseTitle: string;
  itLevel: CourseLevel;
  preferredFormat: CourseFormat;
  availability: string;
  paymentMethod?: 'airtel' | 'orange' | 'mpesa' | 'cash';
  paymentPhone?: string;
  transactionRef?: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
  notes?: string;
}

export type PaymentMethod = 'mpesa' | 'airtel' | 'orange' | 'cash' | 'card';

export interface Payment {
  id: string;
  orderNumber: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  amountUSD: number;
  amountCDF: number;
  method: PaymentMethod;
  phoneNumber?: string;
  transactionRef?: string;
  status: 'pending' | 'confirmed' | 'failed';
  createdAt: string;
  confirmedAt?: string;
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  durationHours: number;
  issueDate: string;
  authorizedBy: string;
  authorizedRole: string;
  verificationHash: string;
  isVerified: boolean;
  honors?: string;
}

export interface CourseAnnouncement {
  id: string;
  courseId?: string;
  courseTitle?: string;
  trainerId: string;
  trainerName: string;
  title: string;
  content: string;
  publishedAt: string;
  isImportant?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  recipientName: string;
  courseId?: string;
  content: string;
  sentAt: string;
  read: boolean;
}

export interface CenterSettings {
  name: string;
  slogan: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  whatsapp: string;
  openingHours: string;
  stats: {
    studentsTrained: number;
    successRate: number;
    certifiedGraduates: number;
    activeCourses: number;
    partnerCompanies: number;
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  publishedAt: string;
  author: string;
  category: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
