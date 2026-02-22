// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'principal' | 'teacher' | 'staff';
  avatar?: string;
  schoolId: string;
  permissions: string[];
  lastLogin: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// Student Types
export interface Student {
  id: string;
  udisePen: string;
  apaarId?: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  class: string;
  section: string;
  rollNumber: string;
  admissionDate: string;
  aadhaarHash?: string;
  category: 'general' | 'sc' | 'st' | 'obc' | 'ews';
  religion: string;
  motherTongue: string;
  bloodGroup?: string;
  nationality: string;
  address: Address;
  contact: ContactInfo;
  guardian: GuardianInfo;
  academicHistory: AcademicRecord[];
  credits: CreditRecord[];
  documents: Document[];
  status: 'active' | 'inactive' | 'transferred' | 'alumni';
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  country: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  emergencyContact?: string;
}

export interface GuardianInfo {
  father?: ParentInfo;
  mother?: ParentInfo;
  guardian?: ParentInfo;
}

export interface ParentInfo {
  name: string;
  occupation?: string;
  education?: string;
  phone?: string;
  email?: string;
  annualIncome?: number;
}

export interface AcademicRecord {
  year: string;
  class: string;
  section: string;
  rollNumber: string;
  result: 'pass' | 'fail' | 'promoted';
  percentage?: number;
  grade?: string;
  attendance: number;
  subjects: SubjectMark[];
}

export interface SubjectMark {
  subject: string;
  theoryMarks: number;
  practicalMarks: number;
  totalMarks: number;
  grade: string;
}

// Credit Types (NCrF)
export interface CreditRecord {
  id: string;
  studentId: string;
  apaarId: string;
  academicYear: string;
  credits: {
    academic: number;
    vocational: number;
    experiential: number;
    total: number;
  };
  breakdown: CreditBreakdown[];
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  submittedAt?: string;
  approvedAt?: string;
}

export interface CreditBreakdown {
  category: 'academic' | 'vocational' | 'experiential' | 'co-curricular';
  subject: string;
  credits: number;
  hours: number;
  level: 'basic' | 'intermediate' | 'advanced';
  description: string;
}

// APAAR Types
export interface ApaarEntry {
  id: string;
  studentId: string;
  udisePen: string;
  studentName: string;
  class: string;
  section: string;
  apaarId?: string;
  status: 'pending' | 'entered' | 'validated' | 'submitted' | 'verified';
  enteredBy?: string;
  enteredAt?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  validationErrors?: string[];
  governmentRef?: string;
}

// Document Types
export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'xml' | 'csv' | 'image';
  category: 'academic' | 'identity' | 'certificate' | 'compliance';
  size: number;
  url: string;
  uploadedAt: string;
  uploadedBy: string;
  metadata?: Record<string, unknown>;
}

// Compliance Types
export interface ComplianceReport {
  id: string;
  name: string;
  type: 'udise' | 'apaar' | 'ncrf' | 'diksha' | 'cbse' | 'vsk';
  format: 'xml' | 'csv' | 'pdf' | 'json';
  description: string;
  status: 'pending' | 'generating' | 'ready' | 'submitted';
  generatedAt?: string;
  submittedAt?: string;
  fileUrl?: string;
  fileSize?: number;
  recordCount?: number;
  governmentRef?: string;
  submittedBy?: string;
}

// Dashboard Types
export interface DashboardStats {
  totalStudents: number;
  apaarLinked: number;
  apaarPending: number;
  complianceScore: number;
  pendingActions: number;
  totalCredits: number;
  monthlyEnrollments: { month: string; count: number }[];
  creditDistribution: { category: string; credits: number }[];
  recentActivities: Activity[];
}

export interface Activity {
  id: string;
  type: 'student_added' | 'apaar_entered' | 'report_generated' | 'credit_updated' | 'user_login';
  description: string;
  user: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

// School Types
export interface School {
  id: string;
  udiseCode: string;
  name: string;
  address: Address;
  contact: ContactInfo;
  board: 'CBSE' | 'ICSE' | 'State' | 'IB';
  type: 'government' | 'private' | 'aided';
  category: 'primary' | 'secondary' | 'higher_secondary' | 'composite';
  management: string;
  yearOfEstablishment: number;
  totalStudents: number;
  totalTeachers: number;
}

// Filter Types
export interface StudentFilter {
  search?: string;
  class?: string;
  section?: string;
  status?: string;
  apaarStatus?: string;
  category?: string;
  gender?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Navigation Types
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
  permissions?: string[];
  children?: NavItem[];
}

// ==================== PREMIUM SAAS FEATURES ====================

// AI & ML Features
export interface AIInsight {
  id: string;
  type: 'prediction' | 'anomaly' | 'recommendation' | 'sentiment';
  title: string;
  description: string;
  confidence: number;
  category: 'academic' | 'behavioral' | 'financial' | 'operational';
  relatedStudents?: string[];
  actionable: boolean;
  suggestedActions?: string[];
  createdAt: string;
}

export interface PredictiveAnalytics {
  studentId: string;
  dropoutRisk: { score: number; factors: string[] };
  performancePrediction: { expectedGrade: string; confidence: number };
  careerRecommendations: CareerRecommendation[];
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
  strengths: string[];
  areasForImprovement: string[];
}

export interface CareerRecommendation {
  field: string;
  matchScore: number;
  requiredSkills: string[];
  relevantCourses: string[];
  careerPath: string[];
  marketDemand: 'high' | 'medium' | 'low';
  avgSalary: string;
}

// Fee Management
export interface FeeStructure {
  id: string;
  class: string;
  academicYear: string;
  components: FeeComponent[];
  totalAmount: number;
  dueDate: string;
  lateFeePercentage: number;
  createdAt: string;
}

export interface FeeComponent {
  name: string;
  amount: number;
  isOptional: boolean;
  description?: string;
}

export interface FeePayment {
  id: string;
  studentId: string;
  feeStructureId: string;
  amount: number;
  paidAmount: number;
  balance: number;
  status: 'pending' | 'partial' | 'paid' | 'overdue' | 'waived';
  installments: Installment[];
  paymentMethod?: 'cash' | 'card' | 'upi' | 'netbanking' | 'cheque';
  transactionId?: string;
  paidAt?: string;
  dueDate: string;
  remarks?: string;
}

export interface Installment {
  id: string;
  amount: number;
  dueDate: string;
  paidAmount: number;
  status: 'pending' | 'paid' | 'overdue';
  paidAt?: string;
  transactionId?: string;
}

// Hostel Management
export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  joiningDate: string;
  status: 'active' | 'inactive';
}

export interface Hostel {
  id: string;
  name: string;
  type: 'boys' | 'girls' | 'co-ed';
  address: string;
  warden: Staff;
  totalRooms: number;
  occupiedRooms: number;
  facilities: string[];
  rules?: string;
}

export interface HostelRoom {
  id: string;
  hostelId: string;
  roomNumber: string;
  floor: number;
  capacity: number;
  occupied: number;
  roomType: 'single' | 'double' | 'triple' | 'dormitory';
  facilities: string[];
  rent: number;
  status: 'available' | 'full' | 'maintenance';
}

export interface HostelAllocation {
  id: string;
  studentId: string;
  roomId: string;
  bedNumber: number;
  fromDate: string;
  toDate?: string;
  rent: number;
  deposit: number;
  status: 'active' | 'vacated';
}

// Communication Hub
export interface Message {
  id: string;
  type: 'sms' | 'email' | 'push' | 'whatsapp';
  recipients: string[];
  subject?: string;
  content: string;
  attachments?: Attachment[];
  scheduledAt?: string;
  sentAt?: string;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  sentBy: string;
  category: 'general' | 'attendance' | 'fee' | 'exam' | 'event' | 'emergency';
  readReceipts?: { recipientId: string; readAt: string }[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
}

export interface ChatThread {
  id: string;
  participants: string[];
  type: 'individual' | 'group';
  name?: string;
  lastMessage?: ChatMessage;
  unreadCount: number;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  content: string;
  attachments?: Attachment[];
  sentAt: string;
  readBy: string[];
  replyTo?: string;
}

// Multi-School Management
export interface SchoolGroup {
  id: string;
  name: string;
  logo?: string;
  adminId: string;
  schools: School[];
  totalStudents: number;
  totalStaff: number;
  billingPlan: 'basic' | 'pro' | 'enterprise';
  billingCycle: 'monthly' | 'yearly';
  createdAt: string;
}

export interface FranchiseConfig {
  groupId: string;
  centralDataSharing: {
    students: boolean;
    staff: boolean;
    finances: boolean;
    inventory: boolean;
  };
  branding: {
    logo: string;
    primaryColor: string;
    secondaryColor: string;
    customDomain?: string;
  };
  permissions: {
    canAddSchools: boolean;
    canRemoveSchools: boolean;
    canViewConsolidatedReports: boolean;
  };
}

// Gamification
export interface GamificationProfile {
  studentId: string;
  level: number;
  xp: number;
  totalXP: number;
  badges: Badge[];
  achievements: Achievement[];
  leaderboardRank: number;
  streak: { current: number; longest: number };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'academic' | 'attendance' | 'behavior' | 'participation' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  target: number;
  progress: number;
  reward: number;
  completed: boolean;
  completedAt?: string;
}

export interface LeaderboardEntry {
  studentId: string;
  studentName: string;
  class: string;
  avatar?: string;
  totalXP: number;
  badges: number;
  rank: number;
}

// Audit Report Types
export interface AuditReport {
  id: string;
  type: 'internal' | 'external' | 'statutory' | 'cbse' | 'tax';
  title: string;
  description: string;
  status: 'draft' | 'in_progress' | 'under_review' | 'completed' | 'submitted';
  period: { start: string; end: string };
  auditor?: string;
  auditorContact?: string;
  findings: AuditFinding[];
  recommendations: AuditRecommendation[];
  documents: AuditDocument[];
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  dueDate: string;
}

export interface AuditFinding {
  id: string;
  category: 'compliance' | 'financial' | 'operational' | 'academic' | 'infrastructure';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'accepted';
  assignedTo?: string;
  dueDate?: string;
  createdAt: string;
  resolvedAt?: string;
  attachments?: string[];
}

export interface AuditRecommendation {
  id: string;
  findingId: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'implemented' | 'rejected';
  implementedAt?: string;
  implementedBy?: string;
}

export interface AuditDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
  uploadedBy: string;
  size: number;
}

// GST Compliance Types
export interface GSTCompliance {
  id: string;
  gstin: string;
  businessName: string;
  returnType: 'GSTR1' | 'GSTR3B' | 'GSTR9' | 'GSTR9C';
  period: string;
  dueDate: string;
  filingDate?: string;
  status: 'pending' | 'filed' | 'late' | 'overdue';
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  lateFees?: number;
  interest?: number;
  reconciliationStatus: 'matched' | 'mismatch' | 'pending';
  mismatches?: GSTMismatch[];
  documents: GSTDocument[];
}

export interface GSTMismatch {
  id: string;
  type: 'gstr2a' | 'gstr2b' | 'itm';
  description: string;
  amount: number;
  status: 'open' | 'resolved';
  action?: string;
}

export interface GSTDocument {
  id: string;
  type: 'invoice' | 'receipt' | 'credit_note' | 'debit_note' | 'other';
  number: string;
  date: string;
  amount: number;
  gstAmount: number;
  vendor?: string;
  url?: string;
}

export interface GSTSummary {
  totalOutputTax: number;
  totalInputTax: number;
  netTaxLiability: number;
  totalCollections: number;
  exemptedCollections: number;
  taxableCollections: number;
  monthlyData: GSTMonthlyData[];
}

export interface GSTMonthlyData {
  month: string;
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  status: 'filed' | 'pending' | 'overdue';
  trend: 'up' | 'down' | 'stable';
}

// Mental Health & Wellness
export interface WellnessCheck {
  id: string;
  studentId: string;
  date: string;
  mood: 'excellent' | 'good' | 'neutral' | 'low' | 'distressed';
  stressLevel: number;
  sleepHours: number;
  energyLevel: number;
  notes?: string;
  flags?: string[];
}

export interface CounselingSession {
  id: string;
  studentId: string;
  counselorId: string;
  scheduledAt: string;
  duration: number;
  type: 'academic' | 'career' | 'personal' | 'behavioral';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
  followUp?: string;
}

export interface MentalHealthAlert {
  id: string;
  studentId: string;
  type: 'attendance_drop' | 'grade_drop' | 'behavior_change' | 'self_reported';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  detectedAt: string;
  status: 'open' | 'in_review' | 'addressed' | 'resolved';
  assignedTo?: string;
}

// Blockchain Certificates
export interface BlockchainCertificate {
  id: string;
  studentId: string;
  type: 'degree' | 'transcript' | 'achievement' | 'co_curricular';
  title: string;
  issuedAt: string;
  issuedBy: string;
  blockchainTxHash: string;
  ipfsHash: string;
  metadata: {
    studentName: string;
    course: string;
    grade?: string;
    year: number;
  };
  verificationUrl: string;
  qrCode: string;
}

// Advanced Analytics
export interface AnalyticsDashboard {
  id: string;
  name: string;
  widgets: AnalyticsWidget[];
  dateRange: { from: string; to: string };
  refreshInterval: number;
  createdBy: string;
}

export interface AnalyticsWidget {
  id: string;
  type: 'chart' | 'stat' | 'table' | 'heatmap' | 'gauge';
  title: string;
  dataSource: string;
  config: Record<string, unknown>;
  position: { x: number; y: number; w: number; h: number };
}

// Video Conferencing
export interface VirtualClass {
  id: string;
  title: string;
  description?: string;
  teacherId: string;
  class: string;
  section: string;
  subject: string;
  scheduledAt: string;
  duration: number;
  meetingUrl: string;
  recordingUrl?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  attendees: string[];
  maxParticipants: number;
}

// Role-Based Access Control
export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  schoolId: string;
  isDefault: boolean;
}

export interface Permission {
  id: string;
  module: string;
  action: 'view' | 'create' | 'edit' | 'delete' | 'export' | 'approve';
  conditions?: Record<string, unknown>;
}

// ==================== GOVERNMENT REPORTING & COMPLIANCE ====================

export interface GovernmentReport {
  id: string;
  type: 'udise' | 'apaar' | 'ncrf' | 'rte' | 'teacher' | 'infrastructure' | 'examination' | 'financial' |
        'middaymeal' | 'pmshri' | 'samagrashiksha' | 'atal' | 'digitalindia' | 'kgbv' | 'inclusive' | 'nipun' | 'vocational' | 'swachh';
  name: string;
  description: string;
  status: 'draft' | 'generated' | 'submitted' | 'approved' | 'rejected';
  frequency: 'monthly' | 'quarterly' | 'half_yearly' | 'annual' | 'on_demand';
  academicYear: string;
  dueDate: string;
  submittedAt?: string;
  submittedBy?: string;
  acknowledgementNumber?: string;
  fileUrl?: string;
  data: unknown;
  validationErrors?: ValidationError[];
  createdAt: string;
  updatedAt: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
  severity: 'error' | 'warning';
}

// UDISE+ Reports
export interface UDISEReport {
  udiseCode: string;
  schoolName: string;
  academicYear: string;
  basicProfile: {
    schoolCategory: string;
    schoolManagement: string;
    yearOfEstablishment: number;
    recognitionStatus: string;
    affiliationBoard: string;
  };
  infrastructure: {
    totalRooms: number;
    classrooms: number;
    labs: number;
    library: boolean;
    computerLab: boolean;
    internetFacility: boolean;
    drinkingWater: boolean;
    electricity: boolean;
    playground: boolean;
    boundaryWall: boolean;
  };
  enrollment: {
    boys: number;
    girls: number;
    total: number;
    byCategory: Record<string, number>;
    byClass: Record<string, number>;
  };
  teachers: {
    total: number;
    male: number;
    female: number;
    qualified: number;
    trained: number;
  };
  submittedAt?: string;
  status: 'draft' | 'submitted' | 'verified';
}

// APAAR ID Reports
export interface APAARReport {
  academicYear: string;
  totalStudents: number;
  apaarGenerated: number;
  apaarPending: number;
  byClass: Record<string, { total: number; generated: number; pending: number }>;
  pendingList: {
    studentId: string;
    name: string;
    class: string;
    reason: 'aadhaar_missing' | 'parent_consent_pending' | 'data_incomplete';
  }[];
  generatedAt: string;
  submittedAt?: string;
}

// NCrF Credit Reports
export interface NCrFReport {
  academicYear: string;
  totalStudents: number;
  totalCreditsAccumulated: number;
  averageCreditsPerStudent: number;
  byGrade: Record<string, { students: number; avgCredits: number; totalCredits: number }>;
  bySubject: Record<string, { totalCredits: number; students: number }>;
  studentsAtRisk: {
    studentId: string;
    name: string;
    class: string;
    creditsEarned: number;
    creditsRequired: number;
    deficiency: number;
  }[];
  generatedAt: string;
}

// RTE Compliance Reports
export interface RTEReport {
  academicYear: string;
  totalSeats: number;
  filledSeats: number;
  vacantSeats: number;
  admissionRate: number;
  byCategory: {
    sc: { allocated: number; filled: number };
    st: { allocated: number; filled: number };
    obc: { allocated: number; filled: number };
    ews: { allocated: number; filled: number };
  };
  applications: {
    received: number;
    approved: number;
    rejected: number;
    pending: number;
  };
  reimbursements: {
    claimed: number;
    received: number;
    pending: number;
  };
  complianceStatus: 'compliant' | 'partial' | 'non_compliant';
  issues: string[];
}

// Teacher Qualification Reports
export interface TeacherQualificationReport {
  academicYear: string;
  totalTeachers: number;
  qualifications: {
    phd: number;
    postGraduate: number;
    graduate: number;
    diploma: number;
    other: number;
  };
  professionalQualifications: {
    bed: number;
    med: number;
    ctetQualified: number;
    stateTetQualified: number;
    untrained: number;
  };
  bySubject: Record<string, number>;
  trainingNeeds: {
    teacherId: string;
    name: string;
    currentQualification: string;
    requiredTraining: string;
    deadline: string;
  }[];
}

// Infrastructure Reports
export interface InfrastructureReport {
  asOfDate: string;
  classrooms: {
    total: number;
    pucca: number;
    needRepair: number;
    underConstruction: number;
  };
  labs: {
    science: boolean;
    computer: boolean;
    math: boolean;
    language: boolean;
  };
  facilities: {
    library: boolean;
    playground: boolean;
    drinkingWater: boolean;
    electricity: boolean;
    internet: boolean;
    rampForDisabled: boolean;
    separateToilets: boolean;
    medicalCheckup: boolean;
    middayMealKitchen: boolean;
  };
  safety: {
    fireExtinguishers: number;
    cctvCameras: number;
    securityGuards: number;
    firstAidKit: boolean;
  };
  gaps: {
    facility: string;
    required: number;
    available: number;
    gap: number;
    estimatedCost: number;
  }[];
}

// Examination Results Reports
export interface ExaminationReport {
  academicYear: string;
  examType: 'mid_term' | 'final' | 'board' | 'entrance';
  class: string;
  totalStudents: number;
  appeared: number;
  passed: number;
  failed: number;
  passPercentage: number;
  divisionWise: {
    distinction: number;
    first: number;
    second: number;
    third: number;
  };
  subjectWise: Record<string, {
    appeared: number;
    passed: number;
    failed: number;
    highest: number;
    lowest: number;
    average: number;
  }>;
  topPerformers: {
    rank: number;
    studentId: string;
    name: string;
    percentage: number;
  }[];
  atRiskStudents: {
    studentId: string;
    name: string;
    marks: number;
    subjectsFailed: string[];
  }[];
}

// Financial Audit Reports
export interface FinancialReport {
  academicYear: string;
  period: 'monthly' | 'quarterly' | 'annual';
  income: {
    total: number;
    feeCollection: number;
    governmentGrants: number;
    donations: number;
    other: number;
  };
  expenditure: {
    total: number;
    salaries: number;
    infrastructure: number;
    maintenance: number;
    utilities: number;
    supplies: number;
    other: number;
  };
  balance: number;
  studentFeeDues: {
    totalDue: number;
    studentsCount: number;
    aboveOneYear: number;
  };
  scholarshipsDisbursed: {
    sc: number;
    st: number;
    obc: number;
    minority: number;
    ews: number;
  };
  auditStatus: 'pending' | 'completed' | 'objection';
  auditorRemarks?: string;
}

// Library Management Types
export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  publicationYear: number;
  category: string;
  subject: string;
  language: string;
  pages: number;
  price: number;
  quantity: number;
  available: number;
  shelfLocation: string;
  description?: string;
  coverImage?: string;
  status: 'available' | 'issued' | 'reserved' | 'lost' | 'damaged';
  addedAt: string;
  updatedAt: string;
}

export interface LibraryMember {
  id: string;
  userId: string;
  userType: 'student' | 'teacher' | 'staff';
  name: string;
  email: string;
  phone?: string;
  memberSince: string;
  expiryDate: string;
  maxBooks: number;
  currentIssues: number;
  totalIssues: number;
  finesDue: number;
  status: 'active' | 'suspended' | 'expired';
}

export interface BookIssue {
  id: string;
  bookId: string;
  memberId: string;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  fineAmount: number;
  finePaid: boolean;
  status: 'issued' | 'returned' | 'overdue';
  issuedBy: string;
  remarks?: string;
}

// Exam Management Types
export interface Examination {
  id: string;
  name: string;
  type: 'unit_test' | 'mid_term' | 'final' | 'quiz' | 'practical' | 'oral';
  academicYear: string;
  class: string;
  section?: string;
  subjects: ExamSubject[];
  startDate: string;
  endDate: string;
  resultPublishDate?: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'result_published';
  createdAt: string;
}

export interface ExamSubject {
  subjectId: string;
  subjectName: string;
  examDate: string;
  startTime: string;
  endTime: string;
  maxMarks: number;
  passingMarks: number;
  examHall?: string;
  invigilator?: string;
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  subjectResults: SubjectResult[];
  totalMarks: number;
  maxTotalMarks: number;
  percentage: number;
  grade: string;
  rank?: number;
  result: 'pass' | 'fail' | 'compartment';
  remarks?: string;
  publishedAt?: string;
}

export interface SubjectResult {
  subjectId: string;
  subjectName: string;
  theoryMarks: number;
  practicalMarks?: number;
  totalMarks: number;
  grade: string;
  isPass: boolean;
}

// Timetable Types
export interface Timetable {
  id: string;
  academicYear: string;
  class: string;
  section: string;
  effectiveFrom: string;
  effectiveTo: string;
  periods: Period[];
  workingDays: string[];
  status: 'draft' | 'active' | 'archived';
  createdAt: string;
}

export interface Period {
  id: string;
  day: string;
  periodNumber: number;
  startTime: string;
  endTime: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  roomNumber?: string;
  isBreak?: boolean;
  breakType?: 'short' | 'lunch';
}

// Transport Management Types
export interface TransportRoute {
  id: string;
  routeName: string;
  routeNumber: string;
  startPoint: string;
  endPoint: string;
  totalDistance: number;
  stops: RouteStop[];
  monthlyFee: number;
  status: 'active' | 'inactive';
}

export interface RouteStop {
  id: string;
  stopName: string;
  stopOrder: number;
  arrivalTime: string;
  departureTime: string;
}

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  vehicleType: 'bus' | 'van' | 'car';
  capacity: number;
  model: string;
  registrationDate: string;
  insuranceExpiry: string;
  fitnessExpiry: string;
  assignedRoute?: string;
  driverName?: string;
  driverContact?: string;
  status: 'active' | 'maintenance' | 'retired';
}

export interface TransportAllocation {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  routeId: string;
  pickupStop: string;
  dropStop: string;
  monthlyFee: number;
  effectiveDate: string;
  status: 'active' | 'inactive';
}

// HR & Payroll Types
export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  department: string;
  designation: string;
  qualification: string;
  joiningDate: string;
  employmentType: 'full_time' | 'part_time' | 'contract';
  basicSalary: number;
  address: Address;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  documents: Document[];
  status: 'active' | 'inactive' | 'on_leave' | 'terminated';
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  status: 'present' | 'absent' | 'half_day' | 'leave' | 'holiday';
  checkIn?: string;
  checkOut?: string;
  workHours?: number;
  remarks?: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  basicSalary: number;
  allowances: {
    hra: number;
    da: number;
    ta: number;
    medical: number;
    other: number;
  };
  deductions: {
    pf: number;
    tds: number;
    esi?: number;
    loan?: number;
    other: number;
  };
  grossSalary: number;
  netSalary: number;
  paymentStatus: 'pending' | 'processed' | 'paid';
  paymentDate?: string;
  paymentMode?: 'bank_transfer' | 'cash' | 'cheque';
}

export interface LeaveApplication {
  id: string;
  employeeId: string;
  leaveType: 'casual' | 'sick' | 'earned' | 'maternity' | 'paternity' | 'unpaid';
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  remarks?: string;
}

// Notice Board Types
export interface Notice {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'academic' | 'exam' | 'event' | 'holiday' | 'urgent';
  priority: 'low' | 'medium' | 'high';
  targetAudience: ('all' | 'students' | 'teachers' | 'parents' | 'staff')[];
  attachments?: string[];
  publishedBy: string;
  publishedAt: string;
  expiryDate?: string;
  isPinned: boolean;
  views: number;
  status: 'draft' | 'published' | 'archived';
}

// Parent Portal Types
export interface ParentProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  occupation?: string;
  address: Address;
  children: ParentChild[];
  notificationPreferences: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

export interface ParentChild {
  studentId: string;
  name: string;
  class: string;
  rollNumber: string;
  relation: 'father' | 'mother' | 'guardian';
}

export interface TeacherRemark {
  id: string;
  studentId: string;
  teacherId: string;
  teacherName: string;
  remarkType: 'academic' | 'behavioral' | 'attendance' | 'general';
  remark: string;
  date: string;
  isVisibleToParent: boolean;
}

// Advanced Reporting Types
export interface ReportTemplate {
  id: string;
  name: string;
  description?: string;
  category: 'academic' | 'financial' | 'attendance' | 'admission' | 'custom';
  query: string;
  parameters: ReportParameter[];
  columns: ReportColumn[];
  filters?: ReportFilter[];
  createdBy: string;
  createdAt: string;
  lastRun?: string;
}

export interface ReportParameter {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select';
  label: string;
  required: boolean;
  defaultValue?: string;
  options?: string[];
}

export interface ReportColumn {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'currency' | 'percentage';
  format?: string;
  sortable: boolean;
  visible: boolean;
}

export interface ReportFilter {
  field: string;
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'between' | 'in';
  value: string | number | string[];
}

export interface ScheduledReport {
  id: string;
  templateId: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  dayOfWeek?: number;
  dayOfMonth?: number;
  recipients: string[];
  format: 'pdf' | 'excel' | 'csv';
  lastSent?: string;
  nextRun: string;
  isActive: boolean;
}

// Analytics Dashboard Types
export interface AcademicAnalytics {
  overallPassPercentage: number;
  classWisePerformance: {
    class: string;
    passPercentage: number;
    avgPercentage: number;
    totalStudents: number;
  }[];
  subjectWisePerformance: {
    subject: string;
    avgMarks: number;
    highestMarks: number;
    lowestMarks: number;
  }[];
  trendAnalysis: {
    month: string;
    avgAttendance: number;
    avgPerformance: number;
  }[];
}

export interface FinancialAnalytics {
  monthlyRevenue: {
    month: string;
    feeCollection: number;
    otherIncome: number;
    total: number;
  }[];
  expenseBreakdown: {
    category: string;
    amount: number;
    percentage: number;
  }[];
  feeCollectionRate: number;
  outstandingDues: {
    total: number;
    count: number;
    aging: {
      '0-30': number;
      '31-60': number;
      '61-90': number;
      '90+': number;
    };
  };
}

export interface AttendanceAnalytics {
  overallAttendance: number;
  classWiseAttendance: {
    class: string;
    attendance: number;
    present: number;
    absent: number;
  }[];
  monthlyTrend: {
    month: string;
    attendance: number;
  }[];
  frequentAbsentees: {
    studentId: string;
    name: string;
    class: string;
    absentDays: number;
  }[];
}

// Inventory Management Types
export interface InventoryItem {
  id: string;
  itemCode: string;
  name: string;
  category: string;
  subCategory?: string;
  description?: string;
  unit: string;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  supplier?: string;
  location?: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  lastUpdated: string;
}

export interface InventoryTransaction {
  id: string;
  itemId: string;
  type: 'in' | 'out';
  quantity: number;
  date: string;
  reference?: string;
  issuedTo?: string;
  issuedBy?: string;
  remarks?: string;
}

// Event Management Types
export interface SchoolEvent {
  id: string;
  title: string;
  description?: string;
  type: 'academic' | 'cultural' | 'sports' | 'holiday' | 'exam' | 'other';
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  venue?: string;
  organizer?: string;
  targetAudience: ('all' | 'students' | 'teachers' | 'parents')[];
  attachments?: string[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdBy: string;
  createdAt: string;
}

// ==================== NEW GOVERNMENT REPORTS (v2.0) ====================

// 12. Atal Tinkering Lab (ATL) Report
export interface AtalTinkeringLabReport {
  academicYear: string;
  labId: string;
  establishmentDate: string;
  infrastructure: {
    labArea: number;
    equipmentCount: number;
    '3dPrinters': number;
    'iotKits': number;
    roboticsKits: number;
    sensorsAvailable: string[];
  };
  mentors: {
    total: number;
    internal: number;
    external: number;
    trained: number;
  };
  studentParticipation: {
    totalEnrolled: number;
    activeStudents: number;
    projectsCompleted: number;
    innovationsSubmitted: number;
    atalMarathonsParticipated: number;
  };
  activities: {
    workshopsConducted: number;
    competitionsHeld: number;
    industryVisits: number;
    communityProjects: number;
  };
  funding: {
    totalGrant: number;
    utilized: number;
    balance: number;
    utilizationPercentage: number;
  };
  achievements: string[];
}

// 13. NIPUN Bharat Progress Report
export interface NIPUNBharatReport {
  academicYear: string;
  assessmentPeriod: string;
  foundationalLiteracy: {
    totalStudents: number;
    gradeLevel1: { assessed: number; achieved: number };
    gradeLevel2: { assessed: number; achieved: number };
    gradeLevel3: { assessed: number; achieved: number };
    gradeLevel4: { assessed: number; achieved: number };
    gradeLevel5: { assessed: number; achieved: number };
    overallAchievement: number;
  };
  foundationalNumeracy: {
    totalStudents: number;
    gradeLevel1: { assessed: number; achieved: number };
    gradeLevel2: { assessed: number; achieved: number };
    gradeLevel3: { assessed: number; achieved: number };
    gradeLevel4: { assessed: number; achieved: number };
    gradeLevel5: { assessed: number; achieved: number };
    overallAchievement: number;
  };
  teachersTrained: {
    totalTeachers: number;
    trained: number;
    flnCertified: number;
  };
  learningMaterials: {
    textbooksAvailable: boolean;
    supplementaryReaders: number;
    flnWorkbooks: number;
    digitalResources: boolean;
  };
  remedialSupport: {
    studentsIdentified: number;
    receivingSupport: number;
    progressShown: number;
  };
}

// 14. Kasturba Gandhi Balika Vidyalaya (KGBV) Report
export interface KGBVReport {
  academicYear: string;
  hostelId: string;
  location: {
    district: string;
    block: string;
    village: string;
  };
  enrollment: {
    totalCapacity: number;
    currentStrength: number;
    byClass: Record<string, number>;
    byCategory: {
      sc: number;
      st: number;
      obc: number;
      minority: number;
      ews: number;
    };
  };
  infrastructure: {
    hostelRooms: number;
    diningHall: boolean;
    kitchen: boolean;
    recreationalArea: boolean;
    computerLab: boolean;
    library: boolean;
  };
  staff: {
    warden: boolean;
    cooks: number;
    security: number;
    tutors: number;
    counselor: boolean;
  };
  facilities: {
    medicalCheckups: boolean;
    counseling: boolean;
    skillTraining: string[];
    sportsEquipment: boolean;
  };
  fundUtilization: {
    sanctioned: number;
    utilized: number;
    percentage: number;
  };
}

// 15. Inclusive Education (CWSN) Report
export interface InclusiveEducationReport {
  academicYear: string;
  totalCWSN: number;
  byDisabilityType: {
    visual: number;
    hearing: number;
    locomotor: number;
    intellectual: number;
    learning: number;
    multiple: number;
    other: number;
  };
  byClass: Record<string, number>;
  byGender: {
    male: number;
    female: number;
  };
  byCategory: {
    sc: number;
    st: number;
    obc: number;
    general: number;
    ews: number;
  };
  supportServices: {
    iepPrepared: number;
    assistiveDevices: number;
    resourceRoomSessions: number;
    specialEducators: number;
    therapists: number;
  };
  accessibility: {
    rampsAvailable: boolean;
    accessibleToilets: boolean;
    brailleBooks: number;
    audioMaterials: boolean;
    signLanguageSupport: boolean;
  };
  integration: {
    mainstreamedStudents: number;
    partialIntegration: number;
    specialClasses: number;
  };
  scholarships: {
    applied: number;
    approved: number;
    amountDisbursed: number;
  };
}

// 16. Vocational Education & Skill Report
export interface VocationalEducationReport {
  academicYear: string;
  coursesOffered: {
    courseId: string;
    name: string;
    sector: string;
    level: 'level1' | 'level2' | 'level3' | 'level4';
    maxStudents: number;
    enrolledStudents: number;
    nsqfCompliant: boolean;
  }[];
  totalEnrollment: number;
  byGender: {
    male: number;
    female: number;
  };
  infrastructure: {
    labsAvailable: number;
    equipmentStatus: 'adequate' | 'partial' | 'inadequate';
    industryPartnerships: number;
  };
  trainers: {
    total: number;
    certified: number;
    industryExperienced: number;
  };
  assessments: {
    internalAssessed: number;
    externalAssessed: number;
    passed: number;
    certificationRate: number;
  };
  placements: {
    internshipProvided: number;
    apprenticeshipEnrolled: number;
    jobPlacements: number;
    selfEmployed: number;
  };
  funding: {
    vocationalGrant: number;
    utilized: number;
    equipmentGrant: number;
  };
}

// 17. Digital India / ICT Infrastructure Report
export interface DigitalIndiaICTReport {
  academicYear: string;
  ictInfrastructure: {
    computerLab: boolean;
    totalComputers: number;
    studentComputerRatio: number;
    internetConnectivity: boolean;
    bandwidth: string;
    wifiEnabled: boolean;
    smartClassrooms: number;
  };
  digitalResources: {
    digitalBoards: number;
    projectors: number;
    printers: number;
    tabletsForStudents: number;
    diKshaAccess: boolean;
    swayamAccess: boolean;
  };
  studentDigitalLiteracy: {
    totalStudents: number;
    digitallyLiterate: number;
    percentage: number;
    byClass: Record<string, number>;
  };
  teacherDigitalSkills: {
    totalTeachers: number;
    ictTrained: number;
    usingDigitalTools: number;
    createdDigitalContent: number;
  };
  onlineLearning: {
    studentsWithDevices: number;
    studentsWithInternet: number;
    onlineClassesConducted: number;
    digitalContentAccessed: number;
  };
  maintenance: {
    annualMaintenanceContract: boolean;
    localSupportAvailable: boolean;
    lastUpgradeDate: string;
  };
  fundUtilization: {
    ictGrantReceived: number;
    utilized: number;
    pending: number;
  };
}

// 18. Swachh Vidyalaya Report
export interface SwachhVidyalayaReport {
  academicYear: string;
  assessmentDate: string;
  toiletFacilities: {
    totalToilets: number;
    functionalToilets: number;
    boysToilets: number;
    girlsToilets: number;
    cwsnFriendly: number;
    separateForStaff: boolean;
  };
  waterSupply: {
    sourceType: 'tap' | 'handpump' | 'well' | 'tanker' | 'other';
    drinkingWaterAvailable: boolean;
    waterQualityTested: boolean;
    purificationSystem: boolean;
  };
  hygienePractices: {
    handwashingStations: number;
    soapAvailable: boolean;
    menstrualHygieneManagement: boolean;
    incinerators: number;
    sanitaryPadDispensers: boolean;
  };
  maintenance: {
    dailyCleaning: boolean;
    maintenanceStaff: number;
    repairStatus: 'good' | 'fair' | 'poor';
  };
  behaviorChange: {
    hygieneEducationConducted: boolean;
    studentCouncilActive: boolean;
    competitionsHeld: number;
    communityParticipation: boolean;
  };
  wasteManagement: {
    wasteSegregation: boolean;
    dustbinsAvailable: number;
    wasteDisposalSystem: string;
    compostingFacility: boolean;
  };
  awards: {
    swachhVidyalayaPuraskar: boolean;
    districtRank?: number;
    stateRank?: number;
  };
}

// ==================== COMPLIANCE & CALENDAR TYPES ====================

export interface ComplianceDeadline {
  id: string;
  reportType: GovernmentReport['type'];
  reportName: string;
  authority: string;
  dueDate: string;
  frequency: 'monthly' | 'quarterly' | 'half_yearly' | 'annual';
  status: 'upcoming' | 'due_soon' | 'overdue' | 'submitted';
  penaltyAmount?: number;
  reminderDays: number[];
  lastReminderSent?: string;
  description: string;
}

export interface ComplianceScore {
  overall: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  breakdown: {
    governmentReports: number;
    auditCompliance: number;
    gstCompliance: number;
    teacherCompliance: number;
    infrastructureCompliance: number;
  };
  trend: {
    month: string;
    score: number;
  }[];
  recommendations: {
    category: string;
    issue: string;
    impact: string;
    action: string;
    priority: 'high' | 'medium' | 'low';
  }[];
  lastUpdated: string;
}

export interface InspectionDocumentPack {
  id: string;
  name: string;
  generatedAt: string;
  generatedBy: string;
  documents: {
    category: string;
    name: string;
    fileUrl: string;
    fileSize: number;
    generatedAt: string;
  }[];
  summary: {
    totalDocuments: number;
    totalSize: number;
    categories: string[];
  };
}

export interface AnnualReportSection {
  id: string;
  title: string;
  type: 'principal_message' | 'academic_highlights' | 'enrollment_stats' | 'teacher_achievements' | 
        'infrastructure' | 'government_schemes' | 'financial_summary' | 'future_goals';
  content?: string;
  data?: Record<string, unknown>;
  images?: string[];
  order: number;
}

export interface SchoolAnnualReport {
  id: string;
  academicYear: string;
  generatedAt: string;
  generatedBy: string;
  status: 'draft' | 'generated' | 'published';
  sections: AnnualReportSection[];
  branding: {
    schoolLogo?: string;
    coverImage?: string;
    primaryColor: string;
    secondaryColor: string;
  };
  statistics: {
    totalStudents: number;
    totalTeachers: number;
    passPercentage: number;
    achievements: string[];
  };
}
