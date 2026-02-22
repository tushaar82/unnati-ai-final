import { useState } from 'react';
import { useExams } from '@/hooks/useExams';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { 
  GraduationCap, 
  Calendar, 
  Clock, 
  Users, 
  TrendingUp,
  Plus,
  FileText,
  Award
} from 'lucide-react';
import { format } from 'date-fns';

export function ExamManagement() {
  const { 
    exams, 
    results, 
    publishResult,
    getExamStats
  } = useExams();
  
  const [selectedExam, setSelectedExam] = useState<string>('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const examTypes = [
    { value: 'unit_test', label: 'Unit Test' },
    { value: 'mid_term', label: 'Mid Term' },
    { value: 'final', label: 'Final Exam' },
    { value: 'quiz', label: 'Quiz' },
    { value: 'practical', label: 'Practical' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">Upcoming</Badge>;
      case 'ongoing':
        return <Badge className="bg-amber-50 text-amber-700 border-amber-200">Ongoing</Badge>;
      case 'completed':
        return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Completed</Badge>;
      case 'result_published':
        return <Badge className="bg-purple-50 text-purple-700 border-purple-200">Results Published</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const selectedExamData = exams.find(e => e.id === selectedExam);
  const examStats = selectedExam ? getExamStats(selectedExam) : null;

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Examination Management</h1>
          <p className="text-slate-500 mt-1">Manage exams, schedules, and results</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Exam
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Examination</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label>Exam Name</Label>
                  <Input placeholder="e.g., First Unit Test 2024" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Exam Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {examTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Class</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {['9', '10', '11', '12'].map((cls) => (
                          <SelectItem key={cls} value={cls}>Class {cls}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input type="date" />
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Create Examination
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
            <GraduationCap className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{exams.length}</div>
            <p className="text-xs text-slate-500">
              This academic year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {exams.filter(e => e.status === 'upcoming').length}
            </div>
            <p className="text-xs text-slate-500">
              Scheduled exams
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Results Published</CardTitle>
            <FileText className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {exams.filter(e => e.status === 'result_published').length}
            </div>
            <p className="text-xs text-slate-500">
              This year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Pass %</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">87.5%</div>
            <p className="text-xs text-slate-500">
              Overall pass rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="exams" className="space-y-4">
        <TabsList className="bg-slate-100">
          <TabsTrigger value="exams">Examinations</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="exams" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Date Range</TableHead>
                    <TableHead>Subjects</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exams.map((exam) => (
                    <TableRow key={exam.id}>
                      <TableCell className="font-medium text-slate-900">{exam.name}</TableCell>
                      <TableCell className="capitalize">{exam.type.replace('_', ' ')}</TableCell>
                      <TableCell>Class {exam.class}</TableCell>
                      <TableCell>
                        {format(new Date(exam.startDate), 'MMM d')} - {format(new Date(exam.endDate), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>{exam.subjects.length} subjects</TableCell>
                      <TableCell>{getStatusBadge(exam.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {exam.status === 'completed' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => publishResult(exam.id)}
                            >
                              <Award className="h-4 w-4 mr-1" />
                              Publish
                            </Button>
                          )}
                          <Button size="sm" variant="ghost">View</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          {exams.map((exam) => (
            <Card key={exam.id}>
              <CardHeader>
                <CardTitle className="text-lg">{exam.name} - Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {exam.subjects.map((subject, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="font-semibold text-blue-600">{idx + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{subject.subjectName}</p>
                          <p className="text-sm text-slate-500">{subject.examHall || 'TBA'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-900">
                          {format(new Date(subject.examDate), 'EEE, MMM d, yyyy')}
                        </p>
                        <p className="text-sm text-slate-500 flex items-center gap-1 justify-end">
                          <Clock className="h-3 w-3" />
                          {subject.startTime} - {subject.endTime}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="results" className="space-y-4">
          <div className="flex gap-4">
            <Select value={selectedExam} onValueChange={setSelectedExam}>
              <SelectTrigger className="w-72">
                <SelectValue placeholder="Select Exam" />
              </SelectTrigger>
              <SelectContent>
                {exams.filter(e => e.status === 'result_published').map((exam) => (
                  <SelectItem key={exam.id} value={exam.id}>{exam.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedExamData && examStats && (
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Users className="h-8 w-8 mx-auto text-slate-500 mb-2" />
                    <p className="text-2xl font-bold text-slate-900">{examStats.totalStudents}</p>
                    <p className="text-sm text-slate-500">Total Students</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Award className="h-8 w-8 mx-auto text-emerald-500 mb-2" />
                    <p className="text-2xl font-bold text-emerald-600">{examStats.passed}</p>
                    <p className="text-sm text-slate-500">Passed</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <TrendingUp className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                    <p className="text-2xl font-bold text-blue-600">{examStats.passPercentage.toFixed(1)}%</p>
                    <p className="text-sm text-slate-500">Pass %</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <GraduationCap className="h-8 w-8 mx-auto text-purple-500 mb-2" />
                    <p className="text-2xl font-bold text-purple-600">{examStats.avgPercentage.toFixed(1)}%</p>
                    <p className="text-sm text-slate-500">Average %</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Total Marks</TableHead>
                    <TableHead>Percentage</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.map((result) => (
                    <TableRow key={result.id}>
                      <TableCell>
                        <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm">
                          {result.rank}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium">{result.studentId}</TableCell>
                      <TableCell>{result.totalMarks} / {result.maxTotalMarks}</TableCell>
                      <TableCell>{result.percentage}%</TableCell>
                      <TableCell>
                        <Badge className="bg-purple-50 text-purple-700 border-purple-200">
                          {result.grade}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          result.result === 'pass'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }>
                          {result.result.toUpperCase()}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Mathematics', 'Science', 'English', 'Social Studies'].map((subject, idx) => {
                  const avg = [72.5, 76.2, 81.3, 78.9][idx];
                  return (
                    <div key={subject} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-slate-900">{subject}</span>
                        <span className="text-slate-500">{avg}% avg</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${avg}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
