import { useState, useCallback, useMemo } from 'react';
import type { 
  ReportTemplate, 
  ScheduledReport, 
  AcademicAnalytics, 
  FinancialAnalytics, 
  AttendanceAnalytics 
} from '@/types';
import { generateId } from '@/lib/utils';

const mockTemplates: ReportTemplate[] = [
  {
    id: '1',
    name: 'Student Admission Summary',
    description: 'Summary of student admissions by class and category',
    category: 'admission',
    query: 'SELECT class, category, COUNT(*) as count FROM students GROUP BY class, category',
    parameters: [
      { name: 'academicYear', type: 'string', label: 'Academic Year', required: true, defaultValue: '2024-25' },
    ],
    columns: [
      { key: 'class', label: 'Class', type: 'text', sortable: true, visible: true },
      { key: 'category', label: 'Category', type: 'text', sortable: true, visible: true },
      { key: 'count', label: 'Count', type: 'number', sortable: true, visible: true },
    ],
    createdBy: 'Admin',
    createdAt: '2024-01-01',
    lastRun: '2024-02-20',
  },
  {
    id: '2',
    name: 'Fee Collection Report',
    description: 'Monthly fee collection summary',
    category: 'financial',
    query: 'SELECT month, SUM(amount) as total FROM fee_payments GROUP BY month',
    parameters: [
      { name: 'year', type: 'number', label: 'Year', required: true, defaultValue: '2024' },
    ],
    columns: [
      { key: 'month', label: 'Month', type: 'text', sortable: true, visible: true },
      { key: 'total', label: 'Total Collection', type: 'currency', sortable: true, visible: true },
    ],
    createdBy: 'Admin',
    createdAt: '2024-01-01',
    lastRun: '2024-02-20',
  },
  {
    id: '3',
    name: 'Exam Results Summary',
    description: 'Class-wise exam results summary',
    category: 'academic',
    query: 'SELECT class, AVG(percentage) as avg_percentage FROM exam_results GROUP BY class',
    parameters: [
      { name: 'examId', type: 'string', label: 'Examination', required: true },
    ],
    columns: [
      { key: 'class', label: 'Class', type: 'text', sortable: true, visible: true },
      { key: 'avg_percentage', label: 'Average %', type: 'percentage', sortable: true, visible: true },
    ],
    createdBy: 'Admin',
    createdAt: '2024-01-01',
    lastRun: '2024-02-15',
  },
];

const mockScheduledReports: ScheduledReport[] = [
  {
    id: '1',
    templateId: '1',
    name: 'Weekly Admission Report',
    frequency: 'weekly',
    dayOfWeek: 1,
    recipients: ['principal@school.edu', 'admin@school.edu'],
    format: 'pdf',
    nextRun: '2024-02-26',
    isActive: true,
  },
  {
    id: '2',
    templateId: '2',
    name: 'Monthly Fee Report',
    frequency: 'monthly',
    dayOfMonth: 1,
    recipients: ['accounts@school.edu'],
    format: 'excel',
    nextRun: '2024-03-01',
    isActive: true,
  },
];

export function useReports() {
  const [templates, setTemplates] = useState<ReportTemplate[]>(mockTemplates);
  const [scheduledReports, setScheduledReports] = useState<ScheduledReport[]>(mockScheduledReports);

  const createTemplate = useCallback((template: Omit<ReportTemplate, 'id' | 'createdAt'>) => {
    const newTemplate: ReportTemplate = {
      ...template,
      id: generateId(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTemplates((prev) => [...prev, newTemplate]);
    return newTemplate;
  }, []);

  const updateTemplate = useCallback((id: string, updates: Partial<ReportTemplate>) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const deleteTemplate = useCallback((id: string) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scheduleReport = useCallback((schedule: Omit<ScheduledReport, 'id'>) => {
    const newSchedule: ScheduledReport = {
      ...schedule,
      id: generateId(),
    };
    setScheduledReports((prev) => [...prev, newSchedule]);
    return newSchedule;
  }, []);

  const updateScheduledReport = useCallback((id: string, updates: Partial<ScheduledReport>) => {
    setScheduledReports((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  }, []);

  const deleteScheduledReport = useCallback((id: string) => {
    setScheduledReports((prev) => prev.filter((s) => s.id !== id));
  }, []);

  // Mock analytics data
  const academicAnalytics: AcademicAnalytics = useMemo(
    () => ({
      overallPassPercentage: 87.5,
      classWisePerformance: [
        { class: '10-A', passPercentage: 92, avgPercentage: 78.5, totalStudents: 45 },
        { class: '10-B', passPercentage: 88, avgPercentage: 75.2, totalStudents: 42 },
        { class: '9-A', passPercentage: 90, avgPercentage: 76.8, totalStudents: 48 },
        { class: '9-B', passPercentage: 85, avgPercentage: 72.4, totalStudents: 44 },
      ],
      subjectWisePerformance: [
        { subject: 'Mathematics', avgMarks: 72.5, highestMarks: 98, lowestMarks: 35 },
        { subject: 'Science', avgMarks: 76.2, highestMarks: 96, lowestMarks: 40 },
        { subject: 'English', avgMarks: 81.3, highestMarks: 95, lowestMarks: 55 },
        { subject: 'Social Studies', avgMarks: 78.9, highestMarks: 94, lowestMarks: 48 },
      ],
      trendAnalysis: [
        { month: 'Jun', avgAttendance: 92, avgPerformance: 74 },
        { month: 'Jul', avgAttendance: 91, avgPerformance: 75 },
        { month: 'Aug', avgAttendance: 93, avgPerformance: 76 },
        { month: 'Sep', avgAttendance: 90, avgPerformance: 75 },
        { month: 'Oct', avgAttendance: 94, avgPerformance: 78 },
        { month: 'Nov', avgAttendance: 93, avgPerformance: 77 },
        { month: 'Dec', avgAttendance: 91, avgPerformance: 76 },
        { month: 'Jan', avgAttendance: 95, avgPerformance: 79 },
      ],
    }),
    []
  );

  const financialAnalytics: FinancialAnalytics = useMemo(
    () => ({
      monthlyRevenue: [
        { month: 'Jun', feeCollection: 2500000, otherIncome: 150000, total: 2650000 },
        { month: 'Jul', feeCollection: 800000, otherIncome: 50000, total: 850000 },
        { month: 'Aug', feeCollection: 600000, otherIncome: 30000, total: 630000 },
        { month: 'Sep', feeCollection: 900000, otherIncome: 45000, total: 945000 },
        { month: 'Oct', feeCollection: 850000, otherIncome: 40000, total: 890000 },
        { month: 'Nov', feeCollection: 880000, otherIncome: 35000, total: 915000 },
        { month: 'Dec', feeCollection: 820000, otherIncome: 25000, total: 845000 },
        { month: 'Jan', feeCollection: 950000, otherIncome: 50000, total: 1000000 },
      ],
      expenseBreakdown: [
        { category: 'Salaries', amount: 18000000, percentage: 60 },
        { category: 'Infrastructure', amount: 3600000, percentage: 12 },
        { category: 'Utilities', amount: 2400000, percentage: 8 },
        { category: 'Maintenance', amount: 2100000, percentage: 7 },
        { category: 'Supplies', amount: 1800000, percentage: 6 },
        { category: 'Other', amount: 2100000, percentage: 7 },
      ],
      feeCollectionRate: 94.5,
      outstandingDues: {
        total: 1250000,
        count: 145,
        aging: {
          '0-30': 450000,
          '31-60': 350000,
          '61-90': 250000,
          '90+': 200000,
        },
      },
    }),
    []
  );

  const attendanceAnalytics: AttendanceAnalytics = useMemo(
    () => ({
      overallAttendance: 92.5,
      classWiseAttendance: [
        { class: '10-A', attendance: 94.2, present: 42, absent: 3 },
        { class: '10-B', attendance: 93.8, present: 39, absent: 3 },
        { class: '9-A', attendance: 91.5, present: 44, absent: 4 },
        { class: '9-B', attendance: 92.1, present: 40, absent: 4 },
      ],
      monthlyTrend: [
        { month: 'Jun', attendance: 91 },
        { month: 'Jul', attendance: 90 },
        { month: 'Aug', attendance: 92 },
        { month: 'Sep', attendance: 89 },
        { month: 'Oct', attendance: 93 },
        { month: 'Nov', attendance: 92 },
        { month: 'Dec', attendance: 90 },
        { month: 'Jan', attendance: 94 },
      ],
      frequentAbsentees: [
        { studentId: 'STU001', name: 'Rahul Verma', class: '10-A', absentDays: 12 },
        { studentId: 'STU002', name: 'Priya Gupta', class: '9-B', absentDays: 10 },
        { studentId: 'STU003', name: 'Amit Kumar', class: '10-B', absentDays: 9 },
      ],
    }),
    []
  );

  const generateReport = useCallback(
    async (templateId: string, parameters: Record<string, string | number>) => {
      const template = templates.find((t) => t.id === templateId);
      if (!template) throw new Error('Template not found');

      // Update last run time
      setTemplates((prev) =>
        prev.map((t) =>
          t.id === templateId ? { ...t, lastRun: new Date().toISOString().split('T')[0] } : t
        )
      );

      // Mock report data generation
      const mockData = Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        ...Object.fromEntries(
          template.columns.map((col) => [col.key, `Sample ${col.label} ${i + 1}`])
        ),
      }));

      return {
        template,
        parameters,
        data: mockData,
        generatedAt: new Date().toISOString(),
      };
    },
    [templates]
  );

  return {
    templates,
    scheduledReports,
    academicAnalytics,
    financialAnalytics,
    attendanceAnalytics,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    scheduleReport,
    updateScheduledReport,
    deleteScheduledReport,
    generateReport,
  };
}
