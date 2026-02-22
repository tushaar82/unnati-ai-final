import { useState, useCallback } from 'react';
import type {
  GovernmentReport,
  UDISEReport,
  APAARReport,
  NCrFReport,
  RTEReport,
  TeacherQualificationReport,
  InfrastructureReport,
  ExaminationReport,
  FinancialReport,
  AtalTinkeringLabReport,
  NIPUNBharatReport,
  KGBVReport,
  InclusiveEducationReport,
  VocationalEducationReport,
  DigitalIndiaICTReport,
  SwachhVidyalayaReport
} from '@/types';

// Mock Mid-Day Meal Report
const mockMidDayMealReport = {
  totalStudents: 2730,
  mealsServed: 145800,
  attendanceRate: 94.2,
  monthlyExpenditure: 245000,
  fundReceived: 2940000,
  fundUtilized: 2650000,
  cookingAgency: 'Self Managed',
  kitchenGarden: true,
  foodGrainsReceived: { rice: 5200, wheat: 0 },
  cookingCost: 5.45,
  menuCompliance: true,
  healthCheckups: true
};

// Mock PM SHRI Report
const mockPMShriReport = {
  schoolName: 'Delhi Public School',
  selectedYear: 2023,
  infrastructureScore: 92,
  academicScore: 88,
  extracurricularScore: 85,
  digitalInitiatives: ['Smart Classrooms', 'STEM Lab', 'Robotics', 'AI Learning'],
  fundReceived: 50000000,
  fundUtilized: 42500000,
  keyAchievements: ['100% Digital Board', 'Smart Campus', 'Solar Power'],
  mentoringSchools: 3
};

// Mock Samagra Shiksha Report
const mockSamagraShikshaReport = {
  elementaryStudents: 1280,
  secondaryStudents: 1450,
  teacherTrainingCount: 45,
  ictLabs: 4,
  vocationalCourses: 6,
  kgbvBeneficiaries: 0,
  inclusiveEducationStudents: 12,
  swachhToilets: { boys: 24, girls: 28 },
  annualBudget: 15000000,
  expenditure: 12850000,
  components: {
    access: 25,
    infrastructure: 30,
    quality: 25,
    equity: 10,
    governance: 10
  }
};

// Mock data for UDISE+ reports
const mockUDISEReport: UDISEReport = {
  udiseCode: '09010100101',
  schoolName: 'Delhi Public School',
  academicYear: '2025-26',
  basicProfile: {
    schoolCategory: 'Secondary',
    schoolManagement: 'Private',
    yearOfEstablishment: 1995,
    recognitionStatus: 'Recognized',
    affiliationBoard: 'CBSE'
  },
  infrastructure: {
    totalRooms: 45,
    classrooms: 35,
    labs: 6,
    library: true,
    computerLab: true,
    internetFacility: true,
    drinkingWater: true,
    electricity: true,
    playground: true,
    boundaryWall: true
  },
  enrollment: {
    boys: 1450,
    girls: 1280,
    total: 2730,
    byCategory: {
      general: 1200,
      sc: 350,
      st: 180,
      obc: 750,
      ews: 250
    },
    byClass: {
      '1': 220, '2': 210, '3': 215, '4': 218, '5': 220,
      '6': 225, '7': 228, '8': 230, '9': 235, '10': 240,
      '11': 260, '12': 229
    }
  },
  teachers: {
    total: 142,
    male: 58,
    female: 84,
    qualified: 138,
    trained: 135
  },
  status: 'draft'
};

// Mock APAAR Report
const mockAPAARReport: APAARReport = {
  academicYear: '2025-26',
  totalStudents: 2730,
  apaarGenerated: 2450,
  apaarPending: 280,
  byClass: {
    '1': { total: 220, generated: 180, pending: 40 },
    '2': { total: 210, generated: 195, pending: 15 },
    '3': { total: 215, generated: 205, pending: 10 },
    '4': { total: 218, generated: 210, pending: 8 },
    '5': { total: 220, generated: 215, pending: 5 },
    '6': { total: 225, generated: 220, pending: 5 },
    '7': { total: 228, generated: 225, pending: 3 },
    '8': { total: 230, generated: 228, pending: 2 },
    '9': { total: 235, generated: 230, pending: 5 },
    '10': { total: 240, generated: 235, pending: 5 },
    '11': { total: 260, generated: 250, pending: 10 },
    '12': { total: 229, generated: 227, pending: 2 }
  },
  pendingList: [
    { studentId: 'STU001', name: 'Rahul Kumar', class: '1-A', reason: 'aadhaar_missing' },
    { studentId: 'STU002', name: 'Priya Sharma', class: '1-B', reason: 'parent_consent_pending' },
    { studentId: 'STU003', name: 'Amit Singh', class: '11-A', reason: 'data_incomplete' }
  ],
  generatedAt: '2025-01-15T10:00:00Z'
};

// Mock NCrF Report
const mockNCrFReport: NCrFReport = {
  academicYear: '2025-26',
  totalStudents: 2730,
  totalCreditsAccumulated: 45680,
  averageCreditsPerStudent: 16.7,
  byGrade: {
    'A': { students: 420, avgCredits: 22, totalCredits: 9240 },
    'B': { students: 850, avgCredits: 18, totalCredits: 15300 },
    'C': { students: 980, avgCredits: 15, totalCredits: 14700 },
    'D': { students: 480, avgCredits: 13, totalCredits: 6240 }
  },
  bySubject: {
    'Mathematics': { totalCredits: 8200, students: 1200 },
    'Science': { totalCredits: 7800, students: 1150 },
    'English': { totalCredits: 9100, students: 1300 },
    'Social Science': { totalCredits: 7200, students: 1100 },
    'Hindi': { totalCredits: 6500, students: 1000 },
    'Computer Science': { totalCredits: 4200, students: 600 }
  },
  studentsAtRisk: [
    { studentId: 'STU101', name: 'Vikram Patel', class: '9-A', creditsEarned: 8, creditsRequired: 16, deficiency: 8 },
    { studentId: 'STU102', name: 'Neha Gupta', class: '10-B', creditsEarned: 12, creditsRequired: 20, deficiency: 8 },
    { studentId: 'STU103', name: 'Rohan Verma', class: '11-A', creditsEarned: 10, creditsRequired: 18, deficiency: 8 }
  ],
  generatedAt: '2025-01-15T10:00:00Z'
};

// Mock RTE Report
const mockRTEReport: RTEReport = {
  academicYear: '2025-26',
  totalSeats: 273,
  filledSeats: 258,
  vacantSeats: 15,
  admissionRate: 94.5,
  byCategory: {
    sc: { allocated: 55, filled: 52 },
    st: { allocated: 28, filled: 26 },
    obc: { allocated: 110, filled: 105 },
    ews: { allocated: 80, filled: 75 }
  },
  applications: {
    received: 420,
    approved: 258,
    rejected: 45,
    pending: 117
  },
  reimbursements: {
    claimed: 12500000,
    received: 9800000,
    pending: 2700000
  },
  complianceStatus: 'compliant',
  issues: []
};

// Mock Teacher Qualification Report
const mockTeacherReport: TeacherQualificationReport = {
  academicYear: '2025-26',
  totalTeachers: 142,
  qualifications: {
    phd: 8,
    postGraduate: 85,
    graduate: 45,
    diploma: 3,
    other: 1
  },
  professionalQualifications: {
    bed: 125,
    med: 15,
    ctetQualified: 130,
    stateTetQualified: 8,
    untrained: 4
  },
  bySubject: {
    'Mathematics': 18,
    'Science': 22,
    'English': 20,
    'Hindi': 16,
    'Social Science': 18,
    'Computer Science': 8,
    'Physical Education': 6,
    'Arts': 4,
    'Music': 3,
    'Others': 27
  },
  trainingNeeds: [
    { teacherId: 'TCH001', name: 'Rajesh Kumar', currentQualification: 'B.Sc', requiredTraining: 'B.Ed', deadline: '2025-06-30' },
    { teacherId: 'TCH002', name: 'Sunita Devi', currentQualification: 'M.A', requiredTraining: 'B.Ed', deadline: '2025-06-30' },
    { teacherId: 'TCH003', name: 'Amit Sharma', currentQualification: 'B.Com', requiredTraining: 'CTET', deadline: '2025-03-31' }
  ]
};

// Mock Infrastructure Report
const mockInfrastructureReport: InfrastructureReport = {
  asOfDate: '2025-01-15',
  classrooms: {
    total: 35,
    pucca: 35,
    needRepair: 3,
    underConstruction: 0
  },
  labs: {
    science: true,
    computer: true,
    math: true,
    language: false
  },
  facilities: {
    library: true,
    playground: true,
    drinkingWater: true,
    electricity: true,
    internet: true,
    rampForDisabled: true,
    separateToilets: true,
    medicalCheckup: true,
    middayMealKitchen: false
  },
  safety: {
    fireExtinguishers: 12,
    cctvCameras: 28,
    securityGuards: 4,
    firstAidKit: true
  },
  gaps: [
    { facility: 'Language Lab', required: 1, available: 0, gap: 1, estimatedCost: 500000 },
    { facility: 'Smart Classrooms', required: 35, available: 25, gap: 10, estimatedCost: 2500000 },
    { facility: 'Mid-day Meal Kitchen', required: 1, available: 0, gap: 1, estimatedCost: 800000 }
  ]
};

// Mock Examination Report
const mockExaminationReport: ExaminationReport = {
  academicYear: '2025-26',
  examType: 'final',
  class: '10',
  totalStudents: 240,
  appeared: 238,
  passed: 225,
  failed: 13,
  passPercentage: 94.5,
  divisionWise: {
    distinction: 45,
    first: 98,
    second: 67,
    third: 15
  },
  subjectWise: {
    'English': { appeared: 238, passed: 235, failed: 3, highest: 98, lowest: 42, average: 78.5 },
    'Hindi': { appeared: 238, passed: 236, failed: 2, highest: 99, lowest: 45, average: 82.3 },
    'Mathematics': { appeared: 238, passed: 218, failed: 20, highest: 100, lowest: 35, average: 72.8 },
    'Science': { appeared: 238, passed: 228, failed: 10, highest: 98, lowest: 38, average: 76.2 },
    'Social Science': { appeared: 238, passed: 232, failed: 6, highest: 97, lowest: 40, average: 79.1 }
  },
  topPerformers: [
    { rank: 1, studentId: 'STU501', name: 'Ananya Gupta', percentage: 98.4 },
    { rank: 2, studentId: 'STU502', name: 'Rahul Verma', percentage: 97.8 },
    { rank: 3, studentId: 'STU503', name: 'Priya Singh', percentage: 96.6 }
  ],
  atRiskStudents: [
    { studentId: 'STU601', name: 'Vikash Kumar', marks: 35, subjectsFailed: ['Mathematics'] },
    { studentId: 'STU602', name: 'Neha Sharma', marks: 38, subjectsFailed: ['Mathematics', 'Science'] }
  ]
};

// Mock Financial Report
const mockFinancialReport: FinancialReport = {
  academicYear: '2025-26',
  period: 'annual',
  income: {
    total: 152500000,
    feeCollection: 138000000,
    governmentGrants: 8500000,
    donations: 4200000,
    other: 1800000
  },
  expenditure: {
    total: 141800000,
    salaries: 98000000,
    infrastructure: 18500000,
    maintenance: 8200000,
    utilities: 4500000,
    supplies: 6800000,
    other: 5800000
  },
  balance: 10700000,
  studentFeeDues: {
    totalDue: 12500000,
    studentsCount: 180,
    aboveOneYear: 25
  },
  scholarshipsDisbursed: {
    sc: 850000,
    st: 420000,
    obc: 1200000,
    minority: 380000,
    ews: 1500000
  },
  auditStatus: 'completed'
};

// Mock ATL Report
const mockATLReport: AtalTinkeringLabReport = {
  academicYear: '2025-26',
  labId: 'ATL-DL-2018-001',
  establishmentDate: '2018-07-15',
  infrastructure: {
    labArea: 1200,
    equipmentCount: 85,
    '3dPrinters': 4,
    'iotKits': 25,
    roboticsKits: 30,
    sensorsAvailable: ['Ultrasonic', 'IR', 'Temperature', 'Humidity', 'Motion', 'Gas', 'Sound']
  },
  mentors: {
    total: 6,
    internal: 4,
    external: 2,
    trained: 6
  },
  studentParticipation: {
    totalEnrolled: 180,
    activeStudents: 165,
    projectsCompleted: 45,
    innovationsSubmitted: 12,
    atalMarathonsParticipated: 3
  },
  activities: {
    workshopsConducted: 24,
    competitionsHeld: 8,
    industryVisits: 6,
    communityProjects: 5
  },
  funding: {
    totalGrant: 2000000,
    utilized: 1750000,
    balance: 250000,
    utilizationPercentage: 87.5
  },
  achievements: [
    'ATL Marathon National Finalist 2024',
    'Best Innovation Award - State Level',
    '3 Patents Filed by Student Teams'
  ]
};

// Mock NIPUN Bharat Report
const mockNIPUNReport: NIPUNBharatReport = {
  academicYear: '2025-26',
  assessmentPeriod: 'Annual',
  foundationalLiteracy: {
    totalStudents: 1280,
    gradeLevel1: { assessed: 220, achieved: 185 },
    gradeLevel2: { assessed: 210, achieved: 175 },
    gradeLevel3: { assessed: 215, achieved: 195 },
    gradeLevel4: { assessed: 218, achieved: 205 },
    gradeLevel5: { assessed: 220, achieved: 210 },
    overallAchievement: 89.5
  },
  foundationalNumeracy: {
    totalStudents: 1280,
    gradeLevel1: { assessed: 220, achieved: 190 },
    gradeLevel2: { assessed: 210, achieved: 180 },
    gradeLevel3: { assessed: 215, achieved: 200 },
    gradeLevel4: { assessed: 218, achieved: 210 },
    gradeLevel5: { assessed: 220, achieved: 215 },
    overallAchievement: 92.3
  },
  teachersTrained: {
    totalTeachers: 45,
    trained: 42,
    flnCertified: 38
  },
  learningMaterials: {
    textbooksAvailable: true,
    supplementaryReaders: 2500,
    flnWorkbooks: 1800,
    digitalResources: true
  },
  remedialSupport: {
    studentsIdentified: 85,
    receivingSupport: 82,
    progressShown: 78
  }
};

// Mock KGBV Report
const mockKGBVReport: KGBVReport = {
  academicYear: '2025-26',
  hostelId: 'KGBV-DL-02',
  location: {
    district: 'South Delhi',
    block: 'Mehrauli',
    village: 'Chhatarpur'
  },
  enrollment: {
    totalCapacity: 100,
    currentStrength: 95,
    byClass: { '6': 20, '7': 18, '8': 22, '9': 20, '10': 15 },
    byCategory: { sc: 25, st: 15, obc: 35, minority: 12, ews: 8 }
  },
  infrastructure: {
    hostelRooms: 25,
    diningHall: true,
    kitchen: true,
    recreationalArea: true,
    computerLab: true,
    library: true
  },
  staff: {
    warden: true,
    cooks: 3,
    security: 2,
    tutors: 5,
    counselor: true
  },
  facilities: {
    medicalCheckups: true,
    counseling: true,
    skillTraining: ['Tailoring', 'Computer Basics', 'Spoken English'],
    sportsEquipment: true
  },
  fundUtilization: {
    sanctioned: 2500000,
    utilized: 2300000,
    percentage: 92
  }
};

// Mock Inclusive Education (CWSN) Report
const mockInclusiveEducationReport: InclusiveEducationReport = {
  academicYear: '2025-26',
  totalCWSN: 28,
  byDisabilityType: {
    visual: 3,
    hearing: 4,
    locomotor: 6,
    intellectual: 5,
    learning: 7,
    multiple: 2,
    other: 1
  },
  byClass: { '1': 2, '2': 3, '3': 2, '4': 3, '5': 2, '6': 3, '7': 2, '8': 3, '9': 2, '10': 2, '11': 2, '12': 2 },
  byGender: { male: 16, female: 12 },
  byCategory: { sc: 4, st: 2, obc: 10, general: 8, ews: 4 },
  supportServices: {
    iepPrepared: 28,
    assistiveDevices: 22,
    resourceRoomSessions: 420,
    specialEducators: 3,
    therapists: 2
  },
  accessibility: {
    rampsAvailable: true,
    accessibleToilets: true,
    brailleBooks: 25,
    audioMaterials: true,
    signLanguageSupport: true
  },
  integration: {
    mainstreamedStudents: 20,
    partialIntegration: 5,
    specialClasses: 3
  },
  scholarships: {
    applied: 28,
    approved: 26,
    amountDisbursed: 520000
  }
};

// Mock Vocational Education Report
const mockVocationalReport: VocationalEducationReport = {
  academicYear: '2025-26',
  coursesOffered: [
    { courseId: 'VOC001', name: 'Information Technology', sector: 'IT', level: 'level3', maxStudents: 40, enrolledStudents: 38, nsqfCompliant: true },
    { courseId: 'VOC002', name: 'Healthcare Assistance', sector: 'Healthcare', level: 'level3', maxStudents: 30, enrolledStudents: 28, nsqfCompliant: true },
    { courseId: 'VOC003', name: 'Retail Management', sector: 'Retail', level: 'level2', maxStudents: 35, enrolledStudents: 32, nsqfCompliant: true },
    { courseId: 'VOC004', name: 'Automotive Technology', sector: 'Automotive', level: 'level3', maxStudents: 25, enrolledStudents: 24, nsqfCompliant: true }
  ],
  totalEnrollment: 122,
  byGender: { male: 68, female: 54 },
  infrastructure: {
    labsAvailable: 4,
    equipmentStatus: 'adequate',
    industryPartnerships: 8
  },
  trainers: {
    total: 8,
    certified: 8,
    industryExperienced: 6
  },
  assessments: {
    internalAssessed: 122,
    externalAssessed: 118,
    passed: 112,
    certificationRate: 91.8
  },
  placements: {
    internshipProvided: 95,
    apprenticeshipEnrolled: 45,
    jobPlacements: 38,
    selfEmployed: 12
  },
  funding: {
    vocationalGrant: 1500000,
    utilized: 1350000,
    equipmentGrant: 800000
  }
};

// Mock Digital India / ICT Report
const mockDigitalIndiaReport: DigitalIndiaICTReport = {
  academicYear: '2025-26',
  ictInfrastructure: {
    computerLab: true,
    totalComputers: 85,
    studentComputerRatio: 32,
    internetConnectivity: true,
    bandwidth: '100 Mbps',
    wifiEnabled: true,
    smartClassrooms: 25
  },
  digitalResources: {
    digitalBoards: 35,
    projectors: 40,
    printers: 12,
    tabletsForStudents: 50,
    diKshaAccess: true,
    swayamAccess: true
  },
  studentDigitalLiteracy: {
    totalStudents: 2730,
    digitallyLiterate: 2580,
    percentage: 94.5,
    byClass: { '6': 200, '7': 210, '8': 220, '9': 225, '10': 230, '11': 250, '12': 229 }
  },
  teacherDigitalSkills: {
    totalTeachers: 142,
    ictTrained: 138,
    usingDigitalTools: 135,
    createdDigitalContent: 85
  },
  onlineLearning: {
    studentsWithDevices: 2650,
    studentsWithInternet: 2480,
    onlineClassesConducted: 450,
    digitalContentAccessed: 12500
  },
  maintenance: {
    annualMaintenanceContract: true,
    localSupportAvailable: true,
    lastUpgradeDate: '2025-01-15'
  },
  fundUtilization: {
    ictGrantReceived: 2000000,
    utilized: 1850000,
    pending: 150000
  }
};

// Mock Swachh Vidyalaya Report
const mockSwachhVidyalayaReport: SwachhVidyalayaReport = {
  academicYear: '2025-26',
  assessmentDate: '2026-01-15',
  toiletFacilities: {
    totalToilets: 52,
    functionalToilets: 52,
    boysToilets: 24,
    girlsToilets: 28,
    cwsnFriendly: 4,
    separateForStaff: true
  },
  waterSupply: {
    sourceType: 'tap',
    drinkingWaterAvailable: true,
    waterQualityTested: true,
    purificationSystem: true
  },
  hygienePractices: {
    handwashingStations: 18,
    soapAvailable: true,
    menstrualHygieneManagement: true,
    incinerators: 3,
    sanitaryPadDispensers: true
  },
  maintenance: {
    dailyCleaning: true,
    maintenanceStaff: 4,
    repairStatus: 'good'
  },
  behaviorChange: {
    hygieneEducationConducted: true,
    studentCouncilActive: true,
    competitionsHeld: 6,
    communityParticipation: true
  },
  wasteManagement: {
    wasteSegregation: true,
    dustbinsAvailable: 45,
    wasteDisposalSystem: 'Municipal Collection',
    compostingFacility: true
  },
  awards: {
    swachhVidyalayaPuraskar: true,
    districtRank: 2,
    stateRank: 8
  }
};

export function useGovernmentReports() {
  const [reports, setReports] = useState<GovernmentReport[]>([
    {
      id: 'rpt_001',
      type: 'udise',
      name: 'UDISE+ Annual Report 2025-26',
      description: 'Unified District Information System for Education Plus annual data submission',
      status: 'draft',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-09-30',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockUDISEReport
    },
    {
      id: 'rpt_002',
      type: 'apaar',
      name: 'APAAR ID Generation Report',
      description: 'Automated Permanent Academic Account Registry ID generation status',
      status: 'generated',
      frequency: 'quarterly',
      academicYear: '2025-26',
      dueDate: '2025-03-31',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockAPAARReport
    },
    {
      id: 'rpt_003',
      type: 'ncrf',
      name: 'NCrF Credit Accumulation Report',
      description: 'National Credit Framework credit accumulation and transfer report',
      status: 'generated',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-04-30',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockNCrFReport
    },
    {
      id: 'rpt_004',
      type: 'rte',
      name: 'RTE Compliance Report',
      description: 'Right to Education Act compliance and admission status',
      status: 'submitted',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-03-31',
      submittedAt: '2025-01-10',
      submittedBy: 'Admin User',
      acknowledgementNumber: 'RTE/DL/2025/001234',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-10',
      data: mockRTEReport
    },
    {
      id: 'rpt_005',
      type: 'teacher',
      name: 'Teacher Qualification Report',
      description: 'Teacher qualifications and training compliance report',
      status: 'generated',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-06-30',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockTeacherReport
    },
    {
      id: 'rpt_006',
      type: 'infrastructure',
      name: 'Infrastructure & Facilities Report',
      description: 'School infrastructure and facility compliance report',
      status: 'draft',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-09-30',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockInfrastructureReport
    },
    {
      id: 'rpt_007',
      type: 'examination',
      name: 'Board Examination Results Report',
      description: 'CBSE/State Board examination results compilation',
      status: 'generated',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-05-31',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockExaminationReport
    },
    {
      id: 'rpt_008',
      type: 'financial',
      name: 'Financial Audit Report',
      description: 'Annual financial audit and compliance report',
      status: 'submitted',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-09-30',
      submittedAt: '2025-01-12',
      submittedBy: 'Finance Manager',
      acknowledgementNumber: 'AUDIT/DL/2025/005678',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-12',
      data: mockFinancialReport
    },
    {
      id: 'rpt_009',
      type: 'middaymeal',
      name: 'PM POSHAN Report',
      description: 'Pradhan Mantri Poshan Shakti Nirman scheme compliance and utilization',
      status: 'generated',
      frequency: 'monthly',
      academicYear: '2025-26',
      dueDate: '2025-02-28',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockMidDayMealReport
    },
    {
      id: 'rpt_010',
      type: 'pmshri',
      name: 'PM SHRI Schools Progress Report',
      description: 'PM Schools for Rising India - Infrastructure and academic progress',
      status: 'draft',
      frequency: 'quarterly',
      academicYear: '2025-26',
      dueDate: '2025-03-31',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockPMShriReport
    },
    {
      id: 'rpt_011',
      type: 'samagrashiksha',
      name: 'Samagra Shiksha Implementation Report',
      description: 'Integrated scheme for school education implementation status',
      status: 'generated',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-06-30',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockSamagraShikshaReport
    },
    // NEW REPORTS FOR v2.0
    {
      id: 'rpt_012',
      type: 'atal',
      name: 'Atal Tinkering Lab (ATL) Report',
      description: 'ATL initiative progress and utilization under Atal Innovation Mission',
      status: 'generated',
      frequency: 'quarterly',
      academicYear: '2025-26',
      dueDate: '2025-03-31',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockATLReport
    },
    {
      id: 'rpt_013',
      type: 'nipun',
      name: 'NIPUN Bharat Progress Report',
      description: 'National Initiative for Proficiency in Reading with Understanding and Numeracy',
      status: 'draft',
      frequency: 'monthly',
      academicYear: '2025-26',
      dueDate: '2025-02-28',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockNIPUNReport
    },
    {
      id: 'rpt_014',
      type: 'kgbv',
      name: 'Kasturba Gandhi Balika Vidyalaya (KGBV) Report',
      description: 'Residential school scheme for girls from disadvantaged backgrounds',
      status: 'submitted',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-04-30',
      submittedAt: '2025-01-20',
      submittedBy: 'Admin User',
      acknowledgementNumber: 'KGBV/DL/2025/008901',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-20',
      data: mockKGBVReport
    },
    {
      id: 'rpt_015',
      type: 'inclusive',
      name: 'Inclusive Education (CWSN) Report',
      description: 'Children with Special Needs - inclusive education implementation report',
      status: 'generated',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-05-31',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockInclusiveEducationReport
    },
    {
      id: 'rpt_016',
      type: 'vocational',
      name: 'Vocational Education & Skill Report',
      description: 'NSQF-compliant vocational education and skill development report',
      status: 'draft',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-06-30',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockVocationalReport
    },
    {
      id: 'rpt_017',
      type: 'digitalindia',
      name: 'Digital India / ICT Infrastructure Report',
      description: 'ICT infrastructure and digital literacy implementation status',
      status: 'generated',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '2025-07-31',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-15',
      data: mockDigitalIndiaReport
    },
    {
      id: 'rpt_018',
      type: 'swachh',
      name: 'Swachh Vidyalaya Report',
      description: 'Clean school campaign - toilet and hygiene facilities status',
      status: 'submitted',
      frequency: 'half_yearly',
      academicYear: '2025-26',
      dueDate: '2025-06-30',
      submittedAt: '2025-01-18',
      submittedBy: 'Facility Manager',
      acknowledgementNumber: 'SWACHH/DL/2025/003456',
      createdAt: '2025-01-01',
      updatedAt: '2025-01-18',
      data: mockSwachhVidyalayaReport
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const generateReport = useCallback(async (type: GovernmentReport['type'], academicYear: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    return reports.find(r => r.type === type && r.academicYear === academicYear);
  }, [reports]);

  const createReport = useCallback(async (reportData: Omit<GovernmentReport, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newReport: GovernmentReport = {
      ...reportData,
      id: `rpt_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 5)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setReports(prev => [...prev, newReport]);
    setIsLoading(false);
    return newReport;
  }, []);

  const submitReport = useCallback(async (reportId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setReports(prev => prev.map(r => r.id === reportId ? {
      ...r,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      submittedBy: 'Current User',
      acknowledgementNumber: `${r.type.toUpperCase()}/DL/2025/${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`
    } : r));
    setIsLoading(false);
    return true;
  }, []);

  const downloadReport = useCallback(async (reportId: string, format: 'pdf' | 'excel' | 'json') => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    return { url: `https://api.example.com/reports/${reportId}/download?format=${format}` };
  }, []);

  const validateReport = useCallback(async (_reportId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const errors: { field: string; message: string }[] = [];
    setIsLoading(false);
    return { valid: errors.length === 0, errors };
  }, []);

  const getReportStats = useCallback(() => {
    return {
      total: reports.length,
      draft: reports.filter(r => r.status === 'draft').length,
      generated: reports.filter(r => r.status === 'generated').length,
      submitted: reports.filter(r => r.status === 'submitted').length,
      approved: reports.filter(r => r.status === 'approved').length,
      overdue: reports.filter(r => new Date(r.dueDate) < new Date() && r.status !== 'submitted' && r.status !== 'approved').length
    };
  }, [reports]);

  return {
    reports,
    isLoading,
    generateReport,
    createReport,
    submitReport,
    downloadReport,
    validateReport,
    getReportStats
  };
}
