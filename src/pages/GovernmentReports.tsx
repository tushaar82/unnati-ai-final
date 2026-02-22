import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Building2,
  Users,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  Send,
  FileSpreadsheet,
  Calendar,
  Search,
  AlertTriangle,
  Wallet,
  School,
  Utensils,
  Lightbulb,
  Heart,
  Monitor,
  Accessibility,
  Target,
  Sparkles,
  Shield,
  BookOpen,
  BookCheck,
  Zap,
  Plus
} from 'lucide-react';
import { useGovernmentReports } from '@/hooks/useGovernmentReports';
import type { GovernmentReport } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const reportTypeIcons: Record<string, React.ElementType> = {
  udise: Building2,
  apaar: GraduationCap,
  ncrf: TrendingUp,
  rte: Users,
  teacher: Users,
  infrastructure: School,
  examination: FileText,
  financial: Wallet,
  middaymeal: Utensils,
  pmshri: Sparkles,
  samagrashiksha: BookOpen,
  atal: Lightbulb,
  digitalindia: Monitor,
  kgby: Heart,
  inclusive: Accessibility,
  nipun: Target,
  vocational: Zap,
  swachh: Shield
};

const reportTypeColors: Record<string, string> = {
  udise: 'text-blue-600 bg-blue-50 border-blue-200',
  apaar: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  ncrf: 'text-violet-600 bg-violet-50 border-violet-200',
  rte: 'text-amber-600 bg-amber-50 border-amber-200',
  teacher: 'text-cyan-600 bg-cyan-50 border-cyan-200',
  infrastructure: 'text-rose-600 bg-rose-50 border-rose-200',
  examination: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  financial: 'text-green-600 bg-green-50 border-green-200',
  middaymeal: 'text-orange-600 bg-orange-50 border-orange-200',
  pmshri: 'text-purple-600 bg-purple-50 border-purple-200',
  samagrashiksha: 'text-teal-600 bg-teal-50 border-teal-200',
  atal: 'text-yellow-600 bg-yellow-50 border-yellow-200',
  digitalindia: 'text-sky-600 bg-sky-50 border-sky-200',
  kgby: 'text-pink-600 bg-pink-50 border-pink-200',
  inclusive: 'text-lime-600 bg-lime-50 border-lime-200',
  nipun: 'text-red-600 bg-red-50 border-red-200',
  vocational: 'text-fuchsia-600 bg-fuchsia-50 border-fuchsia-200',
  swachh: 'text-emerald-600 bg-emerald-50 border-emerald-200'
};

const statusColors: Record<string, string> = {
  draft: 'bg-slate-100 text-slate-700 border-slate-200',
  generated: 'bg-blue-100 text-blue-700 border-blue-200',
  submitted: 'bg-amber-100 text-amber-700 border-amber-200',
  approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  rejected: 'bg-red-100 text-red-700 border-red-200'
};

// Government Schemes Information for Educational Institutions
const governmentSchemes = [
  {
    id: 'pmshri',
    name: 'PM SHRI Schools',
    description: 'PM Schools for Rising India - Model schools with modern infrastructure and quality education',
    ministry: 'Ministry of Education',
    website: 'https://pmshri.education.gov.in',
    benefits: ['Upgrading infrastructure', 'Smart classrooms', 'Holistic development']
  },
  {
    id: 'samagrashiksha',
    name: 'Samagra Shiksha',
    description: 'Integrated scheme for school education from pre-school to senior secondary level',
    ministry: 'Ministry of Education',
    website: 'https://samagrashiksha.gov.in',
    benefits: ['Quality education', 'Digital learning', 'Teacher training']
  },
  {
    id: 'middaymeal',
    name: 'PM POSHAN (Mid-Day Meal)',
    description: 'Pradhan Mantri Poshan Shakti Nirman - Mid-day meal scheme for school children',
    ministry: 'Ministry of Education',
    website: 'https://pmposhan.education.gov.in',
    benefits: ['Nutrition support', 'Attendance improvement', 'Cooked meal provision']
  },
  {
    id: 'atal',
    name: 'Atal Tinkering Labs',
    description: 'ATL initiative under Atal Innovation Mission for STEM education',
    ministry: 'NITI Aayog',
    website: 'https://aim.gov.in',
    benefits: ['₹20 lakh grant', 'DIY kits', 'Innovation culture']
  },
  {
    id: 'digitalindia',
    name: 'Digital India - Smart Classroom',
    description: 'Digital infrastructure and smart classroom implementation in schools',
    ministry: 'Ministry of Education',
    website: 'https://digitalindia.gov.in',
    benefits: ['Digital boards', 'Internet connectivity', 'e-Content']
  },
  {
    id: 'kgbv',
    name: 'KGBV (Kasturba Gandhi Balika Vidyalaya)',
    description: 'Residential schools for girls from disadvantaged backgrounds',
    ministry: 'Ministry of Education',
    website: 'https://samagrashiksha.gov.in',
    benefits: ['Free education', 'Residential facility', 'Girl empowerment']
  },
  {
    id: 'inclusive',
    name: 'Inclusive Education for Disabled',
    description: 'IEDSS - Inclusive Education for Disabled at Secondary Stage',
    ministry: 'Ministry of Education',
    website: 'https://samagrashiksha.gov.in',
    benefits: ['Aids and appliances', 'Special educators', 'Barrier-free access']
  },
  {
    id: 'nipun',
    name: 'NIPUN Bharat',
    description: 'National Initiative for Proficiency in Reading with Understanding and Numeracy',
    ministry: 'Ministry of Education',
    website: 'https://nipunbharat.education.gov.in',
    benefits: ['Foundational literacy', 'Numeracy skills', 'Holistic development']
  },
  {
    id: 'vocational',
    name: 'Vocational Education',
    description: 'Integration of vocational education in secondary and higher secondary schools',
    ministry: 'Ministry of Education',
    website: 'https://skill.education.gov.in',
    benefits: ['Skill development', 'Industry partnerships', 'Employability']
  },
  {
    id: 'swachh',
    name: 'Swachh Vidyalaya',
    description: 'Clean and functional separate toilets for boys and girls in all schools',
    ministry: 'Ministry of Education',
    website: 'https://swachhvidyalaya.com',
    benefits: ['Toilet construction', 'Water supply', 'Hygiene education']
  }
];

export const GovernmentReports: React.FC = () => {
  const { reports, isLoading, createReport, submitReport, downloadReport, getReportStats } = useGovernmentReports();
  const [selectedReport, setSelectedReport] = useState<GovernmentReport | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [showSchemesDialog, setShowSchemesDialog] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'reports' | 'schemes'>('reports');
  
  // Create report form state
  const [newReport, setNewReport] = useState({
    type: 'udise' as GovernmentReport['type'],
    name: '',
    description: '',
    frequency: 'annual' as GovernmentReport['frequency'],
    academicYear: '2025-26',
    dueDate: '',
    status: 'draft' as GovernmentReport['status']
  });

  const stats = getReportStats();

  const filteredReports = reports.filter(report => {
    if (filterType !== 'all' && report.type !== filterType) return false;
    if (filterStatus !== 'all' && report.status !== filterStatus) return false;
    if (searchQuery && !report.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const overdueReports = reports.filter(r => 
    new Date(r.dueDate) < new Date() && 
    r.status !== 'submitted' && 
    r.status !== 'approved'
  );

  const handleSubmitReport = async (reportId: string) => {
    await submitReport(reportId);
    setShowDetailDialog(false);
  };

  const handleCreateReport = async () => {
    if (!newReport.name || !newReport.dueDate) return;
    
    await createReport({
      ...newReport,
      data: {}
    });
    
    setShowCreateDialog(false);
    setNewReport({
      type: 'udise',
      name: '',
      description: '',
      frequency: 'annual',
      academicYear: '2025-26',
      dueDate: '',
      status: 'draft'
    });
  };

  const renderReportDetail = (report: GovernmentReport) => {
    const data = report.data as Record<string, unknown>;
    
    switch (report.type) {
      case 'udise':
        return <UDISEDetail data={data} />;
      case 'apaar':
        return <APAARDetail data={data} />;
      case 'ncrf':
        return <NCrFDetail data={data} />;
      case 'rte':
        return <RTEDetail data={data} />;
      case 'financial':
        return <FinancialDetail data={data} />;
      case 'middaymeal':
        return <MidDayMealDetail data={data} />;
      case 'pmshri':
        return <PMShriDetail data={data} />;
      case 'samagrashiksha':
        return <SamagraShikshaDetail data={data} />;
      default:
        return <GenericDetail data={data} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              Government Reports & Compliance
            </h1>
            <p className="text-slate-600 mt-2">
              Automated generation and submission of mandatory government reports for educational institutions
            </p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="border-slate-300 text-slate-700 hover:bg-slate-100"
              onClick={() => setShowSchemesDialog(true)}
            >
              <Sparkles className="w-4 h-4 mr-2 text-amber-500" />
              Government Schemes
            </Button>
            <Button 
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200"
              onClick={() => setShowCreateDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Report
            </Button>
            <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200">
              <Upload className="w-4 h-4 mr-2" />
              Bulk Upload
            </Button>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div variants={itemVariants} className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              activeTab === 'reports' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Reports
            </div>
          </button>
          <button
            onClick={() => setActiveTab('schemes')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              activeTab === 'schemes' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Government Schemes
            </div>
          </button>
        </motion.div>

        {activeTab === 'reports' && (
          <>
            {/* Stats Cards */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    Total Reports
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">{stats.draft}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Draft
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-emerald-600">{stats.generated}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Generated
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-amber-600">{stats.submitted}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-1">
                    <Send className="w-3 h-3" />
                    Submitted
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-emerald-600">{stats.approved}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Approved
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-red-100 shadow-sm hover:shadow-md transition-shadow border-2">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">{stats.overdue}</div>
                  <div className="text-sm text-red-500 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Overdue
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Overdue Alerts */}
            {overdueReports.length > 0 && (
              <motion.div variants={itemVariants}>
                <Card className="bg-red-50 border-red-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-red-700 font-semibold flex items-center gap-2">
                          Overdue Reports Requiring Immediate Action
                          <Badge variant="outline" className="bg-red-100 text-red-700 border-red-300">
                            {overdueReports.length} reports
                          </Badge>
                        </h3>
                        <p className="text-red-600/80 text-sm">
                          These reports are past their due date. Please submit immediately to avoid penalties and compliance issues.
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {overdueReports.map(r => (
                        <Badge 
                          key={r.id} 
                          variant="outline" 
                          className="bg-white border-red-300 text-red-700 cursor-pointer hover:bg-red-50"
                          onClick={() => {
                            setSelectedReport(r);
                            setShowDetailDialog(true);
                          }}
                        >
                          {r.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Filters */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search reports by name, type, or status..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white border-slate-200"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Report Types</option>
                <option value="udise">UDISE+</option>
                <option value="apaar">APAAR ID</option>
                <option value="ncrf">NCrF</option>
                <option value="rte">RTE</option>
                <option value="middaymeal">PM POSHAN</option>
                <option value="pmshri">PM SHRI</option>
                <option value="samagrashiksha">Samagra Shiksha</option>
                <option value="teacher">Teacher</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="examination">Examination</option>
                <option value="financial">Financial</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="draft">Draft</option>
                <option value="generated">Generated</option>
                <option value="submitted">Submitted</option>
                <option value="approved">Approved</option>
              </select>
            </motion.div>

            {/* Reports Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="bg-white border-slate-200">
                    <CardContent className="p-6">
                      <Skeleton className="h-12 w-12 rounded-lg mb-4" />
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-full mb-4" />
                      <Skeleton className="h-10 w-full" />
                    </CardContent>
                  </Card>
                ))
              ) : (
                filteredReports.map((report) => {
                  const Icon = reportTypeIcons[report.type] || FileText;
                  const isOverdue = new Date(report.dueDate) < new Date() && 
                    report.status !== 'submitted' && report.status !== 'approved';
                  
                  return (
                    <Card 
                      key={report.id} 
                      className={`bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer ${
                        isOverdue ? 'border-red-300 ring-2 ring-red-100' : ''
                      }`}
                      onClick={() => {
                        setSelectedReport(report);
                        setShowDetailDialog(true);
                      }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`p-3 rounded-xl border ${reportTypeColors[report.type]}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <Badge className={statusColors[report.status]}>
                            {report.status}
                          </Badge>
                        </div>
                        
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{report.name}</h3>
                        <p className="text-sm text-slate-500 mb-4 line-clamp-2">{report.description}</p>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Academic Year:</span>
                            <span className="text-slate-700 font-medium">{report.academicYear}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Frequency:</span>
                            <span className="text-slate-700 capitalize">{report.frequency.replace('_', ' ')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Due Date:</span>
                            <span className={`font-medium ${isOverdue ? 'text-red-600 flex items-center gap-1' : 'text-slate-700'}`}>
                              {isOverdue && <AlertTriangle className="w-3 h-3" />}
                              {new Date(report.dueDate).toLocaleDateString('en-IN')}
                            </span>
                          </div>
                          {report.acknowledgementNumber && (
                            <div className="flex justify-between">
                              <span className="text-slate-400">Ack. No:</span>
                              <span className="text-emerald-600 text-xs font-medium bg-emerald-50 px-2 py-0.5 rounded">
                                {report.acknowledgementNumber}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 border-slate-200 text-slate-600 hover:bg-slate-50"
                            onClick={(e) => {
                              e.stopPropagation();
                              downloadReport(report.id, 'pdf');
                            }}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            PDF
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 border-slate-200 text-slate-600 hover:bg-slate-50"
                            onClick={(e) => {
                              e.stopPropagation();
                              downloadReport(report.id, 'excel');
                            }}
                          >
                            <FileSpreadsheet className="w-4 h-4 mr-1" />
                            Excel
                          </Button>
                          {report.status !== 'submitted' && report.status !== 'approved' && (
                            <Button 
                              size="sm" 
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSubmitReport(report.id);
                              }}
                            >
                              <Send className="w-4 h-4 mr-1" />
                              Submit
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </motion.div>
          </>
        )}

        {activeTab === 'schemes' && (
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                <Sparkles className="w-8 h-8" />
                Government Schemes for Educational Institutions
              </h2>
              <p className="text-blue-100 max-w-3xl">
                Explore various central government initiatives and schemes designed to enhance the quality of education, 
                infrastructure, and overall development of schools in India. Stay updated with the latest opportunities 
                for your institution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {governmentSchemes.map((scheme) => {
                const Icon = reportTypeIcons[scheme.id] || Sparkles;
                return (
                  <Card key={scheme.id} className="bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${reportTypeColors[scheme.id]}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900">{scheme.name}</h3>
                          <p className="text-sm text-slate-500 mt-1">{scheme.ministry}</p>
                          <p className="text-sm text-slate-600 mt-2">{scheme.description}</p>
                          
                          <div className="mt-3 flex flex-wrap gap-2">
                            {scheme.benefits.map((benefit, idx) => (
                              <Badge key={idx} variant="outline" className="bg-slate-50 border-slate-200 text-slate-600">
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="mt-4 flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-blue-600 border-blue-200 hover:bg-blue-50"
                              onClick={() => window.open(scheme.website, '_blank')}
                            >
                              <BookCheck className="w-4 h-4 mr-1" />
                              Learn More
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Report Detail Dialog */}
        <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-slate-200">
            {selectedReport && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl flex items-center gap-3 text-slate-900">
                    <div className={`p-2 rounded-lg ${reportTypeColors[selectedReport.type]}`}>
                      {React.createElement(reportTypeIcons[selectedReport.type] || FileText, { className: 'w-6 h-6' })}
                    </div>
                    {selectedReport.name}
                  </DialogTitle>
                  <DialogDescription className="text-slate-500">
                    {selectedReport.description}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="mt-6 space-y-6">
                  {/* Report Status Banner */}
                  <div className={`p-4 rounded-xl ${statusColors[selectedReport.status]} bg-opacity-10`}>
                    <div className="flex items-center gap-3">
                      {selectedReport.status === 'approved' ? <CheckCircle2 className="w-6 h-6" /> :
                       selectedReport.status === 'submitted' ? <Clock className="w-6 h-6" /> :
                       <AlertCircle className="w-6 h-6" />}
                      <div>
                        <div className="font-semibold capitalize">{selectedReport.status}</div>
                        {selectedReport.acknowledgementNumber && (
                          <div className="text-sm opacity-80">
                            Acknowledgement: {selectedReport.acknowledgementNumber}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Report Specific Data */}
                  {renderReportDetail(selectedReport)}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-slate-100">
                    <Button 
                      variant="outline" 
                      className="border-slate-200 text-slate-700 hover:bg-slate-50"
                      onClick={() => downloadReport(selectedReport.id, 'pdf')}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-slate-200 text-slate-700 hover:bg-slate-50"
                      onClick={() => downloadReport(selectedReport.id, 'excel')}
                    >
                      <FileSpreadsheet className="w-4 h-4 mr-2" />
                      Download Excel
                    </Button>
                    {selectedReport.status !== 'submitted' && selectedReport.status !== 'approved' && (
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700 text-white ml-auto"
                        onClick={() => handleSubmitReport(selectedReport.id)}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Submit to Government
                      </Button>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Schemes Dialog */}
        <Dialog open={showSchemesDialog} onOpenChange={setShowSchemesDialog}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white border-slate-200">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-3 text-slate-900">
                <Sparkles className="w-8 h-8 text-amber-500" />
                Government Schemes Guide
              </DialogTitle>
              <DialogDescription className="text-slate-500">
                Central government initiatives for school education and development
              </DialogDescription>
            </DialogHeader>
            
            <div className="mt-4 space-y-4">
              {governmentSchemes.map((scheme) => {
                const Icon = reportTypeIcons[scheme.id] || Sparkles;
                return (
                  <Card key={scheme.id} className="bg-slate-50 border-slate-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${reportTypeColors[scheme.id]}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900">{scheme.name}</h4>
                          <p className="text-sm text-slate-500">{scheme.ministry}</p>
                          <p className="text-sm text-slate-600 mt-1">{scheme.description}</p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {scheme.benefits.map((benefit, idx) => (
                              <span key={idx} className="text-xs bg-white px-2 py-1 rounded border border-slate-200 text-slate-600">
                                {benefit}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </DialogContent>
        </Dialog>

        {/* Create Report Dialog */}
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogContent className="max-w-lg bg-white border-slate-200">
            <DialogHeader>
              <DialogTitle className="text-xl flex items-center gap-3 text-slate-900">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Plus className="w-5 h-5 text-emerald-600" />
                </div>
                Create New Report
              </DialogTitle>
              <DialogDescription className="text-slate-500">
                Create a new government compliance report for your institution
              </DialogDescription>
            </DialogHeader>
            
            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reportType" className="text-slate-700">Report Type</Label>
                <select
                  id="reportType"
                  value={newReport.type}
                  onChange={(e) => setNewReport({ ...newReport, type: e.target.value as GovernmentReport['type'] })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="udise">UDISE+</option>
                  <option value="apaar">APAAR ID</option>
                  <option value="ncrf">NCrF</option>
                  <option value="rte">RTE</option>
                  <option value="middaymeal">PM POSHAN</option>
                  <option value="pmshri">PM SHRI</option>
                  <option value="samagrashiksha">Samagra Shiksha</option>
                  <option value="teacher">Teacher Qualification</option>
                  <option value="infrastructure">Infrastructure</option>
                  <option value="examination">Examination</option>
                  <option value="financial">Financial</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="reportName" className="text-slate-700">Report Name</Label>
                <Input
                  id="reportName"
                  placeholder="Enter report name..."
                  value={newReport.name}
                  onChange={(e) => setNewReport({ ...newReport, name: e.target.value })}
                  className="bg-white border-slate-200"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="reportDescription" className="text-slate-700">Description</Label>
                <Textarea
                  id="reportDescription"
                  placeholder="Enter report description..."
                  value={newReport.description}
                  onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                  className="bg-white border-slate-200 min-h-[80px]"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="frequency" className="text-slate-700">Frequency</Label>
                  <select
                    id="frequency"
                    value={newReport.frequency}
                    onChange={(e) => setNewReport({ ...newReport, frequency: e.target.value as GovernmentReport['frequency'] })}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="half_yearly">Half Yearly</option>
                    <option value="annual">Annual</option>
                    <option value="on_demand">On Demand</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="academicYear" className="text-slate-700">Academic Year</Label>
                  <select
                    id="academicYear"
                    value={newReport.academicYear}
                    onChange={(e) => setNewReport({ ...newReport, academicYear: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2025-26">2025-26</option>
                    <option value="2026-27">2026-27</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dueDate" className="text-slate-700">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={newReport.dueDate}
                  onChange={(e) => setNewReport({ ...newReport, dueDate: e.target.value })}
                  className="bg-white border-slate-200"
                />
              </div>
            </div>
            
            <DialogFooter className="mt-6">
              <Button
                variant="outline"
                onClick={() => setShowCreateDialog(false)}
                className="border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateReport}
                disabled={!newReport.name || !newReport.dueDate || isLoading}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Report
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>
    </div>
  );
};

// Sub-components for different report types
const UDISEDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    udiseCode: string;
    schoolName: string;
    basicProfile: { schoolCategory: string; schoolManagement: string; yearOfEstablishment: number };
    enrollment: { boys: number; girls: number; total: number; byCategory: Record<string, number> };
    teachers: { total: number; qualified: number; trained: number };
  };

  const categoryData = Object.entries(report.enrollment.byCategory).map(([key, value]) => ({
    name: key.toUpperCase(),
    value
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-900">{report.udiseCode}</div>
            <div className="text-sm text-slate-500">UDISE Code</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{report.enrollment.total}</div>
            <div className="text-sm text-slate-500">Total Students</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">{report.teachers.total}</div>
            <div className="text-sm text-slate-500">Teachers</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-violet-600">
              {Math.round((report.teachers.qualified / report.teachers.total) * 100)}%
            </div>
            <div className="text-sm text-slate-500">Qualified Teachers</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 text-lg">Enrollment by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              </RePieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 text-lg">Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Boys</span>
                  <span className="text-blue-600 font-medium">{report.enrollment.boys}</span>
                </div>
                <Progress 
                  value={(report.enrollment.boys / report.enrollment.total) * 100} 
                  className="h-2 bg-slate-200"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Girls</span>
                  <span className="text-pink-600 font-medium">{report.enrollment.girls}</span>
                </div>
                <Progress 
                  value={(report.enrollment.girls / report.enrollment.total) * 100} 
                  className="h-2 bg-slate-200"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const APAARDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    totalStudents: number;
    apaarGenerated: number;
    apaarPending: number;
    pendingList: { studentId: string; name: string; class: string; reason: string }[];
  };

  const completionRate = (report.apaarGenerated / report.totalStudents) * 100;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-900">{report.totalStudents}</div>
            <div className="text-sm text-slate-500">Total Students</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">{report.apaarGenerated}</div>
            <div className="text-sm text-slate-500">APAAR Generated</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-600">{report.apaarPending}</div>
            <div className="text-sm text-slate-500">Pending</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">APAAR Generation Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Progress value={completionRate} className="h-4 bg-slate-200" />
            </div>
            <span className="text-2xl font-bold text-slate-900">{completionRate.toFixed(1)}%</span>
          </div>
        </CardContent>
      </Card>

      {report.pendingList.length > 0 && (
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900">Pending APAAR IDs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {report.pendingList.map((student) => (
                <div key={student.studentId} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100">
                  <div>
                    <div className="text-slate-900 font-medium">{student.name}</div>
                    <div className="text-sm text-slate-500">{student.class} • ID: {student.studentId}</div>
                  </div>
                  <Badge className="bg-red-100 text-red-700 border-red-200">
                    {student.reason.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

const NCrFDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    totalCreditsAccumulated: number;
    averageCreditsPerStudent: number;
    byGrade: Record<string, { students: number; totalCredits: number }>;
    studentsAtRisk: { name: string; class: string; creditsEarned: number; creditsRequired: number }[];
  };

  const gradeData = Object.entries(report.byGrade).map(([grade, data]) => ({
    grade,
    students: data.students,
    credits: data.totalCredits
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-violet-600">{report.totalCreditsAccumulated.toLocaleString()}</div>
            <div className="text-sm text-slate-500">Total Credits Accumulated</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-blue-600">{report.averageCreditsPerStudent}</div>
            <div className="text-sm text-slate-500">Avg Credits/Student</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Credits by Grade</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={gradeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="grade" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <Bar dataKey="credits" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {report.studentsAtRisk.length > 0 && (
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              Students at Credit Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {report.studentsAtRisk.map((student, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                  <div>
                    <div className="text-slate-900 font-medium">{student.name}</div>
                    <div className="text-sm text-slate-500">{student.class}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-red-600 font-semibold">{student.creditsEarned} / {student.creditsRequired}</div>
                    <div className="text-xs text-slate-500">Credits</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

const RTEDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    totalSeats: number;
    filledSeats: number;
    admissionRate: number;
    byCategory: Record<string, { allocated: number; filled: number }>;
    reimbursements: { claimed: number; received: number; pending: number };
  };

  const categoryData = Object.entries(report.byCategory).map(([cat, data]) => ({
    category: cat.toUpperCase(),
    allocated: data.allocated,
    filled: data.filled,
    vacant: data.allocated - data.filled
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-900">{report.totalSeats}</div>
            <div className="text-sm text-slate-500">Total RTE Seats</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">{report.filledSeats}</div>
            <div className="text-sm text-slate-500">Filled Seats</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{report.admissionRate}%</div>
            <div className="text-sm text-slate-500">Admission Rate</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-600">₹{(report.reimbursements.pending / 100000).toFixed(1)}L</div>
            <div className="text-sm text-slate-500">Pending Reimbursement</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Category-wise Admissions</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <Bar dataKey="filled" name="Filled" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="vacant" name="Vacant" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

const FinancialDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    income: { total: number; feeCollection: number; governmentGrants: number };
    expenditure: { total: number; salaries: number; infrastructure: number };
    balance: number;
    scholarshipsDisbursed: Record<string, number>;
  };

  const scholarshipData = Object.entries(report.scholarshipsDisbursed).map(([cat, amount]) => ({
    category: cat.toUpperCase(),
    amount: amount / 100000
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">₹{(report.income.total / 10000000).toFixed(2)}Cr</div>
            <div className="text-sm text-slate-500">Total Income</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-rose-600">₹{(report.expenditure.total / 10000000).toFixed(2)}Cr</div>
            <div className="text-sm text-slate-500">Total Expenditure</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">₹{(report.balance / 100000).toFixed(1)}L</div>
            <div className="text-sm text-slate-500">Balance</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 text-lg">Income Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Fee Collection</span>
              <span className="text-slate-900 font-medium">₹{(report.income.feeCollection / 10000000).toFixed(2)} Cr</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Govt Grants</span>
              <span className="text-slate-900 font-medium">₹{(report.income.governmentGrants / 100000).toFixed(1)} L</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 text-lg">Scholarships Disbursed</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={scholarshipData} layout="vertical">
                <XAxis type="number" stroke="#64748b" />
                <YAxis dataKey="category" type="category" width={60} stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Bar dataKey="amount" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const MidDayMealDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    totalStudents: number;
    mealsServed: number;
    attendanceRate: number;
    monthlyExpenditure: number;
    fundReceived: number;
    fundUtilized: number;
    cookingAgency: string;
    kitchenGarden: boolean;
  };

  const monthlyData = [
    { month: 'Apr', meals: 4500 },
    { month: 'May', meals: 4800 },
    { month: 'Jun', meals: 5200 },
    { month: 'Jul', meals: 5100 },
    { month: 'Aug', meals: 5400 },
    { month: 'Sep', meals: 5300 }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-slate-900">{report.totalStudents}</div>
            <div className="text-sm text-slate-500">Beneficiary Students</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">{report.mealsServed.toLocaleString()}</div>
            <div className="text-sm text-slate-500">Meals Served</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">{report.attendanceRate}%</div>
            <div className="text-sm text-slate-500">Attendance Rate</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">₹{(report.monthlyExpenditure / 1000).toFixed(1)}K</div>
            <div className="text-sm text-slate-500">Monthly Expense</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Monthly Meals Served Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorMeals" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="meals" stroke="#f97316" fillOpacity={1} fill="url(#colorMeals)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Cooking Agency</span>
              <Badge variant="outline" className="bg-white">{report.cookingAgency}</Badge>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Kitchen Garden</span>
              <Badge className={report.kitchenGarden ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}>
                {report.kitchenGarden ? 'Available' : 'Not Available'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const PMShriDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    schoolName: string;
    selectedYear: number;
    infrastructureScore: number;
    academicScore: number;
    extracurricularScore: number;
    digitalInitiatives: string[];
    fundReceived: number;
    fundUtilized: number;
  };

  const scores = [
    { name: 'Infrastructure', score: report.infrastructureScore, fill: '#8b5cf6' },
    { name: 'Academic', score: report.academicScore, fill: '#3b82f6' },
    { name: 'Extra-curricular', score: report.extracurricularScore, fill: '#10b981' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100">
        <div className="flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-purple-600" />
          <div>
            <h4 className="font-semibold text-purple-900">PM SHRI School</h4>
            <p className="text-sm text-purple-700">Selected under PM Schools for Rising India initiative - {report.selectedYear}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-violet-600">{report.infrastructureScore}%</div>
            <div className="text-sm text-slate-500">Infrastructure</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">{report.academicScore}%</div>
            <div className="text-sm text-slate-500">Academic</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-emerald-600">{report.extracurricularScore}%</div>
            <div className="text-sm text-slate-500">Extra-curricular</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Performance Scores</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={scores}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis domain={[0, 100]} stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {scores.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 text-lg">Digital Initiatives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {report.digitalInitiatives.map((initiative, idx) => (
                <Badge key={idx} className="bg-indigo-100 text-indigo-700 border-indigo-200">
                  {initiative}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900 text-lg">Fund Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Received</span>
                <span className="text-slate-900 font-medium">₹{(report.fundReceived / 100000).toFixed(1)} L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Utilized</span>
                <span className="text-slate-900 font-medium">₹{(report.fundUtilized / 100000).toFixed(1)} L</span>
              </div>
              <Progress 
                value={(report.fundUtilized / report.fundReceived) * 100} 
                className="h-2 bg-slate-200"
              />
              <div className="text-right text-sm text-slate-500">
                {((report.fundUtilized / report.fundReceived) * 100).toFixed(1)}% utilized
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const SamagraShikshaDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => {
  const report = data as unknown as {
    elementaryStudents: number;
    secondaryStudents: number;
    teacherTrainingCount: number;
    ictLabs: number;
    vocationalCourses: number;
    kgbvBeneficiaries: number;
    inclusiveEducationStudents: number;
    swachhToilets: { boys: number; girls: number };
    annualBudget: number;
    expenditure: number;
  };

  const utilizationData = [
    { name: 'Infrastructure', value: 35 },
    { name: 'Teacher Training', value: 20 },
    { name: 'ICT & Digital', value: 15 },
    { name: 'Vocational', value: 10 },
    { name: 'KGBV', value: 10 },
    { name: 'Inclusive Ed', value: 10 }
  ];

  const COLORS = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#64748b'];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-100">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-teal-600" />
          <div>
            <h4 className="font-semibold text-teal-900">Samagra Shiksha</h4>
            <p className="text-sm text-teal-700">Integrated Scheme for School Education</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-teal-600">{report.elementaryStudents + report.secondaryStudents}</div>
            <div className="text-sm text-slate-500">Total Beneficiaries</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-violet-600">{report.teacherTrainingCount}</div>
            <div className="text-sm text-slate-500">Teachers Trained</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">{report.ictLabs}</div>
            <div className="text-sm text-slate-500">ICT Labs</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-pink-600">{report.kgbvBeneficiaries}</div>
            <div className="text-sm text-slate-500">KGBV Students</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900">Budget Utilization by Component</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={utilizationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {utilizationData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              </RePieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-900">Infrastructure & Facilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Swachh Toilets (Boys)</span>
                <span className="text-slate-900 font-medium">{report.swachhToilets.boys}</span>
              </div>
              <Progress value={100} className="h-2 bg-slate-200" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Swachh Toilets (Girls)</span>
                <span className="text-slate-900 font-medium">{report.swachhToilets.girls}</span>
              </div>
              <Progress value={100} className="h-2 bg-slate-200" />
            </div>
            <div className="pt-3 border-t border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600">Vocational Courses</span>
                <Badge className="bg-amber-100 text-amber-700">{report.vocationalCourses} Active</Badge>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Inclusive Education</span>
              <Badge className="bg-lime-100 text-lime-700">{report.inclusiveEducationStudents} Students</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-900">Financial Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border border-slate-200">
              <div className="text-2xl font-bold text-emerald-600">₹{(report.annualBudget / 10000000).toFixed(2)}Cr</div>
              <div className="text-sm text-slate-500">Annual Budget</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-slate-200">
              <div className="text-2xl font-bold text-blue-600">₹{(report.expenditure / 10000000).toFixed(2)}Cr</div>
              <div className="text-sm text-slate-500">Expenditure</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-slate-200">
              <div className="text-2xl font-bold text-violet-600">{((report.expenditure / report.annualBudget) * 100).toFixed(1)}%</div>
              <div className="text-sm text-slate-500">Utilization</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const GenericDetail: React.FC<{ data: Record<string, unknown> }> = ({ data }) => (
  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
    <pre className="text-sm text-slate-600 overflow-auto">
      {JSON.stringify(data, null, 2)}
    </pre>
  </div>
);

export default GovernmentReports;
