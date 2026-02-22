import { useState, useCallback } from 'react';
import type { Student, StudentFilter } from '@/types';
import { studentApi } from '@/api/demoApi';

export const useStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });

  const fetchStudents = useCallback(async (filters?: StudentFilter, page: number = 1, limit: number = 20) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await studentApi.getStudents(filters, page, limit);
      
      if (response.success && response.data) {
        setStudents(response.data);
        if (response.meta) {
          setPagination({
            page: response.meta.page,
            limit: response.meta.limit,
            total: response.meta.total,
            totalPages: response.meta.totalPages,
          });
        }
      } else {
        setError(response.error || 'Failed to fetch students');
      }
    } catch (err) {
      setError('An error occurred while fetching students');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getStudentById = useCallback(async (id: string) => {
    try {
      const response = await studentApi.getStudentById(id);
      if (response.success && response.data) {
        return response.data;
      }
      return null;
    } catch (err) {
      console.error('Failed to fetch student:', err);
      return null;
    }
  }, []);

  const createStudent = useCallback(async (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await studentApi.createStudent(student);
      if (response.success) {
        return { success: true, data: response.data, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to create student' };
    }
  }, []);

  const updateStudent = useCallback(async (id: string, updates: Partial<Student>) => {
    try {
      const response = await studentApi.updateStudent(id, updates);
      if (response.success) {
        setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
        return { success: true, data: response.data, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to update student' };
    }
  }, []);

  const deleteStudent = useCallback(async (id: string) => {
    try {
      const response = await studentApi.deleteStudent(id);
      if (response.success) {
        setStudents(prev => prev.filter(s => s.id !== id));
        return { success: true, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to delete student' };
    }
  }, []);

  const bulkUpdateApaar = useCallback(async (updates: { studentId: string; apaarId: string }[]) => {
    try {
      const response = await studentApi.bulkUpdateApaar(updates);
      if (response.success) {
        await fetchStudents();
        return { success: true, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to update APAAR IDs' };
    }
  }, [fetchStudents]);

  return {
    students,
    isLoading,
    error,
    pagination,
    fetchStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    bulkUpdateApaar,
  };
};
