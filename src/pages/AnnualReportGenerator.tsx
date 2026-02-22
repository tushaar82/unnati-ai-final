import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Calendar,
  School,
  Users,
  TrendingUp,
  Award,
  Building2,
  IndianRupee,
  Activity,
  CheckCircle2,
  Clock,
  FileDown,
  Eye,
  LayoutTemplate,
  BarChart3,
  GraduationCap,
  Target,
  Lightbulb,
  Sparkles,
  Share2,
  Printer as PrinterIcon
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useStudents } from '@/hooks/useStudents';
import { useHR } from '@/hooks/useHR';
import { useExams } from '@/hooks/useExams';

const sectionTemplates = [
  {
    id: 'cover',
    title: 'Cover Page',
    description: 'School name, logo, academic year, and report title',
    icon: LayoutTemplate,
    color: 'bg-blue-500',
    required: true
  },
  {
    id: 'message_principal',
    title: "Principal's Message",
    description: 'Welcome message and vision statement',
    icon: Sparkles,
    color: 'bg-purple-500',
    required: true
  },
  {
    id: 'school_overview',
    title: 'School Overview',
    description: 'History, mission, values, and infrastructure details',
    icon: School,
    color: 'bg-indigo-500',
    required: true
  },
  {
    id: 'academic_achievements',
    title: 'Academic Achievements',
    description: 'Board results, academic performance, and student achievements',
    icon: GraduationCap,
    color: 'bg-green-500',
    required: true
  },
  {
    id: 'student_enrollment',
    title: 'Student Enrollment',
    description: 'Enrollment statistics, demographics, and class-wise distribution',
    icon: Users,
    color: 'bg-cyan-500',
    required: true
  },
  {
    id: 'faculty_facilities',
    title: 'Faculty & Facilities',
    description: 'Teaching staff details and infrastructure facilities',
    icon: Building2,
    color: 'bg-amber-500',
    required: true
  },
  {
    id: 'co_curricular',
    title: 'Co-Curricular Activities',
    description: 'Sports, arts, competitions, and club activities',
    icon: Activity,
    color: 'bg-rose-500',
    required: false
  },
  {
    id: 'financial_overview',
    title: 'Financial Overview',
    description: 'Income, expenditure, and fund utilization summary',
    icon: IndianRupee,
    color: 'bg-emerald-500',
    required: false
  },
  {
    id: 'government_compliance',
    title: 'Government Compliance',
    description: 'UDISE+, APAAR, NCrF, RTE, and other compliance status',
    icon: FileText,
    color: 'bg-sky-500',
    required: false
  },
  {
    id: 'innovation_best_practices',
    title: 'Innovation & Best Practices',
    description: 'Teaching innovations, awards, and special initiatives',
    icon: Lightbulb,
    color: 'bg-violet-500',
    required: false
  },
  {
    id: 'future_outlook',
    title: 'Future Outlook',
    description: 'Goals, development plans, and upcoming initiatives',
    icon: Target,
    color: 'bg-orange-500',
    required: false
  },
  {
    id: 'statistical_appendix',
    title: 'Statistical Appendix',
    description: 'Detailed tables, charts, and statistical data',
    icon: BarChart3,
    color: 'bg-teal-500',
    required: false
  }
];

const academicYearOptions = [
  { value: '2023-24', label: '2023-24' },
  { value: '2024-25', label: '2024-25 (Current)' },
  { value: '2025-26', label: '2025-26' }
];

const reportStyles = [
  { value: 'modern', label: 'Modern Professional', description: 'Clean lines with accent colors' },
  { value: 'classic', label: 'Classic Formal', description: 'Traditional formal layout' },
  { value: 'vibrant', label: 'Vibrant Academic', description: 'Colorful and engaging' }
];

export default function AnnualReportGenerator() {
  const [selectedSections, setSelectedSections] = useState<string[]>(
    sectionTemplates.filter(s => s.required).map(s => s.id)
  );
  const [academicYear, setAcademicYear] = useState('2024-25');
  const [reportStyle, setReportStyle] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [activeTab, setActiveTab] = useState('sections');
  const [includePhotos, setIncludePhotos] = useState(true);
  const [includeCharts, setIncludeCharts] = useState(true);

  const { pagination } = useStudents();
  const { employees } = useHR();
  useExams();

  const toggleSection = (sectionId: string) => {
    setSelectedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    // Simulate generation progress
    for (let i = 0; i <= 100; i += 10) {
      setGenerationProgress(i);
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    setIsGenerating(false);
    setShowPreview(true);
  };

  const getReportStats = () => {
    return {
      totalSections: selectedSections.length,
      estimatedPages: selectedSections.length * 2 + 4,
      estimatedTime: '< 3 min',
      completeness: Math.round((selectedSections.length / sectionTemplates.length) * 100)
    };
  };

  const stats = getReportStats();

  return (
    <div className="min-h-screen bg-slate-50/50 pb-8">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Annual School Report Generator</h1>
                <p className="text-sm text-slate-500">Create comprehensive annual reports with one click</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setActiveTab('templates')}>
                <LayoutTemplate className="w-4 h-4 mr-2" />
                Templates
              </Button>
              <Button 
                onClick={generateReport}
                disabled={selectedSections.length === 0 || isGenerating}
                className="bg-gradient-to-r from-indigo-600 to-purple-600"
              >
                {isGenerating ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Generation Progress */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-indigo-600 text-white"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Generating Annual Report...</span>
                <span className="text-sm font-medium">{generationProgress}%</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${generationProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-xs text-indigo-200 mt-2">
                Compiling data from {selectedSections.length} sections • Adding charts and visualizations
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="sections">Report Sections</TabsTrigger>
                <TabsTrigger value="settings">Settings & Style</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>

              {/* Sections Tab */}
              <TabsContent value="sections" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <LayoutTemplate className="w-5 h-5 text-indigo-600" />
                      Select Report Sections
                    </CardTitle>
                    <CardDescription>
                      Choose the sections to include in your annual report
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {sectionTemplates.map((section) => (
                        <motion.div
                          key={section.id}
                          whileHover={{ scale: 1.01 }}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                            selectedSections.includes(section.id)
                              ? 'border-indigo-500 bg-indigo-50'
                              : 'border-slate-200 hover:border-indigo-200'
                          }`}
                          onClick={() => toggleSection(section.id)}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 ${section.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                              <section.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-medium text-slate-900">{section.title}</h3>
                                {section.required && (
                                  <Badge variant="secondary" className="text-xs">Required</Badge>
                                )}
                              </div>
                              <p className="text-sm text-slate-500 mt-1">{section.description}</p>
                            </div>
                            <Checkbox
                              checked={selectedSections.includes(section.id)}
                              onCheckedChange={() => toggleSection(section.id)}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-600" />
                      Report Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Academic Year</Label>
                      <Select value={academicYear} onValueChange={setAcademicYear}>
                        <SelectTrigger className="w-[280px]">
                          <SelectValue placeholder="Select academic year" />
                        </SelectTrigger>
                        <SelectContent>
                          {academicYearOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Report Style</Label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {reportStyles.map(style => (
                          <div
                            key={style.value}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                              reportStyle === style.value
                                ? 'border-indigo-500 bg-indigo-50'
                                : 'border-slate-200 hover:border-indigo-200'
                            }`}
                            onClick={() => setReportStyle(style.value)}
                          >
                            <div className="font-medium text-slate-900">{style.label}</div>
                            <div className="text-sm text-slate-500">{style.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium text-slate-900">Content Options</h4>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="photos">Include Photos</Label>
                          <p className="text-sm text-slate-500">Add school photos and event images</p>
                        </div>
                        <Switch
                          id="photos"
                          checked={includePhotos}
                          onCheckedChange={setIncludePhotos}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="charts">Include Charts & Graphs</Label>
                          <p className="text-sm text-slate-500">Add visual data representations</p>
                        </div>
                        <Switch
                          id="charts"
                          checked={includeCharts}
                          onCheckedChange={setIncludeCharts}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preview Tab */}
              <TabsContent value="preview" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5 text-indigo-600" />
                      Report Preview
                    </CardTitle>
                    <CardDescription>
                      Preview how your annual report will look
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {showPreview ? (
                      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-lg">
                        {/* Preview Header */}
                        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
                          <div className="flex items-center justify-between mb-8">
                            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                              <School className="w-8 h-8" />
                            </div>
                            <div className="text-right">
                              <p className="text-indigo-200 text-sm">Annual Report</p>
                              <p className="text-2xl font-bold">{academicYear}</p>
                            </div>
                          </div>
                          <h1 className="text-3xl font-bold mb-2">School Annual Report</h1>
                          <p className="text-indigo-200">Comprehensive overview of academic year {academicYear}</p>
                        </div>

                        {/* Preview Content */}
                        <div className="p-8">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            <div className="text-center p-4 bg-slate-50 rounded-lg">
                              <Users className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                              <p className="text-2xl font-bold text-slate-900">{pagination?.total || 1250}</p>
                              <p className="text-sm text-slate-500">Total Students</p>
                            </div>
                            <div className="text-center p-4 bg-slate-50 rounded-lg">
                              <GraduationCap className="w-6 h-6 text-green-600 mx-auto mb-2" />
                              <p className="text-2xl font-bold text-slate-900">{employees?.length || 48}</p>
                              <p className="text-sm text-slate-500">Teaching Staff</p>
                            </div>
                            <div className="text-center p-4 bg-slate-50 rounded-lg">
                              <TrendingUp className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                              <p className="text-2xl font-bold text-slate-900">98.5%</p>
                              <p className="text-sm text-slate-500">Pass Rate</p>
                            </div>
                            <div className="text-center p-4 bg-slate-50 rounded-lg">
                              <Award className="w-6 h-6 text-rose-600 mx-auto mb-2" />
                              <p className="text-2xl font-bold text-slate-900">12</p>
                              <p className="text-sm text-slate-500">Awards Won</p>
                            </div>
                          </div>

                          <h3 className="font-semibold text-slate-900 mb-4">Included Sections</h3>
                          <div className="flex flex-wrap gap-2">
                            {selectedSections.map(sectionId => {
                              const section = sectionTemplates.find(s => s.id === sectionId);
                              return section ? (
                                <Badge key={sectionId} variant="secondary" className="flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  {section.title}
                                </Badge>
                              ) : null;
                            })}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12 text-slate-500">
                        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Generate the report to see a preview</p>
                        <Button 
                          onClick={generateReport}
                          disabled={selectedSections.length === 0}
                          className="mt-4"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Preview
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Report Summary */}
            <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
              <CardHeader>
                <CardTitle className="text-lg">Report Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-2xl font-bold text-indigo-600">{stats.totalSections}</p>
                    <p className="text-xs text-slate-500">Sections</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">~{stats.estimatedPages}</p>
                    <p className="text-xs text-slate-500">Pages</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Completeness</span>
                    <span className="font-medium">{stats.completeness}%</span>
                  </div>
                  <Progress value={stats.completeness} className="h-2" />
                </div>
                <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-600">Generation time: {stats.estimatedTime}</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Templates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  Quick Templates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setSelectedSections([
                    'cover', 'message_principal', 'school_overview', 
                    'academic_achievements', 'student_enrollment', 'faculty_facilities'
                  ])}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Basic Report
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setSelectedSections(sectionTemplates.map(s => s.id))}
                >
                  <LayoutTemplate className="w-4 h-4 mr-2" />
                  Comprehensive Report
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setSelectedSections([
                    'cover', 'academic_achievements', 'student_enrollment',
                    'co_curricular', 'statistical_appendix'
                  ])}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Academic Focus
                </Button>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Download className="w-5 h-5 text-green-600" />
                  Export Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  disabled={!showPreview}
                >
                  <FileDown className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  disabled={!showPreview}
                >
                  <PrinterIcon className="w-4 h-4 mr-2" />
                  Print Report
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  disabled={!showPreview}
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Report
                </Button>
              </CardContent>
            </Card>

            {/* Help */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Pro Tip</p>
                    <p className="text-sm text-blue-700 mt-1">
                      Include the Statistical Appendix for detailed data tables that stakeholders often request during board meetings.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
