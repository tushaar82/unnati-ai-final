import { useState, useMemo } from 'react';
import { useHR } from '@/hooks/useHR';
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
  Users, 
  UserCheck, 
  Calendar, 
  DollarSign, 
  Clock,
  Plus,
  Search,
  Briefcase,
  FileText
} from 'lucide-react';
import { format } from 'date-fns';
import type { AttendanceRecord, PayrollRecord, LeaveApplication } from '@/types';

export function HR() {
  const { 
    employees, 
    attendance, 
    payroll, 
    leaves,
    markAttendance
  } = useHR();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [isMarkAttendanceOpen, setIsMarkAttendanceOpen] = useState(false);
  const [newAttendance, setNewAttendance] = useState({
    employeeId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'present' as const,
    checkIn: '',
    checkOut: ''
  });

  // Calculate stats
  const stats = useMemo(() => {
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(e => e.status === 'active').length;
    const today = new Date().toISOString().split('T')[0];
    const presentToday = attendance.filter(a => a.date === today && a.status === 'present').length;
    const onLeaveToday = attendance.filter(a => a.date === today && a.status === 'leave').length;
    const monthlyPayroll = payroll
      .filter(p => p.month === selectedMonth)
      .reduce((sum, p) => sum + p.netSalary, 0);
    
    return {
      totalEmployees,
      activeEmployees,
      presentToday,
      onLeaveToday,
      totalMonthlyPayroll: monthlyPayroll
    };
  }, [employees, attendance, payroll, selectedMonth]);

  // Calculate leave stats
  const leaveStats = useMemo(() => {
    const pending = leaves.filter(l => l.status === 'pending').length;
    const approved = leaves.filter(l => l.status === 'approved' && l.approvedAt?.startsWith(selectedMonth)).length;
    const casual = leaves.filter(l => l.leaveType === 'casual').length;
    const sick = leaves.filter(l => l.leaveType === 'sick').length;
    return { pending, approved, casual, sick };
  }, [leaves, selectedMonth]);

  const departments = Array.from(new Set(employees.map(e => e.department)));

  const filteredEmployees = employees.filter((emp) => 
    `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getEmployeeStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-slate-100 text-slate-700">Inactive</Badge>;
      case 'on_leave':
        return <Badge className="bg-amber-50 text-amber-700 border-amber-200">On Leave</Badge>;
      case 'terminated':
        return <Badge className="bg-red-50 text-red-700 border-red-200">Terminated</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getAttendanceBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Present</Badge>;
      case 'absent':
        return <Badge className="bg-red-50 text-red-700 border-red-200">Absent</Badge>;
      case 'half_day':
        return <Badge className="bg-amber-50 text-amber-700 border-amber-200">Half Day</Badge>;
      case 'leave':
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">Leave</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleMarkAttendance = () => {
    if (newAttendance.employeeId) {
      markAttendance(newAttendance);
      setIsMarkAttendanceOpen(false);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">HR & Payroll Management</h1>
          <p className="text-slate-500 mt-1">Manage employees, attendance, and payroll</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.totalEmployees}</div>
            <p className="text-xs text-slate-500">
              {stats.activeEmployees} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <UserCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{stats.presentToday}</div>
            <p className="text-xs text-slate-500">
              {stats.activeEmployees > 0 ? ((stats.presentToday / stats.activeEmployees) * 100).toFixed(0) : 0}% attendance
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
            <Calendar className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{stats.onLeaveToday}</div>
            <p className="text-xs text-slate-500">
              Today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Payroll</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">₹{stats.totalMonthlyPayroll.toLocaleString()}</div>
            <p className="text-xs text-slate-500">
              {selectedMonth}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="employees" className="space-y-4">
        <TabsList className="bg-slate-100">
          <TabsTrigger value="employees">Employees</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
          <TabsTrigger value="leaves">Leave Management</TabsTrigger>
        </TabsList>

        <TabsContent value="employees" className="space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search employees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Designation</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((emp) => (
                    <TableRow key={emp.id}>
                      <TableCell className="font-mono text-slate-600">{emp.employeeId}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-slate-900">{emp.firstName} {emp.lastName}</p>
                          <p className="text-sm text-slate-500">{emp.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{emp.department}</TableCell>
                      <TableCell>{emp.designation}</TableCell>
                      <TableCell>{format(new Date(emp.joiningDate), 'MMM d, yyyy')}</TableCell>
                      <TableCell>{getEmployeeStatusBadge(emp.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <Input 
                type="date" 
                defaultValue={new Date().toISOString().split('T')[0]}
                className="w-40"
              />
            </div>
            <Dialog open={isMarkAttendanceOpen} onOpenChange={setIsMarkAttendanceOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Clock className="h-4 w-4 mr-2" />
                  Mark Attendance
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Mark Attendance</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <Label>Employee</Label>
                    <Select 
                      value={newAttendance.employeeId}
                      onValueChange={(val) => setNewAttendance({...newAttendance, employeeId: val})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select employee" />
                      </SelectTrigger>
                      <SelectContent>
                        {employees.filter(e => e.status === 'active').map((emp) => (
                          <SelectItem key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <Select 
                      value={newAttendance.status}
                      onValueChange={(val: any) => setNewAttendance({...newAttendance, status: val})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="present">Present</SelectItem>
                        <SelectItem value="absent">Absent</SelectItem>
                        <SelectItem value="half_day">Half Day</SelectItem>
                        <SelectItem value="leave">Leave</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Check In</Label>
                      <Input 
                        type="time" 
                        value={newAttendance.checkIn}
                        onChange={(e) => setNewAttendance({...newAttendance, checkIn: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Check Out</Label>
                      <Input 
                        type="time" 
                        value={newAttendance.checkOut}
                        onChange={(e) => setNewAttendance({...newAttendance, checkOut: e.target.value})}
                      />
                    </div>
                  </div>
                  <Button onClick={handleMarkAttendance} className="w-full bg-blue-600 hover:bg-blue-700">
                    Save Attendance
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Hours</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendance.slice(0, 20).map((record: AttendanceRecord) => {
                    const emp = employees.find(e => e.id === record.employeeId);
                    const hours = record.checkIn && record.checkOut 
                      ? ((new Date(`2000-01-01T${record.checkOut}`).getTime() - 
                          new Date(`2000-01-01T${record.checkIn}`).getTime()) / (1000 * 60 * 60)).toFixed(1)
                      : '-';
                    return (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{emp?.firstName} {emp?.lastName}</TableCell>
                        <TableCell>{format(new Date(record.date), 'MMM d, yyyy')}</TableCell>
                        <TableCell>{getAttendanceBadge(record.status)}</TableCell>
                        <TableCell>{record.checkIn || '-'}</TableCell>
                        <TableCell>{record.checkOut || '-'}</TableCell>
                        <TableCell>{hours} hrs</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll" className="space-y-4">
          <div className="flex justify-between items-center">
            <Input 
              type="month" 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-40"
            />
            <Button className="bg-blue-600 hover:bg-blue-700">
              <DollarSign className="h-4 w-4 mr-2" />
              Process Payroll
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Month</TableHead>
                    <TableHead>Basic Salary</TableHead>
                    <TableHead>Deductions</TableHead>
                    <TableHead>Net Salary</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payroll.map((record: PayrollRecord) => {
                    const emp = employees.find(e => e.id === record.employeeId);
                    const totalDeductions = record.deductions.pf + record.deductions.tds + 
                      (record.deductions.esi || 0) + (record.deductions.loan || 0) + record.deductions.other;
                    return (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{emp?.firstName} {emp?.lastName}</TableCell>
                        <TableCell>{record.month}</TableCell>
                        <TableCell>₹{record.basicSalary.toLocaleString()}</TableCell>
                        <TableCell className="text-red-600">-₹{totalDeductions.toLocaleString()}</TableCell>
                        <TableCell className="font-medium text-emerald-600">₹{record.netSalary.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={
                            record.paymentStatus === 'paid'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : record.paymentStatus === 'processed'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }>
                            {record.paymentStatus.toUpperCase()}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaves" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <FileText className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                  <p className="text-2xl font-bold text-slate-900">{leaveStats.pending}</p>
                  <p className="text-sm text-slate-500">Pending Requests</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Briefcase className="h-8 w-8 mx-auto text-emerald-500 mb-2" />
                  <p className="text-2xl font-bold text-slate-900">{leaveStats.approved}</p>
                  <p className="text-sm text-slate-500">Approved This Month</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Clock className="h-8 w-8 mx-auto text-amber-500 mb-2" />
                  <p className="text-2xl font-bold text-slate-900">{leaveStats.casual}</p>
                  <p className="text-sm text-slate-500">Casual Leaves Taken</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Calendar className="h-8 w-8 mx-auto text-purple-500 mb-2" />
                  <p className="text-2xl font-bold text-slate-900">{leaveStats.sick}</p>
                  <p className="text-sm text-slate-500">Sick Leaves Taken</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaves.map((leave: LeaveApplication) => {
                    const emp = employees.find(e => e.id === leave.employeeId);
                    const start = new Date(leave.startDate);
                    const end = new Date(leave.endDate);
                    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                    return (
                      <TableRow key={leave.id}>
                        <TableCell className="font-medium">{emp?.firstName} {emp?.lastName}</TableCell>
                        <TableCell className="capitalize">{leave.leaveType.replace('_', ' ')}</TableCell>
                        <TableCell>{format(start, 'MMM d, yyyy')}</TableCell>
                        <TableCell>{format(end, 'MMM d, yyyy')}</TableCell>
                        <TableCell>{days} days</TableCell>
                        <TableCell className="max-w-xs truncate">{leave.reason}</TableCell>
                        <TableCell>
                          <Badge className={
                            leave.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : leave.status === 'rejected'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }>
                            {leave.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
