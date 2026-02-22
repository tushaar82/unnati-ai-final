import { useState, useCallback, useMemo } from 'react';
import type { GSTCompliance, GSTSummary } from '@/types';

// Mock data for GST compliance
const mockGSTReturns: GSTCompliance[] = [
  {
    id: 'GST-2025-04-GSTR1',
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    returnType: 'GSTR1',
    period: '2025-04',
    dueDate: '2025-05-11',
    filingDate: '2025-05-08',
    status: 'filed',
    taxableValue: 4250000,
    cgst: 382500,
    sgst: 382500,
    igst: 0,
    totalTax: 765000,
    lateFees: 0,
    interest: 0,
    reconciliationStatus: 'matched',
    documents: [
      { id: 'INV-001', type: 'invoice', number: 'INV/2025/001', date: '2025-04-05', amount: 150000, gstAmount: 27000, vendor: 'Stationery Supplier' },
      { id: 'INV-002', type: 'invoice', number: 'INV/2025/002', date: '2025-04-12', amount: 250000, gstAmount: 45000, vendor: 'IT Solutions Pvt Ltd' },
    ],
  },
  {
    id: 'GST-2025-04-GSTR3B',
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    returnType: 'GSTR3B',
    period: '2025-04',
    dueDate: '2025-05-20',
    filingDate: '2025-05-18',
    status: 'filed',
    taxableValue: 4250000,
    cgst: 382500,
    sgst: 382500,
    igst: 0,
    totalTax: 765000,
    lateFees: 0,
    interest: 0,
    reconciliationStatus: 'matched',
    documents: [],
  },
  {
    id: 'GST-2025-05-GSTR1',
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    returnType: 'GSTR1',
    period: '2025-05',
    dueDate: '2025-06-11',
    status: 'pending',
    taxableValue: 4100000,
    cgst: 369000,
    sgst: 369000,
    igst: 0,
    totalTax: 738000,
    lateFees: 0,
    interest: 0,
    reconciliationStatus: 'pending',
    documents: [],
  },
  {
    id: 'GST-2025-05-GSTR3B',
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    returnType: 'GSTR3B',
    period: '2025-05',
    dueDate: '2025-06-20',
    status: 'pending',
    taxableValue: 4100000,
    cgst: 369000,
    sgst: 369000,
    igst: 0,
    totalTax: 738000,
    lateFees: 0,
    interest: 0,
    reconciliationStatus: 'pending',
    documents: [],
  },
  {
    id: 'GST-2025-03-GSTR1',
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    returnType: 'GSTR1',
    period: '2025-03',
    dueDate: '2025-04-11',
    filingDate: '2025-04-15',
    status: 'late',
    taxableValue: 4500000,
    cgst: 405000,
    sgst: 405000,
    igst: 0,
    totalTax: 810000,
    lateFees: 5000,
    interest: 1620,
    reconciliationStatus: 'matched',
    documents: [],
  },
  {
    id: 'GST-2025-02-GSTR3B',
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    returnType: 'GSTR3B',
    period: '2025-02',
    dueDate: '2025-03-20',
    filingDate: '2025-03-20',
    status: 'filed',
    taxableValue: 4350000,
    cgst: 391500,
    sgst: 391500,
    igst: 0,
    totalTax: 783000,
    lateFees: 0,
    interest: 0,
    reconciliationStatus: 'matched',
    documents: [],
  },
];

const mockSummary: GSTSummary = {
  totalOutputTax: 4599000,
  totalInputTax: 1845000,
  netTaxLiability: 2754000,
  totalCollections: 45000000,
  exemptedCollections: 18000000,
  taxableCollections: 27000000,
  monthlyData: [
    { month: 'Jan 2025', taxableValue: 4200000, cgst: 378000, sgst: 378000, igst: 0, totalTax: 756000, status: 'filed', trend: 'up' },
    { month: 'Feb 2025', taxableValue: 4350000, cgst: 391500, sgst: 391500, igst: 0, totalTax: 783000, status: 'filed', trend: 'up' },
    { month: 'Mar 2025', taxableValue: 4500000, cgst: 405000, sgst: 405000, igst: 0, totalTax: 810000, status: 'filed', trend: 'up' },
    { month: 'Apr 2025', taxableValue: 4250000, cgst: 382500, sgst: 382500, igst: 0, totalTax: 765000, status: 'filed', trend: 'down' },
    { month: 'May 2025', taxableValue: 4100000, cgst: 369000, sgst: 369000, igst: 0, totalTax: 738000, status: 'pending', trend: 'down' },
  ],
};

export function useGSTCompliance() {
  const [returns, setReturns] = useState<GSTCompliance[]>(mockGSTReturns);
  const [summary, setSummary] = useState<GSTSummary>(mockSummary);
  const [isLoading, setIsLoading] = useState(false);

  // Get statistics
  const stats = useMemo(() => {
    const filedReturns = returns.filter(r => r.status === 'filed').length;
    const pendingReturns = returns.filter(r => r.status === 'pending').length;
    const overdueReturns = returns.filter(r => r.status === 'overdue').length;
    const lateReturns = returns.filter(r => r.status === 'late').length;
    const totalLateFees = returns.reduce((acc, r) => acc + (r.lateFees || 0), 0);
    const totalInterest = returns.reduce((acc, r) => acc + (r.interest || 0), 0);

    return {
      filedReturns,
      pendingReturns,
      overdueReturns,
      lateReturns,
      totalLateFees,
      totalInterest,
      totalPenalties: totalLateFees + totalInterest,
    };
  }, [returns]);

  // Filter returns
  const filterReturns = useCallback((filters: {
    returnType?: string;
    status?: string;
    period?: string;
  }) => {
    return returns.filter(ret => {
      if (filters.returnType && ret.returnType !== filters.returnType) return false;
      if (filters.status && ret.status !== filters.status) return false;
      if (filters.period && !ret.period.startsWith(filters.period)) return false;
      return true;
    });
  }, [returns]);

  // File a return
  const fileReturn = useCallback((returnId: string) => {
    setReturns(prev => prev.map(ret => 
      ret.id === returnId 
        ? { 
            ...ret, 
            status: 'filed', 
            filingDate: new Date().toISOString().split('T')[0],
          }
        : ret
    ));
  }, []);

  // Get upcoming due dates
  const getUpcomingDueDates = useCallback(() => {
    const today = new Date();
    const next30Days = new Date();
    next30Days.setDate(today.getDate() + 30);

    return returns
      .filter(r => r.status === 'pending' && new Date(r.dueDate) <= next30Days)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5);
  }, [returns]);

  // Generate GSTR report
  const generateGSTRReport = useCallback((returnType: string, period: string) => {
    return new Promise<Blob>((resolve) => {
      setTimeout(() => {
        const mockJson = JSON.stringify({ returnType, period, data: 'mock' });
        const blob = new Blob([mockJson], { type: 'application/json' });
        resolve(blob);
      }, 1000);
    });
  }, []);

  // Get tax calculation preview
  const getTaxPreview = useCallback((period: string) => {
    const monthReturns = returns.filter(r => r.period === period);
    const gstr1 = monthReturns.find(r => r.returnType === 'GSTR1');
    const gstr3b = monthReturns.find(r => r.returnType === 'GSTR3B');

    return {
      taxableValue: gstr1?.taxableValue || 0,
      cgst: gstr1?.cgst || 0,
      sgst: gstr1?.sgst || 0,
      igst: gstr1?.igst || 0,
      totalTax: gstr1?.totalTax || 0,
      reconciled: gstr1?.reconciliationStatus === 'matched' && gstr3b?.reconciliationStatus === 'matched',
    };
  }, [returns]);

  // Validate GSTIN
  const validateGSTIN = useCallback((gstin: string) => {
    // Basic GSTIN validation: 15 characters, alphanumeric
    const pattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return pattern.test(gstin);
  }, []);

  return {
    returns,
    summary,
    stats,
    isLoading,
    filterReturns,
    fileReturn,
    getUpcomingDueDates,
    generateGSTRReport,
    getTaxPreview,
    validateGSTIN,
  };
}
