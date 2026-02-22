import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { Input } from '@/components/ui/input';
import { 
  Clock, 
  Users, 
  BookOpen,
  Plus,
  MapPin,
  User
} from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const timeSlots = [
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 10:30', // Break
  '10:30 - 11:30',
  '11:30 - 12:30',
  '12:30 - 01:30', // Lunch
  '01:30 - 02:30',
  '02:30 - 03:30',
  '03:30 - 04:30',
];

const classes = ['9-A', '9-B', '10-A', '10-B', '11-Science', '11-Commerce', '12-Science', '12-Commerce'];

const timetableData: Record<string, Record<string, { subject: string; teacher: string; room: string }>> = {
  '9-A': {
    'Monday-0': { subject: 'Mathematics', teacher: 'R. Kumar', room: '101' },
    'Monday-1': { subject: 'Science', teacher: 'S. Sharma', room: '102' },
    'Monday-3': { subject: 'English', teacher: 'A. Patel', room: '103' },
    'Monday-4': { subject: 'Hindi', teacher: 'M. Gupta', room: '104' },
    'Monday-6': { subject: 'Social Studies', teacher: 'P. Singh', room: '105' },
    'Monday-7': { subject: 'Computer', teacher: 'V. Rao', room: 'Lab 1' },
    'Tuesday-0': { subject: 'Science', teacher: 'S. Sharma', room: '102' },
    'Tuesday-1': { subject: 'Mathematics', teacher: 'R. Kumar', room: '101' },
    'Tuesday-3': { subject: 'Hindi', teacher: 'M. Gupta', room: '104' },
    'Tuesday-4': { subject: 'English', teacher: 'A. Patel', room: '103' },
    'Tuesday-6': { subject: 'PT', teacher: 'Coach Raj', room: 'Ground' },
    'Tuesday-7': { subject: 'Art', teacher: 'K. Mehta', room: 'Art Room' },
  }
};

export function Timetable() {
  const [selectedClass, setSelectedClass] = useState('9-A');
  const [isAddPeriodOpen, setIsAddPeriodOpen] = useState(false);

  const getPeriod = (day: string, periodIndex: number) => {
    const key = `${day}-${periodIndex}`;
    return timetableData[selectedClass]?.[key];
  };

  const isBreak = (periodIndex: number) => periodIndex === 2 || periodIndex === 5;

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Timetable Management</h1>
          <p className="text-slate-500 mt-1">Manage class schedules and periods</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select Class" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls} value={cls}>Class {cls}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isAddPeriodOpen} onOpenChange={setIsAddPeriodOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Period
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Period</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label>Day</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select day" />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map((day) => (
                        <SelectItem key={day} value={day}>{day}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Time Slot</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot, idx) => (
                        <SelectItem key={idx} value={String(idx)}>{slot}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Subject</Label>
                  <Input placeholder="Enter subject name" />
                </div>
                <div>
                  <Label>Teacher</Label>
                  <Input placeholder="Enter teacher name" />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Add Period
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
            <Users className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{classes.length}</div>
            <p className="text-xs text-slate-500">Active classes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Periods/Day</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">7</div>
            <p className="text-xs text-slate-500">Teaching periods</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">12</div>
            <p className="text-xs text-slate-500">Total subjects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Teachers</CardTitle>
            <User className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">25</div>
            <p className="text-xs text-slate-500">Teaching staff</p>
          </CardContent>
        </Card>
      </div>

      {/* Timetable View */}
      <Card>
        <CardHeader>
          <CardTitle>Class Timetable - {selectedClass}</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-32">Time / Day</TableHead>
                {days.map((day) => (
                  <TableHead key={day} className="text-center min-w-[140px]">{day}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {timeSlots.map((slot, periodIndex) => (
                <TableRow key={periodIndex}>
                  <TableCell className="font-medium bg-slate-50">
                    {isBreak(periodIndex) ? (
                      <span className="text-amber-600">{slot}</span>
                    ) : (
                      slot
                    )}
                  </TableCell>
                  {days.map((day) => {
                    const period = getPeriod(day, periodIndex);
                    if (isBreak(periodIndex)) {
                      return (
                        <TableCell key={day} className="text-center bg-amber-50">
                          <Badge className="bg-amber-100 text-amber-700 border-amber-200">
                            {periodIndex === 2 ? 'Short Break' : 'Lunch Break'}
                          </Badge>
                        </TableCell>
                      );
                    }
                    return (
                      <TableCell key={day} className="p-2">
                        {period ? (
                          <div className="bg-blue-50 rounded-lg p-2 text-center">
                            <p className="font-medium text-blue-900 text-sm">{period.subject}</p>
                            <p className="text-xs text-blue-600">{period.teacher}</p>
                            <p className="text-xs text-slate-500 flex items-center justify-center gap-1 mt-1">
                              <MapPin className="h-3 w-3" />
                              {period.room}
                            </p>
                          </div>
                        ) : (
                          <div className="h-16 flex items-center justify-center">
                            <span className="text-slate-300">-</span>
                          </div>
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Teacher Workload */}
      <Card>
        <CardHeader>
          <CardTitle>Teacher Workload Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teacher</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Classes</TableHead>
                <TableHead>Periods/Week</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: 'R. Kumar', dept: 'Mathematics', classes: 4, periods: 24 },
                { name: 'S. Sharma', dept: 'Science', classes: 4, periods: 24 },
                { name: 'A. Patel', dept: 'English', classes: 6, periods: 30 },
                { name: 'M. Gupta', dept: 'Hindi', classes: 6, periods: 30 },
                { name: 'P. Singh', dept: 'Social Studies', classes: 4, periods: 20 },
              ].map((teacher) => (
                <TableRow key={teacher.name}>
                  <TableCell className="font-medium">{teacher.name}</TableCell>
                  <TableCell>{teacher.dept}</TableCell>
                  <TableCell>{teacher.classes}</TableCell>
                  <TableCell>{teacher.periods}</TableCell>
                  <TableCell>
                    <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      Active
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
