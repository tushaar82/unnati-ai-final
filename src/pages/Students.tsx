import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Edit2,
  Trash2,
  Eye,
  Download,
  ChevronLeft,
  ChevronRight,
  X,
  IdCard,
} from 'lucide-react';
import { useStudents } from '@/hooks/useStudents';
import type { Student, StudentFilter } from '@/types';
import { formatDate, getStatusColor, getInitials, cn } from '@/lib/utils';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { classOptions, sectionOptions, genderOptions, statusOptions } from '@/data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
};

export const Students: React.FC = () => {
  const { students, isLoading, pagination, fetchStudents, deleteStudent } = useStudents();
  const [filters, setFilters] = useState<StudentFilter>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  useEffect(() => {
    fetchStudents(filters, pagination.page, pagination.limit);
  }, [filters, pagination.page, pagination.limit]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters(prev => ({ ...prev, search: searchQuery }));
  };

  const handleFilterChange = (key: keyof StudentFilter, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value === 'all' ? undefined : value }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setShowViewDialog(true);
  };

  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (studentToDelete) {
      await deleteStudent(studentToDelete.id);
      setShowDeleteDialog(false);
      setStudentToDelete(null);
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student Management</h1>
          <p className="text-slate-600 mt-1">
            Manage student records, APAAR IDs, and academic information
          </p>
        </div>
        <a
          href="/students/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Student
        </a>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, PEN, or APAAR ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
            />
          </div>
        </form>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors',
            showFilters
              ? 'bg-blue-50 text-blue-600 border border-blue-200'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          )}
        >
          <Filter className="w-4 h-4" />
          Filters
          {Object.keys(filters).length > 0 && (
            <span className="px-1.5 py-0.5 text-xs bg-blue-600 text-white rounded-full">
              {Object.keys(filters).length}
            </span>
          )}
        </button>

        {/* Export */}
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-50 transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden"
        >
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-xs text-slate-600 mb-1.5">Class</label>
                <select
                  value={filters.class || 'all'}
                  onChange={(e) => handleFilterChange('class', e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Classes</option>
                  {classOptions.map(c => <option key={c} value={c}>Class {c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1.5">Section</label>
                <select
                  value={filters.section || 'all'}
                  onChange={(e) => handleFilterChange('section', e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Sections</option>
                  {sectionOptions.map(s => <option key={s} value={s}>Section {s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1.5">Status</label>
                <select
                  value={filters.status || 'all'}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1.5">APAAR Status</label>
                <select
                  value={filters.apaarStatus || 'all'}
                  onChange={(e) => handleFilterChange('apaarStatus', e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All</option>
                  <option value="linked">APAAR Linked</option>
                  <option value="pending">APAAR Pending</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1.5">Gender</label>
                <select
                  value={filters.gender || 'all'}
                  onChange={(e) => handleFilterChange('gender', e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Genders</option>
                  {genderOptions.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button
                onClick={clearFilters}
                className="text-sm text-slate-400 hover:text-slate-900 flex items-center gap-1"
              >
                <X className="w-4 h-4" />
                Clear filters
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Student</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Class/Section</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">UDISE PEN</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">APAAR ID</th>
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
                    <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-6 w-16" /></td>
                    <td className="px-4 py-3"><Skeleton className="h-8 w-8 ml-auto" /></td>
                  </tr>
                ))
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                        <Search className="w-8 h-8 text-slate-500" />
                      </div>
                      <p className="text-slate-600">No students found</p>
                      <button
                        onClick={clearFilters}
                        className="text-blue-600 hover:text-cyan-300 text-sm"
                      >
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <motion.tr
                    key={student.id}
                    variants={rowVariants}
                    className="hover:bg-slate-100/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-white font-semibold text-sm">
                          {getInitials(`${student.firstName} ${student.lastName}`)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{student.firstName} {student.lastName}</p>
                          <p className="text-xs text-slate-500">{student.gender === 'male' ? 'Male' : student.gender === 'female' ? 'Female' : 'Other'} • {student.category.toUpperCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-slate-700">Class {student.class}-{student.section}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-slate-400">{student.udisePen}</span>
                    </td>
                    <td className="px-4 py-3">
                      {student.apaarId ? (
                        <div className="flex items-center gap-2">
                          <IdCard className="w-4 h-4 text-emerald-400" />
                          <span className="text-sm font-mono text-emerald-400">{student.apaarId}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-amber-500">Not linked</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={getStatusColor(student.status)}>
                        {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 bg-white border-slate-200">
                          <DropdownMenuItem onClick={() => handleView(student)} className="text-slate-700 focus:text-white focus:bg-slate-700">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-slate-700 focus:text-white focus:bg-slate-700">
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="bg-slate-700" />
                          <DropdownMenuItem
                            onClick={() => handleDeleteClick(student)}
                            className="text-red-400 focus:text-red-400 focus:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} students
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchStudents(filters, pagination.page - 1, pagination.limit)}
              disabled={pagination.page === 1}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-slate-400">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              onClick={() => fetchStudents(filters, pagination.page + 1, pagination.limit)}
              disabled={pagination.page === pagination.totalPages}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* View Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl bg-white border-slate-200 text-slate-900 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">Student Details</DialogTitle>
            <DialogDescription className="text-slate-600">
              Complete information about the student
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-6 mt-4">
              {/* Basic Info */}
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-white font-bold text-2xl">
                  {getInitials(`${selectedStudent.firstName} ${selectedStudent.lastName}`)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{selectedStudent.firstName} {selectedStudent.middleName} {selectedStudent.lastName}</h3>
                  <p className="text-slate-600">Class {selectedStudent.class}-{selectedStudent.section} • Roll No. {selectedStudent.rollNumber}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className={getStatusColor(selectedStudent.status)}>
                      {selectedStudent.status.charAt(0).toUpperCase() + selectedStudent.status.slice(1)}
                    </Badge>
                    {selectedStudent.apaarId && (
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                        APAAR Linked
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">UDISE PEN</p>
                  <p className="text-sm font-mono text-slate-700">{selectedStudent.udisePen}</p>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">APAAR ID</p>
                  <p className="text-sm font-mono text-emerald-400">{selectedStudent.apaarId || 'Not linked'}</p>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Date of Birth</p>
                  <p className="text-sm text-slate-700">{formatDate(selectedStudent.dateOfBirth)}</p>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Gender</p>
                  <p className="text-sm text-slate-700 capitalize">{selectedStudent.gender}</p>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Category</p>
                  <p className="text-sm text-slate-700 uppercase">{selectedStudent.category}</p>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Religion</p>
                  <p className="text-sm text-slate-700">{selectedStudent.religion}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">Contact Information</h4>
                <div className="p-3 bg-slate-100 rounded-lg space-y-2">
                  <p className="text-sm text-slate-700"><span className="text-slate-500">Phone:</span> {selectedStudent.contact.phone || 'N/A'}</p>
                  <p className="text-sm text-slate-700"><span className="text-slate-500">Email:</span> {selectedStudent.contact.email || 'N/A'}</p>
                  <p className="text-sm text-slate-700"><span className="text-slate-500">Address:</span> {selectedStudent.address.line1}, {selectedStudent.address.city}, {selectedStudent.address.state} - {selectedStudent.address.pincode}</p>
                </div>
              </div>

              {/* Guardian Info */}
              {selectedStudent.guardian.father && (
                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Father's Information</h4>
                  <div className="p-3 bg-slate-100 rounded-lg space-y-2">
                    <p className="text-sm text-slate-700"><span className="text-slate-500">Name:</span> {selectedStudent.guardian.father.name}</p>
                    <p className="text-sm text-slate-700"><span className="text-slate-500">Occupation:</span> {selectedStudent.guardian.father.occupation || 'N/A'}</p>
                    <p className="text-sm text-slate-700"><span className="text-slate-500">Phone:</span> {selectedStudent.guardian.father.phone || 'N/A'}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="bg-white border-slate-200 text-slate-900">
          <DialogHeader>
            <DialogTitle className="text-xl text-red-400">Delete Student</DialogTitle>
            <DialogDescription className="text-slate-600">
              Are you sure you want to delete this student? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {studentToDelete && (
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-white font-medium">{studentToDelete.firstName} {studentToDelete.lastName}</p>
              <p className="text-sm text-slate-400">Class {studentToDelete.class}-{studentToDelete.section} • {studentToDelete.udisePen}</p>
            </div>
          )}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => setShowDeleteDialog(false)}
              className="px-4 py-2 bg-slate-100 text-slate-900 rounded-lg hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};
