import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileSearch,
  Plus,
  Filter,
  Download,
  CheckCircle,
  AlertCircle,
  Clock,
  ChevronRight,
  Shield,
  TrendingUp,
  AlertTriangle,
  FileText,
  Calendar,
  User,
  Search,
  X,
} from 'lucide-react';
import { useAuditReports } from '@/hooks/useAuditReports';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn, formatDate, formatCurrency } from '@/lib/utils';
import type { AuditReport, AuditFinding } from '@/types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const severityColors = {
  critical: 'bg-red-100 text-red-700 border-red-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-blue-100 text-blue-700 border-blue-200',
};

const statusColors = {
  draft: 'bg-slate-100 text-slate-700',
  in_progress: 'bg-blue-100 text-blue-700',
  under_review: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  submitted: 'bg-emerald-100 text-emerald-700',
};

const typeLabels: Record<string, string> = {
  internal: 'Internal Audit',
  external: 'External Audit',
  statutory: 'Statutory Audit',
  cbse: 'CBSE Audit',
  tax: 'Tax Audit',
};

export const AuditReports: React.FC = () => {
  const { reports, stats, createReport, updateFindingStatus, generateReport } = useAuditReports();
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedReport, setSelectedReport] = useState<AuditReport | null>(null);
  const [showNewReportDialog, setShowNewReportDialog] = useState(false);

  const filteredReports = reports.filter(report => {
    if (filterType !== 'all' && report.type !== filterType) return false;
    if (filterStatus !== 'all' && report.status !== filterStatus) return false;
    return true;
  });

  const statCards = [
    { 
      title: 'Total Audits', 
      value: stats.totalReports, 
      icon: FileSearch, 
      color: 'bg-blue-500',
      trend: '+12% from last year'
    },
    { 
      title: 'Pending', 
      value: stats.pendingReports, 
      icon: Clock, 
      color: 'bg-amber-500',
      trend: 'Requires attention'
    },
    { 
      title: 'Completed', 
      value: stats.completedReports, 
      icon: CheckCircle, 
      color: 'bg-emerald-500',
      trend: 'On track'
    },
    { 
      title: 'Open Findings', 
      value: stats.openFindings, 
      icon: AlertTriangle, 
      color: 'bg-red-500',
      trend: stats.criticalFindings > 0 ? `${stats.criticalFindings} critical` : 'All good'
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Audit Reports</h1>
          <p className="text-slate-600 mt-1">Comprehensive audit management and compliance tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export All
          </Button>
          <Dialog open={showNewReportDialog} onOpenChange={setShowNewReportDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                New Audit
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Audit Report</DialogTitle>
              </DialogHeader>
              <NewAuditForm onClose={() => setShowNewReportDialog(false)} onSubmit={createReport} />
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="border-slate-200 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.trend}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg">
          <Filter className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-600">Filter:</span>
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm bg-transparent border-none focus:outline-none text-slate-900"
          >
            <option value="all">All Types</option>
            <option value="statutory">Statutory</option>
            <option value="cbse">CBSE</option>
            <option value="internal">Internal</option>
            <option value="tax">Tax</option>
          </select>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg">
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm bg-transparent border-none focus:outline-none text-slate-900"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="in_progress">In Progress</option>
            <option value="under_review">Under Review</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </motion.div>

      {/* Reports Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReports.map((report) => (
          <Card 
            key={report.id} 
            className="border-slate-200 hover:shadow-lg transition-all cursor-pointer group"
            onClick={() => setSelectedReport(report)}
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg text-slate-900">{report.title}</CardTitle>
                    <p className="text-sm text-slate-500">{typeLabels[report.type]} • {report.id}</p>
                  </div>
                </div>
                <Badge className={statusColors[report.status]}>
                  {report.status.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-600 line-clamp-2">{report.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">
                    {formatDate(report.period.start)} - {formatDate(report.period.end)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{report.auditor || 'Not assigned'}</span>
                </div>
              </div>

              {report.findings.length > 0 && (
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Findings</span>
                    <span className="text-sm text-slate-500">{report.findings.filter(f => f.status === 'resolved').length}/{report.findings.length} resolved</span>
                  </div>
                  <div className="flex gap-2">
                    {['critical', 'high', 'medium', 'low'].map(severity => {
                      const count = report.findings.filter(f => f.severity === severity).length;
                      if (count === 0) return null;
                      return (
                        <Badge key={severity} variant="outline" className={severityColors[severity as keyof typeof severityColors]}>
                          {count} {severity}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="w-4 h-4" />
                  Due: {formatDate(report.dueDate)}
                </div>
                <Button variant="ghost" size="sm" className="gap-1 group-hover:text-blue-600">
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Report Detail Dialog */}
      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedReport && (
            <AuditReportDetail 
              report={selectedReport} 
              onUpdateFinding={updateFindingStatus}
              onGenerateReport={generateReport}
            />
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

// New Audit Form Component
const NewAuditForm: React.FC<{ onClose: () => void; onSubmit: (data: any) => void }> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'internal',
    description: '',
    auditor: '',
    dueDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      period: {
        start: new Date().toISOString(),
        end: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      },
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div>
        <label className="text-sm font-medium text-slate-700">Audit Title</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Q3 2025 Internal Audit"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-slate-700">Type</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="internal">Internal</option>
            <option value="external">External</option>
            <option value="statutory">Statutory</option>
            <option value="cbse">CBSE</option>
            <option value="tax">Tax</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Due Date</label>
          <input
            type="date"
            required
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">Auditor/Firm</label>
        <input
          type="text"
          value={formData.auditor}
          onChange={(e) => setFormData({ ...formData, auditor: e.target.value })}
          className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., M/s. Deloitte & Touche"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">Description</label>
        <textarea
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Brief description of the audit scope..."
        />
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">Create Audit</Button>
      </div>
    </form>
  );
};

// Audit Report Detail Component
const AuditReportDetail: React.FC<{
  report: AuditReport;
  onUpdateFinding: (reportId: string, findingId: string, status: AuditFinding['status']) => void;
  onGenerateReport: (reportId: string) => Promise<Blob>;
}> = ({ report, onUpdateFinding, onGenerateReport }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'findings' | 'documents'>('overview');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    const blob = await onGenerateReport(report.id);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.id}-Report.pdf`;
    a.click();
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      <DialogHeader>
        <div className="flex items-start justify-between">
          <div>
            <DialogTitle className="text-2xl">{report.title}</DialogTitle>
            <p className="text-slate-500 mt-1">{report.id} • {typeLabels[report.type]}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={statusColors[report.status]}>
              {report.status.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </div>
      </DialogHeader>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-200">
        {['overview', 'findings', 'documents'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={cn(
              'pb-2 text-sm font-medium capitalize transition-colors',
              activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500">Audit Period</p>
              <p className="font-medium text-slate-900">
                {formatDate(report.period.start)} - {formatDate(report.period.end)}
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500">Due Date</p>
              <p className="font-medium text-slate-900">{formatDate(report.dueDate)}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500">Auditor</p>
              <p className="font-medium text-slate-900">{report.auditor || 'Not assigned'}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500">Contact</p>
              <p className="font-medium text-slate-900">{report.auditorContact || 'N/A'}</p>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-slate-900 mb-2">Description</h4>
            <p className="text-slate-600">{report.description}</p>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleDownload} disabled={isGenerating} className="gap-2">
              <Download className="w-4 h-4" />
              {isGenerating ? 'Generating...' : 'Download Report'}
            </Button>
          </div>
        </div>
      )}

      {/* Findings Tab */}
      {activeTab === 'findings' && (
        <div className="space-y-4">
          {report.findings.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
              <p>No findings recorded for this audit</p>
            </div>
          ) : (
            report.findings.map((finding) => (
              <Card key={finding.id} className="border-slate-200">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={severityColors[finding.severity]}>
                          {finding.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{finding.category}</Badge>
                      </div>
                      <h4 className="font-medium text-slate-900">{finding.title}</h4>
                      <p className="text-sm text-slate-600 mt-1">{finding.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-sm text-slate-500">
                        <span>Assigned: {finding.assignedTo || 'Unassigned'}</span>
                        <span>Due: {finding.dueDate ? formatDate(finding.dueDate) : 'No due date'}</span>
                      </div>
                    </div>
                    <select
                      value={finding.status}
                      onChange={(e) => onUpdateFinding(report.id, finding.id, e.target.value as any)}
                      className="ml-4 px-3 py-1 border border-slate-200 rounded-lg text-sm"
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="accepted">Accepted</option>
                    </select>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <div className="space-y-4">
          {report.documents.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <FileText className="w-12 h-12 mx-auto mb-3" />
              <p>No documents attached</p>
            </div>
          ) : (
            report.documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-medium text-slate-900">{doc.name}</p>
                    <p className="text-sm text-slate-500">
                      {(doc.size / 1024 / 1024).toFixed(2)} MB • Uploaded by {doc.uploadedBy}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
