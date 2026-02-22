import { useState, useCallback } from 'react';
import type { Employee, AttendanceRecord, PayrollRecord, LeaveApplication } from '@/types';
import { generateId } from '@/lib/utils';

const mockEmployees: Employee[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh@school.edu',
    phone: '9876543210',
    dateOfBirth: '1985-03-15',
    gender: 'male',
    department: 'Mathematics',
    designation: 'Senior Teacher',
    qualification: 'M.Sc., B.Ed.',
    joiningDate: '2018-06-01',
    employmentType: 'full_time',
    basicSalary: 45000,
    address: {
      line1: '123 Teacher Colony',
      city: 'Mumbai',
      district: 'Mumbai Suburban',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India',
    },
    emergencyContact: {
      name: 'Priya Kumar',
      relation: 'Wife',
      phone: '9876543211',
    },
    documents: [],
    status: 'active',
    createdAt: '2018-06-01',
  },
  {
    id: '2',
    employeeId: 'EMP002',
    firstName: 'Sunita',
    lastName: 'Sharma',
    email: 'sunita@school.edu',
    phone: '9876543220',
    dateOfBirth: '1990-07-20',
    gender: 'female',
    department: 'Science',
    designation: 'Teacher',
    qualification: 'M.Sc., B.Ed.',
    joiningDate: '2020-01-15',
    employmentType: 'full_time',
    basicSalary: 35000,
    address: {
      line1: '456 Staff Quarters',
      city: 'Mumbai',
      district: 'Mumbai Suburban',
      state: 'Maharashtra',
      pincode: '400002',
      country: 'India',
    },
    emergencyContact: {
      name: 'Amit Sharma',
      relation: 'Husband',
      phone: '9876543221',
    },
    documents: [],
    status: 'active',
    createdAt: '2020-01-15',
  },
];

const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    employeeId: '1',
    date: '2024-02-20',
    status: 'present',
    checkIn: '08:30',
    checkOut: '16:30',
    workHours: 8,
  },
  {
    id: '2',
    employeeId: '1',
    date: '2024-02-19',
    status: 'present',
    checkIn: '08:45',
    checkOut: '16:45',
    workHours: 8,
  },
  {
    id: '3',
    employeeId: '2',
    date: '2024-02-20',
    status: 'leave',
    remarks: 'Sick leave',
  },
];

const mockPayroll: PayrollRecord[] = [
  {
    id: '1',
    employeeId: '1',
    month: 'January',
    year: 2024,
    basicSalary: 45000,
    allowances: {
      hra: 13500,
      da: 9000,
      ta: 3000,
      medical: 2000,
      other: 1000,
    },
    deductions: {
      pf: 5400,
      tds: 2500,
      other: 500,
    },
    grossSalary: 73500,
    netSalary: 65100,
    paymentStatus: 'paid',
    paymentDate: '2024-02-01',
    paymentMode: 'bank_transfer',
  },
];

const mockLeaves: LeaveApplication[] = [
  {
    id: '1',
    employeeId: '2',
    leaveType: 'sick',
    startDate: '2024-02-20',
    endDate: '2024-02-22',
    totalDays: 3,
    reason: 'Fever and cold',
    status: 'approved',
    appliedAt: '2024-02-19',
    approvedBy: 'Principal',
    approvedAt: '2024-02-19',
    remarks: 'Approved',
  },
];

export function useHR() {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(mockPayroll);
  const [leaves, setLeaves] = useState<LeaveApplication[]>(mockLeaves);

  const addEmployee = useCallback((employee: Omit<Employee, 'id' | 'createdAt'>) => {
    const newEmployee: Employee = {
      ...employee,
      id: generateId(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setEmployees((prev) => [...prev, newEmployee]);
    return newEmployee;
  }, []);

  const updateEmployee = useCallback((id: string, updates: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updates } : emp))
    );
  }, []);

  const deleteEmployee = useCallback((id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  }, []);

  const markAttendance = useCallback((record: Omit<AttendanceRecord, 'id'>) => {
    const newRecord: AttendanceRecord = {
      ...record,
      id: generateId(),
    };
    setAttendance((prev) => [...prev, newRecord]);
    return newRecord;
  }, []);

  const updateAttendance = useCallback((id: string, updates: Partial<AttendanceRecord>) => {
    setAttendance((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, ...updates } : rec))
    );
  }, []);

  const processPayroll = useCallback((record: Omit<PayrollRecord, 'id'>) => {
    const newRecord: PayrollRecord = {
      ...record,
      id: generateId(),
    };
    setPayroll((prev) => [...prev, newRecord]);
    return newRecord;
  }, []);

  const applyLeave = useCallback((leave: Omit<LeaveApplication, 'id' | 'appliedAt' | 'status'>) => {
    const newLeave: LeaveApplication = {
      ...leave,
      id: generateId(),
      appliedAt: new Date().toISOString(),
      status: 'pending',
    };
    setLeaves((prev) => [...prev, newLeave]);
    return newLeave;
  }, []);

  const approveLeave = useCallback((leaveId: string, approvedBy: string, remarks?: string) => {
    setLeaves((prev) =>
      prev.map((leave) =>
        leave.id === leaveId
          ? {
              ...leave,
              status: 'approved',
              approvedBy,
              approvedAt: new Date().toISOString(),
              remarks,
            }
          : leave
      )
    );
  }, []);

  const rejectLeave = useCallback((leaveId: string, remarks?: string) => {
    setLeaves((prev) =>
      prev.map((leave) =>
        leave.id === leaveId
          ? { ...leave, status: 'rejected', remarks }
          : leave
      )
    );
  }, []);

  const getAttendanceStats = useCallback(
    (employeeId: string, month: string, year: number) => {
      const empAttendance = attendance.filter(
        (a) =>
          a.employeeId === employeeId &&
          a.date.startsWith(`${year}-${month.padStart(2, '0')}`)
      );

      const present = empAttendance.filter((a) => a.status === 'present').length;
      const absent = empAttendance.filter((a) => a.status === 'absent').length;
      const halfDay = empAttendance.filter((a) => a.status === 'half_day').length;
      const leave = empAttendance.filter((a) => a.status === 'leave').length;

      return {
        present,
        absent,
        halfDay,
        leave,
        total: empAttendance.length,
        attendancePercentage: empAttendance.length > 0
          ? ((present + halfDay * 0.5) / empAttendance.length) * 100
          : 0,
      };
    },
    [attendance]
  );

  const getPayrollSummary = useCallback((month: string, year: number) => {
    const monthPayroll = payroll.filter(
      (p) => p.month === month && p.year === year
    );

    return {
      totalEmployees: monthPayroll.length,
      totalGross: monthPayroll.reduce((sum, p) => sum + p.grossSalary, 0),
      totalNet: monthPayroll.reduce((sum, p) => sum + p.netSalary, 0),
      totalDeductions: monthPayroll.reduce(
        (sum, p) =>
          sum + p.deductions.pf + p.deductions.tds + (p.deductions.esi || 0) + (p.deductions.loan || 0) + p.deductions.other,
        0
      ),
      paid: monthPayroll.filter((p) => p.paymentStatus === 'paid').length,
      pending: monthPayroll.filter((p) => p.paymentStatus === 'pending').length,
    };
  }, [payroll]);

  return {
    employees,
    attendance,
    payroll,
    leaves,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    markAttendance,
    updateAttendance,
    processPayroll,
    applyLeave,
    approveLeave,
    rejectLeave,
    getAttendanceStats,
    getPayrollSummary,
  };
}
