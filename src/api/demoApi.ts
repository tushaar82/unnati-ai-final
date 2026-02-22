import type { 
  User, Student, ApaarEntry, ComplianceReport, DashboardStats, 
  CreditRecord, Activity, LoginCredentials, ApiResponse, StudentFilter 
} from '@/types';
import { 
  mockUsers, mockStudents, mockApaarEntries, mockComplianceReports, 
  mockDashboardStats, mockCreditRecords, mockActivities, mockSchool 
} from '@/data/mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Authentication API
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> => {
    await delay(800);
    const user = mockUsers.find(u => u.email === credentials.email);
    if (user && credentials.password === 'password') {
      return {
        success: true,
        data: {
          user,
          token: `mock_token_${user.id}_${Date.now()}`,
        },
        message: 'Login successful',
      };
    }
    return {
      success: false,
      error: 'Invalid email or password',
    };
  },

  logout: async (): Promise<ApiResponse<void>> => {
    await delay(300);
    return {
      success: true,
      message: 'Logout successful',
    };
  },

  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    await delay(500);
    const user = mockUsers[0];
    return {
      success: true,
      data: user,
    };
  },

  getUsers: async (): Promise<ApiResponse<User[]>> => {
    await delay(600);
    return {
      success: true,
      data: mockUsers,
    };
  },
};

// Dashboard API
export const dashboardApi = {
  getStats: async (): Promise<ApiResponse<DashboardStats>> => {
    await delay(700);
    return {
      success: true,
      data: mockDashboardStats,
    };
  },

  getActivities: async (limit: number = 10): Promise<ApiResponse<Activity[]>> => {
    await delay(500);
    return {
      success: true,
      data: mockActivities.slice(0, limit),
    };
  },
};

// Student API
export const studentApi = {
  getStudents: async (filters?: StudentFilter, page: number = 1, limit: number = 20): Promise<ApiResponse<Student[]>> => {
    await delay(600);
    let filteredStudents = [...mockStudents];

    if (filters) {
      if (filters.search) {
        const search = filters.search.toLowerCase();
        filteredStudents = filteredStudents.filter(s => 
          s.firstName.toLowerCase().includes(search) ||
          s.lastName.toLowerCase().includes(search) ||
          s.udisePen.includes(search) ||
          (s.apaarId && s.apaarId.includes(search))
        );
      }
      if (filters.class) {
        filteredStudents = filteredStudents.filter(s => s.class === filters.class);
      }
      if (filters.section) {
        filteredStudents = filteredStudents.filter(s => s.section === filters.section);
      }
      if (filters.status) {
        filteredStudents = filteredStudents.filter(s => s.status === filters.status);
      }
      if (filters.apaarStatus) {
        if (filters.apaarStatus === 'linked') {
          filteredStudents = filteredStudents.filter(s => s.apaarId);
        } else if (filters.apaarStatus === 'pending') {
          filteredStudents = filteredStudents.filter(s => !s.apaarId);
        }
      }
      if (filters.category) {
        filteredStudents = filteredStudents.filter(s => s.category === filters.category);
      }
      if (filters.gender) {
        filteredStudents = filteredStudents.filter(s => s.gender === filters.gender);
      }
    }

    const total = filteredStudents.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedStudents = filteredStudents.slice(start, end);

    return {
      success: true,
      data: paginatedStudents,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  getStudentById: async (id: string): Promise<ApiResponse<Student>> => {
    await delay(400);
    const student = mockStudents.find(s => s.id === id);
    if (student) {
      return {
        success: true,
        data: student,
      };
    }
    return {
      success: false,
      error: 'Student not found',
    };
  },

  createStudent: async (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Student>> => {
    await delay(800);
    const newStudent: Student = {
      ...student,
      id: `STU${String(mockStudents.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockStudents.push(newStudent);
    return {
      success: true,
      data: newStudent,
      message: 'Student created successfully',
    };
  },

  updateStudent: async (id: string, updates: Partial<Student>): Promise<ApiResponse<Student>> => {
    await delay(600);
    const index = mockStudents.findIndex(s => s.id === id);
    if (index !== -1) {
      mockStudents[index] = {
        ...mockStudents[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      return {
        success: true,
        data: mockStudents[index],
        message: 'Student updated successfully',
      };
    }
    return {
      success: false,
      error: 'Student not found',
    };
  },

  deleteStudent: async (id: string): Promise<ApiResponse<void>> => {
    await delay(500);
    const index = mockStudents.findIndex(s => s.id === id);
    if (index !== -1) {
      mockStudents.splice(index, 1);
      return {
        success: true,
        message: 'Student deleted successfully',
      };
    }
    return {
      success: false,
      error: 'Student not found',
    };
  },

  bulkUpdateApaar: async (updates: { studentId: string; apaarId: string }[]): Promise<ApiResponse<void>> => {
    await delay(1000);
    updates.forEach(({ studentId, apaarId }) => {
      const student = mockStudents.find(s => s.id === studentId);
      if (student) {
        student.apaarId = apaarId;
        student.updatedAt = new Date().toISOString();
      }
    });
    return {
      success: true,
      message: `${updates.length} APAAR IDs updated successfully`,
    };
  },
};

// APAAR API
export const apaarApi = {
  getEntries: async (filters?: { status?: string; class?: string; section?: string }): Promise<ApiResponse<ApaarEntry[]>> => {
    await delay(500);
    let entries = [...mockApaarEntries];

    if (filters) {
      if (filters.status) {
        entries = entries.filter(e => e.status === filters.status);
      }
      if (filters.class) {
        entries = entries.filter(e => e.class === filters.class);
      }
      if (filters.section) {
        entries = entries.filter(e => e.section === filters.section);
      }
    }

    return {
      success: true,
      data: entries,
    };
  },

  updateEntry: async (id: string, updates: Partial<ApaarEntry>): Promise<ApiResponse<ApaarEntry>> => {
    await delay(400);
    const index = mockApaarEntries.findIndex(e => e.id === id);
    if (index !== -1) {
      mockApaarEntries[index] = {
        ...mockApaarEntries[index],
        ...updates,
      };
      return {
        success: true,
        data: mockApaarEntries[index],
      };
    }
    return {
      success: false,
      error: 'Entry not found',
    };
  },

  bulkEnterApaar: async (entries: { studentId: string; apaarId: string }[]): Promise<ApiResponse<void>> => {
    await delay(800);
    entries.forEach(({ studentId, apaarId }) => {
      const entry = mockApaarEntries.find(e => e.studentId === studentId);
      if (entry) {
        entry.apaarId = apaarId;
        entry.status = 'entered';
        entry.enteredAt = new Date().toISOString();
        entry.enteredBy = 'current_user';
      }
    });
    return {
      success: true,
      message: `${entries.length} APAAR IDs entered successfully`,
    };
  },

  validateEntries: async (): Promise<ApiResponse<{ valid: number; invalid: number; errors: string[] }>> => {
    await delay(600);
    const pending = mockApaarEntries.filter(e => e.status === 'entered');
    let valid = 0;
    let invalid = 0;
    const errors: string[] = [];

    pending.forEach(entry => {
      if (entry.apaarId && /^\d{12}$/.test(entry.apaarId)) {
        entry.status = 'validated';
        valid++;
      } else {
        invalid++;
        errors.push(`Invalid APAAR ID for ${entry.studentName}`);
      }
    });

    return {
      success: true,
      data: { valid, invalid, errors },
    };
  },

  generateExport: async (): Promise<ApiResponse<{ xmlUrl: string; csvUrl: string; pdfUrl: string }>> => {
    await delay(1500);
    return {
      success: true,
      data: {
        xmlUrl: '/exports/apaar_registry.xml',
        csvUrl: '/exports/apaar_bulk_upload.csv',
        pdfUrl: '/exports/apaar_verification.pdf',
      },
      message: 'Export files generated successfully',
    };
  },
};

// Credit API
export const creditApi = {
  getCredits: async (studentId?: string): Promise<ApiResponse<CreditRecord[]>> => {
    await delay(500);
    let credits = [...mockCreditRecords];
    if (studentId) {
      credits = credits.filter(c => c.studentId === studentId);
    }
    return {
      success: true,
      data: credits,
    };
  },

  getCreditById: async (id: string): Promise<ApiResponse<CreditRecord>> => {
    await delay(400);
    const credit = mockCreditRecords.find(c => c.id === id);
    if (credit) {
      return {
        success: true,
        data: credit,
      };
    }
    return {
      success: false,
      error: 'Credit record not found',
    };
  },

  createCredit: async (credit: Omit<CreditRecord, 'id'>): Promise<ApiResponse<CreditRecord>> => {
    await delay(700);
    const newCredit: CreditRecord = {
      ...credit,
      id: `CR${String(mockCreditRecords.length + 1).padStart(3, '0')}`,
    };
    mockCreditRecords.push(newCredit);
    return {
      success: true,
      data: newCredit,
    };
  },

  updateCredit: async (id: string, updates: Partial<CreditRecord>): Promise<ApiResponse<CreditRecord>> => {
    await delay(500);
    const index = mockCreditRecords.findIndex(c => c.id === id);
    if (index !== -1) {
      mockCreditRecords[index] = { ...mockCreditRecords[index], ...updates };
      return {
        success: true,
        data: mockCreditRecords[index],
      };
    }
    return {
      success: false,
      error: 'Credit record not found',
    };
  },

  generateNcrfExport: async (academicYear: string): Promise<ApiResponse<{ xmlUrl: string }>> => {
    await delay(1200);
    return {
      success: true,
      data: {
        xmlUrl: `/exports/ncrf_${academicYear}.xml`,
      },
      message: 'NCrF export generated successfully',
    };
  },
};

// Compliance API
export const complianceApi = {
  getReports: async (): Promise<ApiResponse<ComplianceReport[]>> => {
    await delay(500);
    return {
      success: true,
      data: mockComplianceReports,
    };
  },

  getReportById: async (id: string): Promise<ApiResponse<ComplianceReport>> => {
    await delay(400);
    const report = mockComplianceReports.find(r => r.id === id);
    if (report) {
      return {
        success: true,
        data: report,
      };
    }
    return {
      success: false,
      error: 'Report not found',
    };
  },

  generateReport: async (type: string, format: string): Promise<ApiResponse<ComplianceReport>> => {
    await delay(2000);
    const newReport: ComplianceReport = {
      id: `REP${String(mockComplianceReports.length + 1).padStart(3, '0')}`,
      name: `${type.toUpperCase()} Report ${new Date().toISOString().split('T')[0]}`,
      type: type as ComplianceReport['type'],
      format: format as ComplianceReport['format'],
      description: `Auto-generated ${type} report`,
      status: 'generating',
    };
    mockComplianceReports.push(newReport);
    
    setTimeout(() => {
      newReport.status = 'ready';
      newReport.generatedAt = new Date().toISOString();
      newReport.fileUrl = `/reports/${newReport.id}.${format}`;
      newReport.fileSize = Math.floor(Math.random() * 5000000);
      newReport.recordCount = Math.floor(Math.random() * 3000);
    }, 3000);

    return {
      success: true,
      data: newReport,
      message: 'Report generation started',
    };
  },

  submitReport: async (id: string, governmentRef: string): Promise<ApiResponse<ComplianceReport>> => {
    await delay(600);
    const report = mockComplianceReports.find(r => r.id === id);
    if (report) {
      report.status = 'submitted';
      report.submittedAt = new Date().toISOString();
      report.governmentRef = governmentRef;
      return {
        success: true,
        data: report,
        message: 'Report marked as submitted',
      };
    }
    return {
      success: false,
      error: 'Report not found',
    };
  },

  downloadReport: async (id: string): Promise<ApiResponse<{ url: string; filename: string }>> => {
    await delay(500);
    const report = mockComplianceReports.find(r => r.id === id);
    if (report && report.fileUrl) {
      return {
        success: true,
        data: {
          url: report.fileUrl,
          filename: `${report.name}.${report.format}`,
        },
      };
    }
    return {
      success: false,
      error: 'Report file not available',
    };
  },
};

// School API
export const schoolApi = {
  getSchool: async (): Promise<ApiResponse<typeof mockSchool>> => {
    await delay(400);
    return {
      success: true,
      data: mockSchool,
    };
  },

  updateSchool: async (updates: Partial<typeof mockSchool>): Promise<ApiResponse<typeof mockSchool>> => {
    await delay(600);
    Object.assign(mockSchool, updates);
    return {
      success: true,
      data: mockSchool,
    };
  },
};
