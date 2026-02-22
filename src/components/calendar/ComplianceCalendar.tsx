import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Bell,
  Building2,
  IndianRupee,
  FileText,
  Send,
  Plus
} from 'lucide-react';
import { useDeadlineReminders } from '@/hooks/useDeadlineReminders';
import { formatPenalty, getUrgencyColor } from '@/utils/penaltyCalculator';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { ComplianceDeadline } from '@/types';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  deadlines: ComplianceDeadline[];
}

export const ComplianceCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDeadline, setSelectedDeadline] = useState<ComplianceDeadline | null>(null);
  const [showDeadlineDialog, setShowDeadlineDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showReminderDialog, setShowReminderDialog] = useState(false);
  const [reminderType, setReminderType] = useState<'email' | 'sms' | 'whatsapp'>('email');

  const {
    deadlines,
    upcomingDeadlines,
    overdueDeadlines,
    urgentDeadlines,
    isLoading,
    getDaysUntil,
    getCalendarData,
    getSummary,
    sendReminder,
    markAsSubmitted,
    addDeadline
  } = useDeadlineReminders();

  const summary = getSummary();

  // New deadline form state
  const [newDeadline, setNewDeadline] = useState({
    reportName: '',
    authority: '',
    dueDate: '',
    frequency: 'monthly' as ComplianceDeadline['frequency'],
    penaltyAmount: 0,
    description: ''
  });

  // Generate calendar grid
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const monthDeadlines = getCalendarData(year, month);
    
    const days: CalendarDay[] = [];
    
    // Previous month padding
    for (let i = 0; i < startingDay; i++) {
      days.push({ date: 0, isCurrentMonth: false, isToday: false, deadlines: [] });
    }
    
    // Current month
    const today = new Date();
    for (let date = 1; date <= daysInMonth; date++) {
      const isToday = today.getDate() === date && 
                      today.getMonth() === month && 
                      today.getFullYear() === year;
      
      const dayDeadlines = monthDeadlines.filter(d => d.day === date);
      
      days.push({
        date,
        isCurrentMonth: true,
        isToday,
        deadlines: dayDeadlines as ComplianceDeadline[]
      });
    }
    
    // Next month padding
    const remainingCells = 42 - days.length;
    for (let i = 0; i < remainingCells; i++) {
      days.push({ date: 0, isCurrentMonth: false, isToday: false, deadlines: [] });
    }
    
    return days;
  }, [currentDate, getCalendarData]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleDeadlineClick = (deadline: ComplianceDeadline) => {
    setSelectedDeadline(deadline);
    setShowDeadlineDialog(true);
  };

  const handleSendReminder = async () => {
    if (selectedDeadline) {
      await sendReminder(selectedDeadline.id, reminderType);
      setShowReminderDialog(false);
      setShowDeadlineDialog(false);
    }
  };

  const handleMarkSubmitted = async () => {
    if (selectedDeadline) {
      await markAsSubmitted(selectedDeadline.id);
      setShowDeadlineDialog(false);
    }
  };

  const handleAddDeadline = async () => {
    await addDeadline({
      reportType: 'custom',
      ...newDeadline
    });
    setShowAddDialog(false);
    setNewDeadline({
      reportName: '',
      authority: '',
      dueDate: '',
      frequency: 'monthly',
      penaltyAmount: 0,
      description: ''
    });
  };

  const getStatusBadge = (deadline: ComplianceDeadline) => {
    const daysUntil = getDaysUntil(deadline.dueDate);
    
    if (daysUntil < 0) {
      return <Badge variant="destructive" className="text-xs">Overdue</Badge>;
    }
    if (daysUntil <= 7) {
      return <Badge className="bg-red-500 text-white text-xs">Due Soon</Badge>;
    }
    if (daysUntil <= 30) {
      return <Badge className="bg-amber-500 text-white text-xs">Upcoming</Badge>;
    }
    return <Badge variant="secondary" className="text-xs">Scheduled</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-blue-600" />
            Compliance Calendar
          </h2>
          <p className="text-slate-600 mt-1">
            Track all government report deadlines and avoid penalties
          </p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Custom Deadline
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{summary.total}</p>
              <p className="text-xs text-slate-500">Total Deadlines</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{summary.overdue}</p>
              <p className="text-xs text-slate-500">Overdue</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{summary.dueSoon}</p>
              <p className="text-xs text-slate-500">Due This Week</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">
                {formatPenalty(summary.totalPenalties)}
              </p>
              <p className="text-xs text-slate-500">Potential Penalties</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
        >
          {/* Calendar Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-semibold text-slate-900">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateMonth('prev')}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateMonth('next')}
                  className="h-8 w-8"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
            >
              Today
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map(day => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-slate-500 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => (
                <motion.div
                  key={index}
                  whileHover={day.isCurrentMonth ? { scale: 1.05 } : {}}
                  className={cn(
                    'min-h-[80px] p-2 rounded-lg border transition-colors',
                    day.isCurrentMonth
                      ? 'bg-white border-slate-100 hover:border-blue-200 cursor-pointer'
                      : 'bg-slate-50 border-transparent',
                    day.isToday && 'bg-blue-50 border-blue-200'
                  )}
                >
                  {day.isCurrentMonth && (
                    <>
                      <span
                        className={cn(
                          'text-sm font-medium',
                          day.isToday ? 'text-blue-600' : 'text-slate-700'
                        )}
                      >
                        {day.date}
                      </span>
                      {day.deadlines.length > 0 && (
                        <div className="mt-1 space-y-1">
                          {day.deadlines.slice(0, 2).map((deadline, idx) => {
                            const daysUntil = getDaysUntil(deadline.dueDate);
                            const colorClass = 
                              daysUntil < 0 ? 'bg-red-500' :
                              daysUntil <= 7 ? 'bg-amber-500' : 'bg-blue-500';
                            
                            return (
                              <button
                                key={idx}
                                onClick={() => handleDeadlineClick(deadline)}
                                className={cn(
                                  'w-full text-left text-[10px] px-1.5 py-0.5 rounded text-white truncate',
                                  colorClass
                                )}
                              >
                                {deadline.reportName.split(' ').slice(0, 2).join(' ')}
                              </button>
                            );
                          })}
                          {day.deadlines.length > 2 && (
                            <div className="text-[10px] text-slate-500 text-center">
                              +{day.deadlines.length - 2} more
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="px-4 py-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-slate-600">Overdue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-amber-500" />
              <span className="text-slate-600">Due Soon (&le;7 days)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-blue-500" />
              <span className="text-slate-600">Upcoming (&gt;7 days)</span>
            </div>
          </div>
        </motion.div>

        {/* Upcoming Deadlines List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" />
              Upcoming Deadlines
            </h3>
          </div>
          
          <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
            <AnimatePresence>
              {upcomingDeadlines.slice(0, 10).map((deadline, index) => {
                const daysUntil = getDaysUntil(deadline.dueDate);
                
                return (
                  <motion.div
                    key={deadline.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleDeadlineClick(deadline)}
                    className="p-3 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 text-sm truncate">
                          {deadline.reportName}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {deadline.authority}
                        </p>
                      </div>
                      {getStatusBadge(deadline)}
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 text-xs">
                        <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                        <span className={cn(
                          daysUntil < 0 ? 'text-red-600 font-medium' :
                          daysUntil <= 7 ? 'text-amber-600 font-medium' :
                          'text-slate-600'
                        )}>
                          {new Date(deadline.dueDate).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                      {deadline.penaltyAmount > 0 && (
                        <div className="flex items-center gap-1 text-xs text-rose-600">
                          <IndianRupee className="w-3 h-3" />
                          {formatPenalty(deadline.penaltyAmount)} penalty
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            
            {upcomingDeadlines.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-emerald-500" />
                <p>No upcoming deadlines</p>
                <p className="text-sm">All caught up!</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Deadline Detail Dialog */}
      <Dialog open={showDeadlineDialog} onOpenChange={setShowDeadlineDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              {selectedDeadline?.reportName}
            </DialogTitle>
            <DialogDescription>
              {selectedDeadline?.description}
            </DialogDescription>
          </DialogHeader>
          
          {selectedDeadline && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Due Date</p>
                  <p className="font-medium text-slate-900">
                    {new Date(selectedDeadline.dueDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500">Days Remaining</p>
                  <p className={cn(
                    'font-medium',
                    getDaysUntil(selectedDeadline.dueDate) < 0 ? 'text-red-600' :
                    getDaysUntil(selectedDeadline.dueDate) <= 7 ? 'text-amber-600' :
                    'text-emerald-600'
                  )}>
                    {getDaysUntil(selectedDeadline.dueDate) < 0 
                      ? `${Math.abs(getDaysUntil(selectedDeadline.dueDate))} days overdue`
                      : `${getDaysUntil(selectedDeadline.dueDate)} days left`
                    }
                  </p>
                </div>
              </div>
              
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500">Submitting Authority</p>
                <p className="font-medium text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  {selectedDeadline.authority}
                </p>
              </div>
              
              {selectedDeadline.penaltyAmount > 0 && (
                <div className="p-3 bg-rose-50 rounded-lg border border-rose-100">
                  <p className="text-xs text-rose-600">Potential Penalty</p>
                  <p className="font-medium text-rose-700">
                    {formatPenalty(selectedDeadline.penaltyAmount)}
                  </p>
                  <p className="text-xs text-rose-600 mt-1">
                    If not submitted by due date
                  </p>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={() => setShowReminderDialog(true)}
                >
                  <Bell className="w-4 h-4" />
                  Send Reminder
                </Button>
                <Button
                  className="flex-1 gap-2"
                  onClick={handleMarkSubmitted}
                  disabled={isLoading}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Mark Submitted
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Deadline Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Custom Deadline</DialogTitle>
            <DialogDescription>
              Add a new compliance deadline to track
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reportName">Report Name</Label>
              <Input
                id="reportName"
                value={newDeadline.reportName}
                onChange={(e) => setNewDeadline({ ...newDeadline, reportName: e.target.value })}
                placeholder="Enter report name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="authority">Submitting Authority</Label>
              <Input
                id="authority"
                value={newDeadline.authority}
                onChange={(e) => setNewDeadline({ ...newDeadline, authority: e.target.value })}
                placeholder="Enter authority name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={newDeadline.dueDate}
                onChange={(e) => setNewDeadline({ ...newDeadline, dueDate: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select
                value={newDeadline.frequency}
                onValueChange={(v: ComplianceDeadline['frequency']) => 
                  setNewDeadline({ ...newDeadline, frequency: v })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="half_yearly">Half-Yearly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddDeadline} disabled={!newDeadline.reportName || !newDeadline.dueDate}>
              Add Deadline
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Send Reminder Dialog */}
      <Dialog open={showReminderDialog} onOpenChange={setShowReminderDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Send className="w-5 h-5 text-blue-600" />
              Send Reminder
            </DialogTitle>
            <DialogDescription>
              Send a reminder notification for {selectedDeadline?.reportName}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Reminder Type</Label>
              <Select
                value={reminderType}
                onValueChange={(v: 'email' | 'sms' | 'whatsapp') => setReminderType(v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="sms">SMS</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-600">
              <p>This will send a reminder notification to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Principal</li>
                <li>Admin Staff</li>
                <li>Compliance Officer</li>
              </ul>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReminderDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendReminder} disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send Reminder'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ComplianceCalendar;