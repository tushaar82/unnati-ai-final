import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

import { toast } from 'sonner';
import {
  BarChart3,
  FileText,
  Download,
  Plus,
  Search,
  Filter,
  Calendar,
  Users,
  BookOpen,
  TrendingUp,
  MoreVertical,
  Edit,
  Trash2,
  Clock,
  XCircle,
  Eye,
  Save,
  Share2,
  Award,
} from 'lucide-react';
import { format } from 'date-fns';

// Types
interface ReportField {
  id: string;
  name: string;
  type: 'text' | 'number' | 'date' | 'select' | 'boolean';
  category: 'student' | 'academic' | 'attendance' | 'fees' | 'performance';
}

interface ReportFilter {
  field: string;
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'between';
  value: string;
  valueTo?: string;
}

interface CustomReport {
  id: string;
  name: string;
  description: string;
  category: 'students' | 'academic' | 'attendance' | 'fees' | 'performance';
  fields: string[];
  filters: ReportFilter[];
  schedule?: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  lastRun?: Date;
  status: 'draft' | 'active' | 'scheduled';
  createdBy: string;
  createdAt: Date;
}

interface ReportResult {
  id: string;
  data: Record<string, any>;
  generatedAt: Date;
}

// Available fields for reports
const AVAILABLE_FIELDS: ReportField[] = [
  // Student fields
  { id: 'student_id', name: 'Student ID', type: 'text', category: 'student' },
  { id: 'first_name', name: 'First Name', type: 'text', category: 'student' },
  { id: 'last_name', name: 'Last Name', type: 'text', category: 'student' },
  { id: 'email', name: 'Email', type: 'text', category: 'student' },
  { id: 'phone', name: 'Phone', type: 'text', category: 'student' },
  { id: 'date_of_birth', name: 'Date of Birth', type: 'date', category: 'student' },
  { id: 'gender', name: 'Gender', type: 'select', category: 'student' },
  { id: 'class', name: 'Class', type: 'text', category: 'student' },
  { id: 'section', name: 'Section', type: 'text', category: 'student' },
  { id: 'admission_date', name: 'Admission Date', type: 'date', category: 'student' },
  { id: 'apaar_id', name: 'APAAR ID', type: 'text', category: 'student' },
  { id: 'aadhar_number', name: 'Aadhar Number', type: 'text', category: 'student' },
  
  // Academic fields
  { id: 'subject', name: 'Subject', type: 'text', category: 'academic' },
  { id: 'marks_obtained', name: 'Marks Obtained', type: 'number', category: 'academic' },
  { id: 'total_marks', name: 'Total Marks', type: 'number', category: 'academic' },
  { id: 'grade', name: 'Grade', type: 'text', category: 'academic' },
  { id: 'semester', name: 'Semester', type: 'text', category: 'academic' },
  { id: 'academic_year', name: 'Academic Year', type: 'text', category: 'academic' },
  
  // Attendance fields
  { id: 'attendance_date', name: 'Attendance Date', type: 'date', category: 'attendance' },
  { id: 'status', name: 'Attendance Status', type: 'select', category: 'attendance' },
  { id: 'percentage', name: 'Attendance %', type: 'number', category: 'attendance' },
  
  // Fees fields
  { id: 'fee_type', name: 'Fee Type', type: 'text', category: 'fees' },
  { id: 'amount', name: 'Amount', type: 'number', category: 'fees' },
  { id: 'paid_amount', name: 'Paid Amount', type: 'number', category: 'fees' },
  { id: 'due_amount', name: 'Due Amount', type: 'number', category: 'fees' },
  { id: 'payment_status', name: 'Payment Status', type: 'select', category: 'fees' },
  { id: 'payment_date', name: 'Payment Date', type: 'date', category: 'fees' },
  
  // Performance fields
  { id: 'cgpa', name: 'CGPA', type: 'number', category: 'performance' },
  { id: 'rank', name: 'Rank', type: 'number', category: 'performance' },
  { id: 'nfrf_credits', name: 'NCrF Credits', type: 'number', category: 'performance' },
  { id: 'achievement', name: 'Achievement', type: 'text', category: 'performance' },
];

// Mock data for saved reports
const MOCK_REPORTS: CustomReport[] = [
  {
    id: '1',
    name: 'Student Admission Summary',
    description: 'Monthly summary of student admissions with class-wise breakdown',
    category: 'students',
    fields: ['student_id', 'first_name', 'last_name', 'class', 'section', 'admission_date'],
    filters: [
      { field: 'admission_date', operator: 'between', value: '2024-01-01', valueTo: '2024-12-31' },
    ],
    schedule: 'monthly',
    lastRun: new Date('2025-02-15'),
    status: 'scheduled',
    createdBy: 'Admin',
    createdAt: new Date('2024-12-01'),
  },
  {
    id: '2',
    name: 'Outstanding Fee Report',
    description: 'Students with pending fee payments greater than 10,000',
    category: 'fees',
    fields: ['student_id', 'first_name', 'last_name', 'class', 'due_amount', 'payment_status'],
    filters: [
      { field: 'due_amount', operator: 'greater_than', value: '10000' },
      { field: 'payment_status', operator: 'equals', value: 'pending' },
    ],
    lastRun: new Date('2025-02-20'),
    status: 'active',
    createdBy: 'Accounts Manager',
    createdAt: new Date('2024-11-15'),
  },
  {
    id: '3',
    name: 'Low Attendance Alert',
    description: 'Students with attendance below 75%',
    category: 'attendance',
    fields: ['student_id', 'first_name', 'last_name', 'class', 'percentage'],
    filters: [
      { field: 'percentage', operator: 'less_than', value: '75' },
    ],
    schedule: 'weekly',
    lastRun: new Date('2025-02-21'),
    status: 'scheduled',
    createdBy: 'Principal',
    createdAt: new Date('2024-10-01'),
  },
  {
    id: '4',
    name: 'Top Performers',
    description: 'Students with CGPA above 9.0',
    category: 'performance',
    fields: ['student_id', 'first_name', 'last_name', 'class', 'cgpa', 'rank'],
    filters: [
      { field: 'cgpa', operator: 'greater_than', value: '9.0' },
    ],
    lastRun: new Date('2025-02-10'),
    status: 'active',
    createdBy: 'Academic Coordinator',
    createdAt: new Date('2025-01-10'),
  },
  {
    id: '5',
    name: 'APAAR ID Verification Status',
    description: 'Students with pending APAAR ID verification',
    category: 'students',
    fields: ['student_id', 'first_name', 'last_name', 'apaar_id', 'class'],
    filters: [],
    status: 'draft',
    createdBy: 'Data Entry Operator',
    createdAt: new Date('2025-02-20'),
  },
];

// Mock report results
const MOCK_RESULTS: ReportResult[] = [
  {
    id: '1',
    data: {
      student_id: 'STU001',
      first_name: 'Rahul',
      last_name: 'Kumar',
      class: '10',
      section: 'A',
      admission_date: '2024-06-15',
    },
    generatedAt: new Date(),
  },
  {
    id: '2',
    data: {
      student_id: 'STU002',
      first_name: 'Priya',
      last_name: 'Sharma',
      class: '10',
      section: 'A',
      admission_date: '2024-06-16',
    },
    generatedAt: new Date(),
  },
  {
    id: '3',
    data: {
      student_id: 'STU003',
      first_name: 'Amit',
      last_name: 'Singh',
      class: '10',
      section: 'B',
      admission_date: '2024-06-17',
    },
    generatedAt: new Date(),
  },
];

export const CustomReports: React.FC = () => {
  const [activeTab, setActiveTab] = useState('saved');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isRunDialogOpen, setIsRunDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<CustomReport | null>(null);
  const [reportResults, setReportResults] = useState<ReportResult[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // New report form state
  const [newReport, setNewReport] = useState<Partial<CustomReport>>({
    name: '',
    description: '',
    category: 'students',
    fields: [],
    filters: [],
    status: 'draft',
  });
  
  const [newFilter, setNewFilter] = useState<Partial<ReportFilter>>({
    field: '',
    operator: 'equals',
    value: '',
  });

  // Filter reports
  const filteredReports = useMemo(() => {
    return MOCK_REPORTS.filter((report) => {
      const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Handle create report
  const handleCreateReport = () => {
    toast.success(`Custom report "${newReport.name}" has been created successfully.`);
    setIsCreateDialogOpen(false);
    setNewReport({
      name: '',
      description: '',
      category: 'students',
      fields: [],
      filters: [],
      status: 'draft',
    });
  };

  // Handle run report
  const handleRunReport = (report: CustomReport) => {
    setSelectedReport(report);
    setIsGenerating(true);
    setIsRunDialogOpen(true);
    
    // Simulate report generation
    setTimeout(() => {
      setReportResults(MOCK_RESULTS);
      setIsGenerating(false);
    }, 1500);
  };

  // Handle export report
  const handleExportReport = (format: 'csv' | 'excel' | 'pdf') => {
    toast.success(`Report exported as ${format.toUpperCase()} successfully.`);
  };

  // Add filter to new report
  const handleAddFilter = () => {
    if (newFilter.field && newFilter.value) {
      setNewReport(prev => ({
        ...prev,
        filters: [...(prev.filters || []), newFilter as ReportFilter],
      }));
      setNewFilter({ field: '', operator: 'equals', value: '' });
    }
  };

  // Remove filter from new report
  const handleRemoveFilter = (index: number) => {
    setNewReport(prev => ({
      ...prev,
      filters: prev.filters?.filter((_, i) => i !== index) || [],
    }));
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="badge-success">Active</Badge>;
      case 'scheduled':
        return <Badge className="badge-info">Scheduled</Badge>;
      case 'draft':
        return <Badge className="badge-draft">Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'students':
        return <Users className="w-4 h-4" />;
      case 'academic':
        return <BookOpen className="w-4 h-4" />;
      case 'attendance':
        return <Calendar className="w-4 h-4" />;
      case 'fees':
        return <TrendingUp className="w-4 h-4" />;
      case 'performance':
        return <BarChart3 className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Custom Reports</h1>
          <p className="text-slate-600 mt-1">Create and manage custom reports tailored to your needs</p>
        </div>
        <Button
          onClick={() => setIsCreateDialogOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Report
        </Button>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white border border-slate-200">
          <TabsTrigger value="saved" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Saved Reports
          </TabsTrigger>
          <TabsTrigger value="scheduled" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Scheduled Reports
          </TabsTrigger>
          <TabsTrigger value="templates" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Templates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="saved" className="space-y-6">
          {/* Filters */}
          <Card className="bg-white border-slate-200">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search reports..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white border-slate-200"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[200px] bg-white border-slate-200">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="students">Students</SelectItem>
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="attendance">Attendance</SelectItem>
                    <SelectItem value="fees">Fees</SelectItem>
                    <SelectItem value="performance">Performance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Reports Grid */}
          {filteredReports.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="w-12 h-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-1">No reports found</h3>
              <p className="text-slate-600 mb-4">Try adjusting your search or create a new report.</p>
              <Button
                onClick={() => setIsCreateDialogOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Report
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredReports.map((report) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-white border-slate-200 h-full flex flex-col">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-blue-50 rounded-lg">
                            {getCategoryIcon(report.category)}
                          </div>
                          <div>
                            <CardTitle className="text-lg font-semibold text-slate-900">{report.name}</CardTitle>
                            <CardDescription className="text-slate-600">{report.description}</CardDescription>
                          </div>
                        </div>
                        {getStatusBadge(report.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <FileText className="w-4 h-4" />
                          <span>{report.fields.length} fields selected</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Filter className="w-4 h-4" />
                          <span>{report.filters.length} filters applied</span>
                        </div>
                        {report.lastRun && (
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Clock className="w-4 h-4" />
                            <span>Last run: {format(report.lastRun, 'MMM d, yyyy')}</span>
                          </div>
                        )}
                        {report.schedule && (
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Calendar className="w-4 h-4" />
                            <span className="capitalize">{report.schedule} schedule</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="border-t border-slate-200 pt-4">
                      <div className="flex gap-2 w-full">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-slate-200"
                          onClick={() => handleRunReport(report)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Run
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-slate-200"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-slate-200 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="scheduled">
          <Card className="bg-white border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">Scheduled Reports</CardTitle>
              <CardDescription className="text-slate-600">
                Reports that run automatically on a schedule
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-200">
                    <TableHead className="text-slate-600">Report Name</TableHead>
                    <TableHead className="text-slate-600">Schedule</TableHead>
                    <TableHead className="text-slate-600">Next Run</TableHead>
                    <TableHead className="text-slate-600">Status</TableHead>
                    <TableHead className="text-right text-slate-600">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReports
                    .filter(r => r.schedule)
                    .map((report) => (
                      <TableRow key={report.id} className="border-slate-200">
                        <TableCell>
                          <div className="font-medium text-slate-900">{report.name}</div>
                          <div className="text-sm text-slate-600">{report.description}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize border-slate-200">
                            {report.schedule}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {report.lastRun
                            ? format(new Date(report.lastRun.getTime() + 7 * 24 * 60 * 60 * 1000), 'MMM d, yyyy')
                            : 'Not scheduled'}
                        </TableCell>
                        <TableCell>{getStatusBadge(report.status)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates">
          <Card className="bg-white border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">Report Templates</CardTitle>
              <CardDescription className="text-slate-600">
                Pre-built templates to get started quickly
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Student Performance Summary', category: 'performance', icon: TrendingUp },
                  { name: 'Attendance Register', category: 'attendance', icon: Calendar },
                  { name: 'Fee Collection Report', category: 'fees', icon: TrendingUp },
                  { name: 'Class-wise Strength', category: 'students', icon: Users },
                  { name: 'Grade Analysis', category: 'academic', icon: BookOpen },
                  { name: 'NCrF Credits Report', category: 'performance', icon: Award },
                ].map((template, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-colors cursor-pointer"
                  >
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <template.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">{template.name}</h4>
                      <p className="text-sm text-slate-600 capitalize">{template.category}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Report Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">Create Custom Report</DialogTitle>
            <DialogDescription className="text-slate-600">
              Define fields, filters, and schedule for your report
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-900">Report Name <span className="text-red-500">*</span></Label>
                <Input
                  value={newReport.name}
                  onChange={(e) => setNewReport(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter report name"
                  className="bg-white border-slate-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-900">Category <span className="text-red-500">*</span></Label>
                <Select
                  value={newReport.category}
                  onValueChange={(value: any) => setNewReport(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="bg-white border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="students">Students</SelectItem>
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="attendance">Attendance</SelectItem>
                    <SelectItem value="fees">Fees</SelectItem>
                    <SelectItem value="performance">Performance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-slate-900">Description</Label>
              <textarea
                value={newReport.description}
                onChange={(e) => setNewReport(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the purpose of this report"
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm bg-white"
                rows={3}
              />
            </div>

            {/* Fields Selection */}
            <div>
              <Label className="text-slate-900 font-medium mb-3 block">Select Fields</Label>
              <div className="border border-slate-200 rounded-lg p-4 bg-white">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {AVAILABLE_FIELDS.map((field) => (
                    <div key={field.id} className="flex items-center gap-2">
                      <Checkbox
                        id={field.id}
                        checked={newReport.fields?.includes(field.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setNewReport(prev => ({
                              ...prev,
                              fields: [...(prev.fields || []), field.id],
                            }));
                          } else {
                            setNewReport(prev => ({
                              ...prev,
                              fields: prev.fields?.filter(f => f !== field.id) || [],
                            }));
                          }
                        }}
                      />
                      <Label htmlFor={field.id} className="text-sm text-slate-600 cursor-pointer">
                        {field.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Filters */}
            <div>
              <Label className="text-slate-900 font-medium mb-3 block">Filters</Label>
              <div className="space-y-3">
                {newReport.filters?.map((filter, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-sm text-slate-900">{filter.field}</span>
                    <Badge variant="outline" className="border-slate-200">{filter.operator}</Badge>
                    <span className="text-sm text-slate-600">{filter.value}</span>
                    {filter.valueTo && (
                      <>
                        <span className="text-slate-400">to</span>
                        <span className="text-sm text-slate-600">{filter.valueTo}</span>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-auto text-red-600 hover:text-red-700"
                      onClick={() => handleRemoveFilter(index)}
                    >
                      <XCircle className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <div className="flex gap-2">
                  <Select
                    value={newFilter.field}
                    onValueChange={(value) => setNewFilter(prev => ({ ...prev, field: value }))}
                  >
                    <SelectTrigger className="w-[150px] bg-white border-slate-200">
                      <SelectValue placeholder="Field" />
                    </SelectTrigger>
                    <SelectContent>
                      {AVAILABLE_FIELDS.map((field) => (
                        <SelectItem key={field.id} value={field.name}>{field.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={newFilter.operator}
                    onValueChange={(value: any) => setNewFilter(prev => ({ ...prev, operator: value }))}
                  >
                    <SelectTrigger className="w-[140px] bg-white border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equals">Equals</SelectItem>
                      <SelectItem value="contains">Contains</SelectItem>
                      <SelectItem value="greater_than">Greater Than</SelectItem>
                      <SelectItem value="less_than">Less Than</SelectItem>
                      <SelectItem value="between">Between</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Value"
                    value={newFilter.value}
                    onChange={(e) => setNewFilter(prev => ({ ...prev, value: e.target.value }))}
                    className="flex-1 bg-white border-slate-200"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddFilter}
                    className="border-slate-200"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Schedule */}
            <div>
              <Label className="text-slate-900 font-medium mb-3 block">Schedule (Optional)</Label>
              <Select
                value={newReport.schedule}
                onValueChange={(value: any) => setNewReport(prev => ({ ...prev, schedule: value }))}
              >
                <SelectTrigger className="bg-white border-slate-200">
                  <SelectValue placeholder="Select schedule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">No schedule (manual run)</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateDialogOpen(false)}
              className="border-slate-200"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateReport}
              disabled={!newReport.name || !newReport.category}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Run Report Dialog */}
      <Dialog open={isRunDialogOpen} onOpenChange={setIsRunDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">
              {selectedReport?.name}
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              {selectedReport?.description}
            </DialogDescription>
          </DialogHeader>

          {isGenerating ? (
            <div className="py-12 text-center">
              <div className="animate-spin w-8 h-8 border-3 border-blue-500/30 border-t-blue-500 rounded-full mx-auto mb-4" />
              <p className="text-slate-600">Generating report...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Results Table */}
              <Card className="bg-white border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-lg font-semibold text-slate-900">Results</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExportReport('csv')}
                      className="border-slate-200"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      CSV
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExportReport('excel')}
                      className="border-slate-200"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Excel
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExportReport('pdf')}
                      className="border-slate-200"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      PDF
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-200">
                        {selectedReport?.fields.map((field) => (
                          <TableHead key={field} className="text-slate-600">
                            {AVAILABLE_FIELDS.find(f => f.id === field)?.name || field}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reportResults.map((result) => (
                        <TableRow key={result.id} className="border-slate-200">
                          {selectedReport?.fields.map((field) => (
                            <TableCell key={field} className="text-slate-900">
                              {result.data[field] || '-'}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Summary Stats */}
              <div className="grid grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-slate-200">
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-600">Total Records</p>
                    <p className="text-2xl font-bold text-slate-900">{reportResults.length}</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-slate-200">
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-600">Generated On</p>
                    <p className="text-lg font-bold text-slate-900">{format(new Date(), 'MMM d, yyyy')}</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-amber-50 to-amber-100/50 border-slate-200">
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-600">Filters Applied</p>
                    <p className="text-2xl font-bold text-slate-900">{selectedReport?.filters.length || 0}</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-slate-200">
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-600">Fields Included</p>
                    <p className="text-2xl font-bold text-slate-900">{selectedReport?.fields.length || 0}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsRunDialogOpen(false)}
              className="border-slate-200"
            >
              Close
            </Button>
            <Button
              variant="outline"
              onClick={() => {}}
              className="border-slate-200"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
