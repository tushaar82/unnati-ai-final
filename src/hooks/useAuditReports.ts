import { useState, useCallback, useMemo } from 'react';
import type { AuditReport, AuditFinding, AuditRecommendation } from '@/types';

// Mock data for audit reports
const mockAuditReports: AuditReport[] = [
  {
    id: 'AUD-2025-001',
    type: 'statutory',
    title: 'Annual Statutory Audit 2024-25',
    description: 'Comprehensive statutory audit for financial year 2024-25 covering all financial transactions, compliance, and governance.',
    status: 'completed',
    period: { start: '2024-04-01', end: '2025-03-31' },
    auditor: 'M/s. Deloitte & Touche',
    auditorContact: 'audit@deloitte.com',
    dueDate: '2025-09-30',
    submittedAt: '2025-07-15',
    createdAt: '2025-04-01',
    updatedAt: '2025-07-15',
    findings: [
      {
        id: 'F-001',
        category: 'financial',
        severity: 'medium',
        title: 'Delay in TDS Deposits',
        description: 'TDS for March 2025 was deposited 3 days after the due date, attracting a penalty of ₹2,500.',
        status: 'resolved',
        assignedTo: 'Finance Manager',
        dueDate: '2025-04-30',
        createdAt: '2025-06-15',
        resolvedAt: '2025-06-20',
      },
      {
        id: 'F-002',
        category: 'compliance',
        severity: 'low',
        title: 'Incomplete Visitor Register',
        description: 'Visitor register for security purposes was not maintained for 5 days in February 2025.',
        status: 'resolved',
        assignedTo: 'Security Officer',
        dueDate: '2025-05-15',
        createdAt: '2025-06-15',
        resolvedAt: '2025-05-10',
      },
    ],
    recommendations: [
      {
        id: 'R-001',
        findingId: 'F-001',
        description: 'Implement automated reminders for TDS deposit deadlines.',
        priority: 'high',
        status: 'implemented',
        implementedAt: '2025-06-25',
        implementedBy: 'IT Department',
      },
      {
        id: 'R-002',
        findingId: 'F-002',
        description: 'Install digital visitor management system.',
        priority: 'medium',
        status: 'implemented',
        implementedAt: '2025-05-20',
        implementedBy: 'Admin Department',
      },
    ],
    documents: [
      { id: 'D-001', name: 'Audit Report Final.pdf', type: 'application/pdf', url: '#', uploadedAt: '2025-07-15', uploadedBy: 'Auditor', size: 5242880 },
      { id: 'D-002', name: 'Balance Sheet.xlsx', type: 'application/excel', url: '#', uploadedAt: '2025-07-15', uploadedBy: 'Auditor', size: 1048576 },
    ],
  },
  {
    id: 'AUD-2025-002',
    type: 'cbse',
    title: 'CBSE Affiliation Renewal Audit',
    description: 'Mandatory CBSE affiliation compliance audit covering infrastructure, academic standards, and documentation.',
    status: 'under_review',
    period: { start: '2025-01-01', end: '2025-12-31' },
    auditor: 'CBSE Inspection Team',
    dueDate: '2025-12-31',
    createdAt: '2025-08-01',
    updatedAt: '2025-08-15',
    findings: [
      {
        id: 'F-003',
        category: 'infrastructure',
        severity: 'high',
        title: 'Science Lab Equipment Shortage',
        description: 'Physics and Chemistry labs lack 30% of required equipment as per CBSE norms.',
        status: 'in_progress',
        assignedTo: 'Lab Incharge',
        dueDate: '2025-10-31',
        createdAt: '2025-08-10',
      },
      {
        id: 'F-004',
        category: 'academic',
        severity: 'medium',
        title: 'Teacher Qualification Gap',
        description: '3 teachers in Mathematics department lack B.Ed qualification.',
        status: 'open',
        assignedTo: 'Principal',
        dueDate: '2025-12-31',
        createdAt: '2025-08-10',
      },
    ],
    recommendations: [
      {
        id: 'R-003',
        findingId: 'F-003',
        description: 'Procure required lab equipment worth ₹15 Lakhs before next inspection.',
        priority: 'high',
        status: 'pending',
      },
      {
        id: 'R-004',
        findingId: 'F-004',
        description: 'Enroll teachers in B.Ed distance learning program or hire qualified staff.',
        priority: 'high',
        status: 'pending',
      },
    ],
    documents: [
      { id: 'D-003', name: 'CBSE Inspection Report.pdf', type: 'application/pdf', url: '#', uploadedAt: '2025-08-10', uploadedBy: 'CBSE Team', size: 3145728 },
    ],
  },
  {
    id: 'AUD-2025-003',
    type: 'internal',
    title: 'Q1 2025 Internal Audit',
    description: 'Quarterly internal audit covering fee collection, expense management, and internal controls.',
    status: 'in_progress',
    period: { start: '2025-04-01', end: '2025-06-30' },
    auditor: 'Internal Audit Committee',
    dueDate: '2025-07-31',
    createdAt: '2025-07-01',
    updatedAt: '2025-07-20',
    findings: [],
    recommendations: [],
    documents: [],
  },
  {
    id: 'AUD-2025-004',
    type: 'tax',
    title: 'Income Tax Assessment FY 2023-24',
    description: 'Response to Income Tax Department assessment notice for FY 2023-24.',
    status: 'draft',
    period: { start: '2023-04-01', end: '2024-03-31' },
    auditor: 'M/s. Tax Consultants Pvt Ltd',
    dueDate: '2025-08-15',
    createdAt: '2025-07-25',
    updatedAt: '2025-07-25',
    findings: [],
    recommendations: [],
    documents: [],
  },
];

export function useAuditReports() {
  const [reports, setReports] = useState<AuditReport[]>(mockAuditReports);
  const [isLoading, setIsLoading] = useState(false);

  // Get summary statistics
  const stats = useMemo(() => {
    const totalReports = reports.length;
    const pendingReports = reports.filter(r => r.status === 'draft' || r.status === 'in_progress').length;
    const completedReports = reports.filter(r => r.status === 'completed' || r.status === 'submitted').length;
    const totalFindings = reports.reduce((acc, r) => acc + r.findings.length, 0);
    const openFindings = reports.reduce((acc, r) => acc + r.findings.filter(f => f.status === 'open' || f.status === 'in_progress').length, 0);
    const criticalFindings = reports.reduce((acc, r) => acc + r.findings.filter(f => f.severity === 'critical' && f.status !== 'resolved').length, 0);

    return {
      totalReports,
      pendingReports,
      completedReports,
      totalFindings,
      openFindings,
      criticalFindings,
    };
  }, [reports]);

  // Filter reports
  const filterReports = useCallback((filters: {
    type?: string;
    status?: string;
    severity?: string;
  }) => {
    return reports.filter(report => {
      if (filters.type && report.type !== filters.type) return false;
      if (filters.status && report.status !== filters.status) return false;
      if (filters.severity) {
        const hasSeverity = report.findings.some(f => f.severity === filters.severity);
        if (!hasSeverity) return false;
      }
      return true;
    });
  }, [reports]);

  // Create new report
  const createReport = useCallback((data: Partial<AuditReport>) => {
    const newReport: AuditReport = {
      id: `AUD-${new Date().getFullYear()}-${String(reports.length + 1).padStart(3, '0')}`,
      type: data.type || 'internal',
      title: data.title || 'New Audit Report',
      description: data.description || '',
      status: 'draft',
      period: data.period || { start: new Date().toISOString(), end: new Date().toISOString() },
      dueDate: data.dueDate || new Date().toISOString(),
      auditor: data.auditor,
      auditorContact: data.auditorContact,
      findings: [],
      recommendations: [],
      documents: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setReports(prev => [newReport, ...prev]);
    return newReport;
  }, [reports.length]);

  // Add finding to report
  const addFinding = useCallback((reportId: string, finding: Partial<AuditFinding>) => {
    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;
      const newFinding: AuditFinding = {
        id: `F-${String(report.findings.length + 1).padStart(3, '0')}`,
        category: finding.category || 'operational',
        severity: finding.severity || 'low',
        title: finding.title || '',
        description: finding.description || '',
        status: 'open',
        assignedTo: finding.assignedTo,
        dueDate: finding.dueDate,
        createdAt: new Date().toISOString(),
        attachments: finding.attachments,
      };
      return {
        ...report,
        findings: [...report.findings, newFinding],
        updatedAt: new Date().toISOString(),
      };
    }));
  }, []);

  // Update finding status
  const updateFindingStatus = useCallback((reportId: string, findingId: string, status: AuditFinding['status']) => {
    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;
      return {
        ...report,
        findings: report.findings.map(f => 
          f.id === findingId ? { 
            ...f, 
            status, 
            resolvedAt: status === 'resolved' ? new Date().toISOString() : f.resolvedAt 
          } : f
        ),
        updatedAt: new Date().toISOString(),
      };
    }));
  }, []);

  // Submit report
  const submitReport = useCallback((reportId: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: 'submitted', submittedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        : report
    ));
  }, []);

  // Generate report PDF
  const generateReport = useCallback((reportId: string) => {
    return new Promise<Blob>((resolve) => {
      setTimeout(() => {
        const mockPdf = new Blob(['Mock PDF content'], { type: 'application/pdf' });
        resolve(mockPdf);
      }, 1500);
    });
  }, []);

  return {
    reports,
    stats,
    isLoading,
    filterReports,
    createReport,
    addFinding,
    updateFindingStatus,
    submitReport,
    generateReport,
  };
}
