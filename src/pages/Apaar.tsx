import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  IdCard,
  CheckCircle2,
  AlertCircle,
  Upload,
  Download,
  FileText,
  Filter,
  X,
  Check,
} from 'lucide-react';
import { useApaar } from '@/hooks/useApaar';
import { cn, isValidApaarId, formatNumber } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { classOptions, sectionOptions } from '@/data/mockData';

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

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
};

const steps = [
  { id: 'entry', label: 'Data Entry', icon: Upload },
  { id: 'validation', label: 'Validation', icon: CheckCircle2 },
  { id: 'export', label: 'Export', icon: Download },
];

export const Apaar: React.FC = () => {
  const { entries, isLoading, stats, validationResult, fetchEntries, bulkEnterApaar, validateEntries, generateExport } = useApaar();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedEntries, setSelectedEntries] = useState<Set<string>>(new Set());
  const [editedApaarIds, setEditedApaarIds] = useState<Record<string, string>>({});
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [exportData, setExportData] = useState<{ xmlUrl: string; csvUrl: string; pdfUrl: string } | null>(null);
  const [filters, setFilters] = useState({ status: '', class: '', section: '' });
  const [isValidating, setIsValidating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    fetchEntries(filters);
  }, [filters, fetchEntries]);

  const handleSelectAll = () => {
    if (selectedEntries.size === entries.length) {
      setSelectedEntries(new Set());
    } else {
      setSelectedEntries(new Set(entries.map(e => e.id)));
    }
  };

  const handleSelectEntry = (id: string) => {
    const newSet = new Set(selectedEntries);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedEntries(newSet);
  };

  const handleApaarChange = (entryId: string, value: string) => {
    setEditedApaarIds(prev => ({ ...prev, [entryId]: value }));
  };

  const handleBulkSave = async () => {
    const updates = Object.entries(editedApaarIds)
      .filter(([_, apaarId]) => apaarId && isValidApaarId(apaarId))
      .map(([entryId, apaarId]) => {
        const entry = entries.find(e => e.id === entryId);
        return { studentId: entry?.studentId || '', apaarId };
      });

    if (updates.length > 0) {
      await bulkEnterApaar(updates);
      setEditedApaarIds({});
      setSelectedEntries(new Set());
    }
  };

  const handleValidate = async () => {
    setIsValidating(true);
    await validateEntries();
    setIsValidating(false);
    setCurrentStep(1);
  };

  const handleExport = async () => {
    setIsExporting(true);
    const result = await generateExport();
    if (result.success && result.data) {
      setExportData(result.data);
      setShowExportDialog(true);
      setCurrentStep(2);
    }
    setIsExporting(false);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
      entered: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      validated: 'text-blue-600 bg-blue-50 text-blue-600 border-cyan-500/20',
      submitted: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
      verified: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    };
    return colors[status] || colors.pending;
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
          <h1 className="text-2xl font-bold text-slate-900">APAAR ID Registry</h1>
          <p className="text-slate-600 mt-1">
            Manage Automated Permanent Academic Account Registry IDs for students
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleValidate}
            disabled={isValidating || stats.entered === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            {isValidating ? <span className="animate-spin">↻</span> : <CheckCircle2 className="w-4 h-4" />}
            Validate
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting || stats.validated === 0}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            {isExporting ? <span className="animate-spin">↻</span> : <Download className="w-4 h-4" />}
            Export
          </button>
        </div>
      </div>

      {/* Stepper */}
      <motion.div variants={itemVariants} className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <React.Fragment key={step.id}>
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                      isActive && 'bg-blue-600 text-white',
                      isCompleted && 'bg-emerald-500 text-white',
                      !isActive && !isCompleted && 'bg-slate-700 text-slate-400'
                    )}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <div className="hidden sm:block">
                    <p className={cn(
                      'text-sm font-medium',
                      isActive && 'text-blue-600',
                      isCompleted && 'text-emerald-400',
                      !isActive && !isCompleted && 'text-slate-500'
                    )}>
                      Step {index + 1}
                    </p>
                    <p className="text-xs text-slate-400">{step.label}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-4 bg-slate-700">
                    <div
                      className={cn(
                        'h-full transition-all duration-500',
                        isCompleted ? 'bg-emerald-500 w-full' : 'w-0'
                      )}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'slate' },
          { label: 'Pending', value: stats.pending, color: 'amber' },
          { label: 'Entered', value: stats.entered, color: 'blue' },
          { label: 'Validated', value: stats.validated, color: 'cyan' },
          { label: 'Submitted', value: stats.submitted, color: 'emerald' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className={cn(
              'bg-white border border-slate-200 rounded-xl p-4 text-center',
              `hover:border-${stat.color}-500/30 transition-colors`
            )}
          >
            <p className={cn(`text-2xl font-bold text-${stat.color}-400`)}>{formatNumber(stat.value)}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Validation Results */}
      {validationResult && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className={cn(
            'p-4 rounded-xl border',
            validationResult.invalid === 0
              ? 'bg-emerald-500/10 border-emerald-500/30'
              : 'bg-amber-500/10 border-amber-500/30'
          )}
        >
          <div className="flex items-center gap-3">
            {validationResult.invalid === 0 ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-400" />
            )}
            <div>
              <p className={validationResult.invalid === 0 ? 'text-emerald-400' : 'text-amber-400'}>
                Validation Complete: {validationResult.valid} valid, {validationResult.invalid} invalid
              </p>
              {validationResult.errors.length > 0 && (
                <p className="text-xs text-slate-600 mt-1">
                  {validationResult.errors.length} errors found
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-400">Filter by:</span>
        </div>
        <select
          value={filters.status}
          onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          className="h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="entered">Entered</option>
          <option value="validated">Validated</option>
          <option value="submitted">Submitted</option>
        </select>
        <select
          value={filters.class}
          onChange={(e) => setFilters(prev => ({ ...prev, class: e.target.value }))}
          className="h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
        >
          <option value="">All Classes</option>
          {classOptions.map(c => <option key={c} value={c}>Class {c}</option>)}
        </select>
        <select
          value={filters.section}
          onChange={(e) => setFilters(prev => ({ ...prev, section: e.target.value }))}
          className="h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
        >
          <option value="">All Sections</option>
          {sectionOptions.map(s => <option key={s} value={s}>Section {s}</option>)}
        </select>
        {(filters.status || filters.class || filters.section) && (
          <button
            onClick={() => setFilters({ status: '', class: '', section: '' })}
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>

      {/* Bulk Actions */}
      {selectedEntries.size > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between p-3 text-blue-600 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <span className="text-sm text-blue-600">
            {selectedEntries.size} student(s) selected
          </span>
          <button
            onClick={handleBulkSave}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
          >
            Save APAAR IDs
          </button>
        </motion.div>
      )}

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedEntries.size === entries.length && entries.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-blue-600 focus:ring-blue-500/20"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Student</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Class</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">UDISE PEN</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">APAAR ID</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-4" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-10 w-48" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-8 w-32" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-6 w-20" /></td>
                  </tr>
                ))
              ) : entries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                        <IdCard className="w-8 h-8 text-slate-500" />
                      </div>
                      <p className="text-slate-600">No entries found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                entries.map((entry) => (
                  <motion.tr
                    key={entry.id}
                    variants={rowVariants}
                    className={cn(
                      'hover:bg-slate-100/30 transition-colors',
                      selectedEntries.has(entry.id) && 'bg-blue-600/5'
                    )}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedEntries.has(entry.id)}
                        onChange={() => handleSelectEntry(entry.id)}
                        className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-blue-600 focus:ring-blue-500/20"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{entry.studentName}</p>
                        <p className="text-xs text-slate-500">{entry.studentId}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-slate-700">Class {entry.class}-{entry.section}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-slate-400">{entry.udisePen}</span>
                    </td>
                    <td className="px-4 py-3">
                      {entry.status === 'pending' ? (
                        <input
                          type="text"
                          value={editedApaarIds[entry.id] || entry.apaarId || ''}
                          onChange={(e) => handleApaarChange(entry.id, e.target.value)}
                          placeholder="Enter 12-digit ID"
                          maxLength={12}
                          className={cn(
                            'w-32 px-3 py-1.5 bg-slate-800 border rounded-lg text-sm font-mono focus:outline-none transition-colors',
                            editedApaarIds[entry.id] && !isValidApaarId(editedApaarIds[entry.id])
                              ? 'border-red-500/50 text-red-400'
                              : 'border-slate-700 text-white focus:border-blue-500'
                          )}
                        />
                      ) : (
                        <span className="text-sm font-mono text-emerald-400">{entry.apaarId}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={getStatusColor(entry.status)}>
                        {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                      </Badge>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="bg-white border-slate-200 text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-xl text-emerald-400">Export Generated</DialogTitle>
            <DialogDescription className="text-slate-600">
              Your APAAR ID documentation package is ready for download
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            {exportData && (
              <>
                <a
                  href={exportData.xmlUrl}
                  download
                  className="flex items-center justify-between p-4 bg-slate-100 rounded-lg hover:bg-slate-100/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">APAAR Registry XML</p>
                      <p className="text-xs text-slate-400">For UDISE+ portal upload</p>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
                </a>
                <a
                  href={exportData.csvUrl}
                  download
                  className="flex items-center justify-between p-4 bg-slate-100 rounded-lg hover:bg-slate-100/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-emerald-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Bulk Upload CSV</p>
                      <p className="text-xs text-slate-400">For batch processing</p>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
                </a>
                <a
                  href={exportData.pdfUrl}
                  download
                  className="flex items-center justify-between p-4 bg-slate-100 rounded-lg hover:bg-slate-100/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-red-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Verification Report</p>
                      <p className="text-xs text-slate-400">PDF for school records</p>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
                </a>
              </>
            )}
          </div>
          <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <p className="text-sm text-amber-400">
              <AlertCircle className="w-4 h-4 inline mr-2" />
              After downloading, manually upload these files to the UDISE+ portal
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};
