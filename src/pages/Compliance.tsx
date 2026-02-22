import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileSpreadsheet,
  FileCode,
  File,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { useCompliance } from '@/hooks/useCompliance';
import type { ComplianceReport } from '@/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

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

const reportTypes = [
  { id: 'udise', label: 'UDISE+', description: 'Unified District Information System for Education', icon: FileSpreadsheet, color: 'cyan' },
  { id: 'apaar', label: 'APAAR Registry', description: 'Automated Permanent Academic Account Registry', icon: FileCode, color: 'emerald' },
  { id: 'ncrf', label: 'NCrF Credits', description: 'National Credit Framework statements', icon: FileText, color: 'violet' },
  { id: 'cbse', label: 'CBSE PARAKH', description: 'Holistic Progress Card in CBSE format', icon: File, color: 'amber' },
  { id: 'vsk', label: 'Vidya Samiksha', description: 'Performance analytics for VSK', icon: FileSpreadsheet, color: 'blue' },
];

const formatIcons: Record<string, React.ElementType> = {
  xml: FileCode,
  csv: FileSpreadsheet,
  pdf: File,
  json: FileCode,
};

export const Compliance: React.FC = () => {
  const { reports, isLoading, stats, generateReport, submitReport } = useCompliance();
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ComplianceReport | null>(null);
  const [newReportType, setNewReportType] = useState('');
  const [newReportFormat, setNewReportFormat] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [governmentRef, setGovernmentRef] = useState('');

  const handleGenerate = async () => {
    if (!newReportType || !newReportFormat) return;
    setIsGenerating(true);
    await generateReport(newReportType, newReportFormat);
    setIsGenerating(false);
    setShowGenerateDialog(false);
    setNewReportType('');
    setNewReportFormat('');
  };

  const handleSubmitClick = (report: ComplianceReport) => {
    setSelectedReport(report);
    setShowSubmitDialog(true);
  };

  const handleSubmit = async () => {
    if (selectedReport && governmentRef) {
      await submitReport(selectedReport.id, governmentRef);
      setShowSubmitDialog(false);
      setGovernmentRef('');
      setSelectedReport(null);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
      generating: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
      ready: 'text-blue-600 bg-blue-50 text-blue-600 border-cyan-500/20',
      submitted: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'ready':
        return <Download className="w-4 h-4 text-blue-600" />;
      case 'generating':
        return <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />;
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
          <h1 className="text-2xl font-bold text-slate-900">Compliance Reports</h1>
          <p className="text-slate-600 mt-1">
            Generate and manage government compliance reports for UDISE+, APAAR, NCrF, and more
          </p>
        </div>
        <button
          onClick={() => setShowGenerateDialog(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reports', value: stats.total, color: 'slate' },
          { label: 'Pending', value: stats.pending, color: 'amber' },
          { label: 'Ready', value: stats.ready, color: 'cyan' },
          { label: 'Submitted', value: stats.submitted, color: 'emerald' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="bg-white border border-slate-200 rounded-xl p-4 text-center"
          >
            <p className={`text-2xl font-bold text-${stat.color}-400`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Report Types */}
      <motion.div variants={itemVariants}>
        <h3 className="text-lg font-semibold text-white mb-4">Available Report Types</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reportTypes.map((type) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.id}
                whileHover={{ y: -4 }}
                className={cn(
                  'p-5 bg-white border border-slate-200 rounded-xl cursor-pointer',
                  'hover:border-slate-600 transition-all group'
                )}
                onClick={() => {
                  setNewReportType(type.id);
                  setShowGenerateDialog(true);
                }}
              >
                <div className="flex items-start gap-4">
                  <div className={cn(`w-12 h-12 rounded-xl bg-${type.color}-500/10 flex items-center justify-center group-hover:scale-110 transition-transform`)}>
                    <Icon className={cn(`w-6 h-6 text-${type.color}-400`)} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-white">{type.label}</h4>
                    <p className="text-xs text-slate-600 mt-1">{type.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-slate-900 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Reports */}
      <motion.div variants={itemVariants}>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Reports</h3>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Report</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Format</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Records</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3"><Skeleton className="h-10 w-48" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                      <td className="px-4 py-3 text-center"><Skeleton className="h-6 w-12 mx-auto" /></td>
                      <td className="px-4 py-3 text-center"><Skeleton className="h-4 w-16 mx-auto" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-6 w-20" /></td>
                      <td className="px-4 py-3"><Skeleton className="h-8 w-8 ml-auto" /></td>
                    </tr>
                  ))
                ) : reports.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                          <FileText className="w-8 h-8 text-slate-500" />
                        </div>
                        <p className="text-slate-600">No reports generated yet</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  reports.map((report) => {
                    const FormatIcon = formatIcons[report.format] || File;
                    return (
                      <motion.tr
                        key={report.id}
                        variants={itemVariants}
                        className="hover:bg-slate-100/30 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div>
                            <p className="text-sm font-medium text-slate-900">{report.name}</p>
                            <p className="text-xs text-slate-500">{report.description}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-slate-700 uppercase">{report.type}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 rounded text-xs font-mono text-slate-400">
                            <FormatIcon className="w-3 h-3" />
                            {report.format.toUpperCase()}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-sm text-slate-700">{report.recordCount?.toLocaleString() || '-'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(report.status)}
                            <Badge variant="outline" className={getStatusColor(report.status)}>
                              {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {report.status === 'ready' && (
                              <>
                                <a
                                  href={report.fileUrl}
                                  download
                                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                                  title="Download"
                                >
                                  <Download className="w-4 h-4 text-blue-600" />
                                </a>
                                <button
                                  onClick={() => handleSubmitClick(report)}
                                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                                  title="Mark as Submitted"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                </button>
                              </>
                            )}
                            {report.status === 'submitted' && report.governmentRef && (
                              <span className="text-xs text-slate-500 font-mono">{report.governmentRef}</span>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Generate Dialog */}
      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="bg-white border-slate-200 text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-xl">Generate Report</DialogTitle>
            <DialogDescription className="text-slate-600">
              Create a new compliance report for government submission
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Report Type</label>
              <Select value={newReportType} onValueChange={setNewReportType}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {reportTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id} className="text-white">
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Export Format</label>
              <Select value={newReportFormat} onValueChange={setNewReportFormat}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="xml" className="text-white">XML</SelectItem>
                  <SelectItem value="csv" className="text-white">CSV</SelectItem>
                  <SelectItem value="pdf" className="text-white">PDF</SelectItem>
                  <SelectItem value="json" className="text-white">JSON</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowGenerateDialog(false)}
                className="px-4 py-2 bg-slate-100 text-slate-900 rounded-lg hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerate}
                disabled={!newReportType || !newReportFormat || isGenerating}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center gap-2"
              >
                {isGenerating && <RefreshCw className="w-4 h-4 animate-spin" />}
                Generate
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Submit Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="bg-white border-slate-200 text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-xl">Mark as Submitted</DialogTitle>
            <DialogDescription className="text-slate-600">
              Enter the government reference number after uploading to the portal
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Government Reference Number</label>
              <input
                type="text"
                value={governmentRef}
                onChange={(e) => setGovernmentRef(e.target.value)}
                placeholder="e.g., APAAR/DEL/2026/001234"
                className="w-full h-10 px-4 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-sm text-amber-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Make sure to upload the file to the government portal first
              </p>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowSubmitDialog(false)}
                className="px-4 py-2 bg-slate-100 text-slate-900 rounded-lg hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!governmentRef}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                Mark Submitted
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};
