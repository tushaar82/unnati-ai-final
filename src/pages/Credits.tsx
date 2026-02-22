import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  TrendingUp,
  BookOpen,
  Wrench,
  Star,
  Plus,
  Search,
  Filter,
  ChevronRight,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import type { CreditRecord } from '@/types';
import { cn, formatNumber } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

// Mock credit records for demo
const mockCreditRecords: CreditRecord[] = [
  {
    id: 'CR001',
    studentId: 'STU001',
    apaarId: '123456789012',
    academicYear: '2025-26',
    credits: {
      academic: 32,
      vocational: 8,
      experiential: 4,
      total: 44,
    },
    breakdown: [
      { category: 'academic', subject: 'Mathematics', credits: 8, hours: 120, level: 'intermediate', description: 'Algebra, Geometry, Trigonometry' },
      { category: 'academic', subject: 'Science', credits: 8, hours: 120, level: 'intermediate', description: 'Physics, Chemistry, Biology' },
      { category: 'academic', subject: 'English', credits: 8, hours: 120, level: 'intermediate', description: 'Literature and Grammar' },
      { category: 'academic', subject: 'Social Science', credits: 8, hours: 120, level: 'intermediate', description: 'History, Geography, Civics' },
      { category: 'vocational', subject: 'Computer Science', credits: 8, hours: 80, level: 'intermediate', description: 'Programming Fundamentals' },
      { category: 'experiential', subject: 'Community Service', credits: 4, hours: 40, level: 'basic', description: 'Social work and volunteering' },
    ],
    status: 'approved',
    submittedAt: '2026-01-15T00:00:00Z',
    approvedAt: '2026-01-20T00:00:00Z',
  },
  {
    id: 'CR002',
    studentId: 'STU002',
    apaarId: '123456789013',
    academicYear: '2025-26',
    credits: {
      academic: 30,
      vocational: 6,
      experiential: 6,
      total: 42,
    },
    breakdown: [
      { category: 'academic', subject: 'Mathematics', credits: 8, hours: 120, level: 'intermediate', description: 'Algebra, Geometry' },
      { category: 'academic', subject: 'Science', credits: 8, hours: 120, level: 'intermediate', description: 'Physics, Chemistry, Biology' },
      { category: 'academic', subject: 'English', credits: 8, hours: 120, level: 'intermediate', description: 'Literature and Grammar' },
      { category: 'academic', subject: 'Social Science', credits: 6, hours: 90, level: 'intermediate', description: 'History, Geography, Civics' },
      { category: 'vocational', subject: 'Home Science', credits: 6, hours: 60, level: 'basic', description: 'Cooking and Nutrition' },
      { category: 'experiential', subject: 'Sports', credits: 6, hours: 60, level: 'intermediate', description: 'Basketball and Athletics' },
    ],
    status: 'submitted',
    submittedAt: '2026-02-10T00:00:00Z',
  },
];

const creditCategories = [
  { id: 'academic', label: 'Academic', icon: BookOpen, color: 'cyan', total: 85000 },
  { id: 'vocational', label: 'Vocational', icon: Wrench, color: 'emerald', total: 25000 },
  { id: 'experiential', label: 'Experiential', icon: Star, color: 'violet', total: 10000 },
  { id: 'co-curricular', label: 'Co-curricular', icon: Award, color: 'amber', total: 5000 },
];

export const Credits: React.FC = () => {
  const [selectedRecord, setSelectedRecord] = useState<CreditRecord | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const isLoading = false;

  const handleViewRecord = (record: CreditRecord) => {
    setSelectedRecord(record);
    setShowDetailDialog(true);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
      submitted: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      approved: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
    };
    return colors[status] || colors.draft;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'submitted':
        return <Clock className="w-4 h-4 text-blue-400" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-4 lg:p-6 space-y-6 page-container"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">NCrF Credit Ledger</h1>
          <p className="text-slate-600 mt-1">
            National Credit Framework - Track academic, vocational, and experiential credits
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-100 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            <Plus className="w-4 h-4" />
            Add Credits
          </button>
        </div>
      </div>

      {/* Credit Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {creditCategories.map((category) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className={cn(
                'bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-600 transition-colors'
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400 mb-1">{category.label} Credits</p>
                  <h3 className="text-2xl font-bold text-slate-900">{formatNumber(category.total)}</h3>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className={cn('w-3 h-3', `text-${category.color}-400`)} />
                    <span className={cn('text-xs', `text-${category.color}-400`)}>+12% this year</span>
                  </div>
                </div>
                <div className={cn(`w-12 h-12 rounded-xl bg-${category.color}-500/10 flex items-center justify-center`)}>
                  <Icon className={cn(`w-6 h-6 text-${category.color}-400`)} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Total Credits Overview */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-violet-500/10 border border-slate-700 rounded-xl p-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">Total Credits Accumulated</h3>
            <p className="text-slate-400 text-sm">
              Combined academic, vocational, and experiential learning credits across all students
            </p>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">125,000</p>
              <p className="text-xs text-slate-500 mt-1">Total Credits</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-400">2,845</p>
              <p className="text-xs text-slate-500 mt-1">Students</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">44</p>
              <p className="text-xs text-slate-500 mt-1">Avg Credits/Student</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by student name or APAAR ID..."
            className="w-full h-10 pl-10 pr-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-100 transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Credit Records Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Student</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Academic Year</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Academic</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Vocational</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Experiential</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3"><Skeleton className="h-10 w-48" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-4 py-3 text-center"><Skeleton className="h-4 w-12 mx-auto" /></td>
                    <td className="px-4 py-3 text-center"><Skeleton className="h-4 w-12 mx-auto" /></td>
                    <td className="px-4 py-3 text-center"><Skeleton className="h-4 w-12 mx-auto" /></td>
                    <td className="px-4 py-3 text-center"><Skeleton className="h-4 w-12 mx-auto" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-6 w-20" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-8 w-8 ml-auto" /></td>
                  </tr>
                ))
              ) : mockCreditRecords.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                        <Award className="w-8 h-8 text-slate-500" />
                      </div>
                      <p className="text-slate-600">No credit records found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                mockCreditRecords.map((record) => (
                  <motion.tr
                    key={record.id}
                    variants={itemVariants}
                    className="hover:bg-slate-100/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-semibold text-sm">
                          {record.apaarId.slice(-4)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">Student {record.studentId}</p>
                          <p className="text-xs text-slate-500 font-mono">{record.apaarId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-slate-700">{record.academicYear}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-blue-600">{record.credits.academic}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-emerald-400">{record.credits.vocational}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-violet-400">{record.credits.experiential}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-bold text-white">{record.credits.total}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(record.status)}
                        <Badge variant="outline" className={getStatusColor(record.status)}>
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleViewRecord(record)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Credit Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl bg-white border-slate-200 text-slate-900 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">Credit Details</DialogTitle>
            <DialogDescription className="text-slate-600">
              Detailed breakdown of credits earned
            </DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-6 mt-4">
              {/* Summary */}
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 text-blue-600 bg-blue-50 border border-cyan-500/20 rounded-lg text-center">
                  <p className="text-2xl font-bold text-blue-600">{selectedRecord.credits.academic}</p>
                  <p className="text-xs text-slate-600 mt-1">Academic</p>
                </div>
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-center">
                  <p className="text-2xl font-bold text-emerald-400">{selectedRecord.credits.vocational}</p>
                  <p className="text-xs text-slate-600 mt-1">Vocational</p>
                </div>
                <div className="p-4 bg-violet-500/10 border border-violet-500/20 rounded-lg text-center">
                  <p className="text-2xl font-bold text-violet-400">{selectedRecord.credits.experiential}</p>
                  <p className="text-xs text-slate-600 mt-1">Experiential</p>
                </div>
                <div className="p-4 bg-slate-100 rounded-lg text-center">
                  <p className="text-2xl font-bold text-slate-900">{selectedRecord.credits.total}</p>
                  <p className="text-xs text-slate-600 mt-1">Total</p>
                </div>
              </div>

              {/* Breakdown */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">Credit Breakdown</h4>
                <div className="space-y-2">
                  {selectedRecord.breakdown.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-100 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          'w-2 h-2 rounded-full',
                          item.category === 'academic' && 'bg-cyan-400',
                          item.category === 'vocational' && 'bg-emerald-400',
                          item.category === 'experiential' && 'bg-violet-400',
                          item.category === 'co-curricular' && 'bg-amber-400',
                        )} />
                        <div>
                          <p className="text-sm font-medium text-slate-900">{item.subject}</p>
                          <p className="text-xs text-slate-400">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-900">{item.credits} credits</p>
                        <p className="text-xs text-slate-400">{item.hours} hours</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Info */}
              <div className="p-4 bg-slate-100 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Status</p>
                    <div className="flex items-center gap-2 mt-1">
                      {getStatusIcon(selectedRecord.status)}
                      <span className={cn(
                        'font-medium',
                        selectedRecord.status === 'approved' && 'text-emerald-400',
                        selectedRecord.status === 'submitted' && 'text-blue-400',
                        selectedRecord.status === 'rejected' && 'text-red-400',
                      )}>
                        {selectedRecord.status.charAt(0).toUpperCase() + selectedRecord.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  {selectedRecord.submittedAt && (
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Submitted</p>
                      <p className="text-sm text-slate-700">{new Date(selectedRecord.submittedAt).toLocaleDateString('en-IN')}</p>
                    </div>
                  )}
                  {selectedRecord.approvedAt && (
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Approved</p>
                      <p className="text-sm text-slate-700">{new Date(selectedRecord.approvedAt).toLocaleDateString('en-IN')}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};
