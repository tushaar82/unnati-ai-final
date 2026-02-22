import { useState, useEffect, useCallback, useMemo } from 'react';
import type { ComplianceDeadline } from '@/types';
import { calculatePenalty, getUrgencyColor, getUrgencyLabel } from '@/utils/penaltyCalculator';

// Mock compliance deadlines data
const mockDeadlines: ComplianceDeadline[] = [
  {
    id: 'ddl_001',
    reportType: 'udise',
    reportName: 'UDISE+ Annual Report 2025-26',
    authority: 'UDISE+ Portal',
    dueDate: '2025-09-30',
    frequency: 'annual',
    status: 'upcoming',
    penaltyAmount: 50000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Complete school profile submission to national education database'
  },
  {
    id: 'ddl_002',
    reportType: 'apaar',
    reportName: 'APAAR ID Generation Report',
    authority: 'APAAR Portal',
    dueDate: '2025-03-31',
    frequency: 'quarterly',
    status: 'due_soon',
    penaltyAmount: 25000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Track unique academic ID generation for all students'
  },
  {
    id: 'ddl_003',
    reportType: 'ncrf',
    reportName: 'NCrF Credit Accumulation Report',
    authority: 'ABC Portal',
    dueDate: '2025-04-30',
    frequency: 'annual',
    status: 'upcoming',
    penaltyAmount: 30000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Track academic, vocational, and co-curricular credits'
  },
  {
    id: 'ddl_004',
    reportType: 'rte',
    reportName: 'RTE Compliance & Reimbursement Report',
    authority: 'RTE Portal',
    dueDate: '2025-03-15',
    frequency: 'quarterly',
    status: 'due_soon',
    penaltyAmount: 40000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Track 25% reservation admissions and claim reimbursements'
  },
  {
    id: 'ddl_005',
    reportType: 'teacher',
    reportName: 'Teacher Qualification & Training Report',
    authority: 'CBSE / State Board',
    dueDate: '2025-06-30',
    frequency: 'annual',
    status: 'upcoming',
    penaltyAmount: 20000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Ensure all teachers meet NEP 2020 qualification standards'
  },
  {
    id: 'ddl_006',
    reportType: 'infrastructure',
    reportName: 'Infrastructure & Facilities Report',
    authority: 'UDISE+ / CBSE',
    dueDate: '2025-09-30',
    frequency: 'annual',
    status: 'upcoming',
    penaltyAmount: 25000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Annual inspection and compliance for school facilities'
  },
  {
    id: 'ddl_007',
    reportType: 'middaymeal',
    reportName: 'PM POSHAN Monthly Report',
    authority: 'PM POSHAN Portal',
    dueDate: '2025-02-28',
    frequency: 'monthly',
    status: 'due_soon',
    penaltyAmount: 15000,
    reminderDays: [7, 3, 1],
    description: 'Track nutrition programme compliance and fund utilization'
  },
  {
    id: 'ddl_008',
    reportType: 'pmshri',
    reportName: 'PM SHRI Schools Progress Report',
    authority: 'PM SHRI Portal',
    dueDate: '2025-03-31',
    frequency: 'quarterly',
    status: 'due_soon',
    penaltyAmount: 30000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Quarterly progress reporting for PM SHRI selected schools'
  },
  {
    id: 'ddl_009',
    reportType: 'samagrashiksha',
    reportName: 'Samagra Shiksha Implementation Report',
    authority: 'Samagra Shiksha Portal',
    dueDate: '2025-06-30',
    frequency: 'annual',
    status: 'upcoming',
    penaltyAmount: 40000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Track utilization under integrated school education scheme'
  },
  {
    id: 'ddl_010',
    reportType: 'atal',
    reportName: 'Atal Tinkering Lab (ATL) Report',
    authority: 'AIM / NITI Aayog',
    dueDate: '2025-03-31',
    frequency: 'quarterly',
    status: 'due_soon',
    penaltyAmount: 20000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'ATL initiative progress and utilization report'
  },
  {
    id: 'ddl_011',
    reportType: 'nipun',
    reportName: 'NIPUN Bharat Progress Report',
    authority: 'NCERT / NEP 2020',
    dueDate: '2025-02-28',
    frequency: 'monthly',
    status: 'due_soon',
    penaltyAmount: 15000,
    reminderDays: [7, 3, 1],
    description: 'National Initiative for Proficiency in Reading and Numeracy'
  },
  {
    id: 'ddl_012',
    reportType: 'inclusive',
    reportName: 'Inclusive Education (CWSN) Report',
    authority: 'DEPwD / State',
    dueDate: '2025-05-31',
    frequency: 'annual',
    status: 'upcoming',
    penaltyAmount: 20000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Children with Special Needs education implementation'
  },
  {
    id: 'ddl_013',
    reportType: 'swachh',
    reportName: 'Swachh Vidyalaya Report',
    authority: 'MoE / Swachh Bharat',
    dueDate: '2025-06-30',
    frequency: 'half_yearly',
    status: 'upcoming',
    penaltyAmount: 10000,
    reminderDays: [30, 15, 7, 3, 1],
    description: 'Clean school campaign - toilet and hygiene facilities'
  }
];

export interface ReminderNotification {
  id: string;
  deadlineId: string;
  reportName: string;
  daysUntil: number;
  message: string;
  type: 'email' | 'sms' | 'in_app' | 'whatsapp';
  sent: boolean;
  sentAt?: string;
}

export function useDeadlineReminders() {
  const [deadlines, setDeadlines] = useState<ComplianceDeadline[]>(mockDeadlines);
  const [notifications, setNotifications] = useState<ReminderNotification[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Calculate days until deadline
  const getDaysUntil = useCallback((dueDate: string): number => {
    const due = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }, []);

  // Update deadline statuses based on current date
  useEffect(() => {
    const updatedDeadlines = deadlines.map(deadline => {
      const daysUntil = getDaysUntil(deadline.dueDate);
      let status: ComplianceDeadline['status'] = deadline.status;
      
      if (daysUntil < 0) {
        status = 'overdue';
      } else if (daysUntil <= 7) {
        status = 'due_soon';
      } else {
        status = 'upcoming';
      }
      
      return { ...deadline, status };
    });
    
    setDeadlines(updatedDeadlines);
  }, []);

  // Get filtered deadlines
  const getDeadlinesByStatus = useCallback((status: ComplianceDeadline['status']) => {
    return deadlines.filter(d => d.status === status);
  }, [deadlines]);

  // Get upcoming deadlines sorted by due date
  const upcomingDeadlines = useMemo(() => {
    return deadlines
      .filter(d => d.status !== 'submitted')
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }, [deadlines]);

  // Get overdue deadlines
  const overdueDeadlines = useMemo(() => {
    return deadlines.filter(d => d.status === 'overdue');
  }, [deadlines]);

  // Get deadlines due within 7 days
  const urgentDeadlines = useMemo(() => {
    return deadlines.filter(d => {
      const daysUntil = getDaysUntil(d.dueDate);
      return daysUntil >= 0 && daysUntil <= 7 && d.status !== 'submitted';
    });
  }, [deadlines, getDaysUntil]);

  // Calculate penalty for a deadline
  const getPenaltyInfo = useCallback((deadline: ComplianceDeadline) => {
    return calculatePenalty(deadline.reportType, deadline.dueDate);
  }, []);

  // Send reminder notification
  const sendReminder = useCallback(async (
    deadlineId: string,
    type: ReminderNotification['type']
  ): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const deadline = deadlines.find(d => d.id === deadlineId);
    if (!deadline) {
      setIsLoading(false);
      return false;
    }
    
    const daysUntil = getDaysUntil(deadline.dueDate);
    const notification: ReminderNotification = {
      id: `notif_${Date.now()}`,
      deadlineId,
      reportName: deadline.reportName,
      daysUntil,
      message: `${deadline.reportName} is due ${daysUntil === 0 ? 'today' : `in ${daysUntil} days`}. Please submit before ${new Date(deadline.dueDate).toLocaleDateString('en-IN')} to avoid penalties.`,
      type,
      sent: true,
      sentAt: new Date().toISOString()
    };
    
    setNotifications(prev => [...prev, notification]);
    setIsLoading(false);
    return true;
  }, [deadlines, getDaysUntil]);

  // Mark deadline as submitted
  const markAsSubmitted = useCallback(async (deadlineId: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setDeadlines(prev => prev.map(d => 
      d.id === deadlineId ? { ...d, status: 'submitted' } : d
    ));
    
    setIsLoading(false);
    return true;
  }, []);

  // Add custom deadline
  const addDeadline = useCallback(async (
    deadlineData: Omit<ComplianceDeadline, 'id' | 'status'>
  ): Promise<ComplianceDeadline> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const daysUntil = getDaysUntil(deadlineData.dueDate);
    let status: ComplianceDeadline['status'] = 'upcoming';
    if (daysUntil < 0) status = 'overdue';
    else if (daysUntil <= 7) status = 'due_soon';
    
    const newDeadline: ComplianceDeadline = {
      ...deadlineData,
      id: `ddl_${Date.now().toString(36)}`,
      status
    };
    
    setDeadlines(prev => [...prev, newDeadline]);
    setIsLoading(false);
    return newDeadline;
  }, [getDaysUntil]);

  // Get calendar data for a specific month
  const getCalendarData = useCallback((year: number, month: number) => {
    const startOfMonth = new Date(year, month, 1);
    const endOfMonth = new Date(year, month + 1, 0);
    
    return deadlines.filter(d => {
      const dueDate = new Date(d.dueDate);
      return dueDate >= startOfMonth && dueDate <= endOfMonth;
    }).map(d => ({
      ...d,
      day: new Date(d.dueDate).getDate(),
      urgencyColor: getUrgencyColor(getDaysUntil(d.dueDate)),
      urgencyLabel: getUrgencyLabel(getDaysUntil(d.dueDate))
    }));
  }, [deadlines, getDaysUntil]);

  // Get summary statistics
  const getSummary = useCallback(() => {
    const total = deadlines.length;
    const upcoming = deadlines.filter(d => d.status === 'upcoming').length;
    const dueSoon = deadlines.filter(d => d.status === 'due_soon').length;
    const overdue = deadlines.filter(d => d.status === 'overdue').length;
    const submitted = deadlines.filter(d => d.status === 'submitted').length;
    
    // Calculate total potential penalties
    const totalPenalties = overdueDeadlines.reduce((sum, d) => {
      const penalty = calculatePenalty(d.reportType, d.dueDate);
      return sum + penalty.totalPenalty;
    }, 0);
    
    return {
      total,
      upcoming,
      dueSoon,
      overdue,
      submitted,
      totalPenalties,
      atRiskReports: dueSoon + overdue
    };
  }, [deadlines, overdueDeadlines]);

  return {
    deadlines,
    upcomingDeadlines,
    overdueDeadlines,
    urgentDeadlines,
    notifications,
    isLoading,
    getDaysUntil,
    getDeadlinesByStatus,
    getPenaltyInfo,
    sendReminder,
    markAsSubmitted,
    addDeadline,
    getCalendarData,
    getSummary,
    getUrgencyColor,
    getUrgencyLabel
  };
}

export default useDeadlineReminders;