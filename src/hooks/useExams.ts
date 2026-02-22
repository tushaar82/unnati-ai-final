import { useState, useCallback } from 'react';
import type { Examination, ExamResult, SubjectResult } from '@/types';
import { generateId } from '@/lib/utils';

const mockExams: Examination[] = [
  {
    id: '1',
    name: 'First Unit Test 2024',
    type: 'unit_test',
    academicYear: '2024-25',
    class: '10',
    subjects: [
      {
        subjectId: 'math',
        subjectName: 'Mathematics',
        examDate: '2024-02-15',
        startTime: '09:00',
        endTime: '11:00',
        maxMarks: 50,
        passingMarks: 17,
        examHall: 'Hall A',
        invigilator: 'Mr. Sharma',
      },
      {
        subjectId: 'sci',
        subjectName: 'Science',
        examDate: '2024-02-16',
        startTime: '09:00',
        endTime: '11:00',
        maxMarks: 50,
        passingMarks: 17,
        examHall: 'Hall A',
        invigilator: 'Mrs. Patel',
      },
    ],
    startDate: '2024-02-15',
    endDate: '2024-02-20',
    status: 'completed',
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Mid Term Examination 2024',
    type: 'mid_term',
    academicYear: '2024-25',
    class: '10',
    subjects: [
      {
        subjectId: 'math',
        subjectName: 'Mathematics',
        examDate: '2024-03-10',
        startTime: '09:00',
        endTime: '12:00',
        maxMarks: 80,
        passingMarks: 27,
        examHall: 'Hall B',
      },
      {
        subjectId: 'sci',
        subjectName: 'Science',
        examDate: '2024-03-11',
        startTime: '09:00',
        endTime: '12:00',
        maxMarks: 80,
        passingMarks: 27,
        examHall: 'Hall B',
      },
    ],
    startDate: '2024-03-10',
    endDate: '2024-03-20',
    status: 'upcoming',
    createdAt: '2024-02-01',
  },
];

const mockResults: ExamResult[] = [
  {
    id: '1',
    examId: '1',
    studentId: 'student1',
    subjectResults: [
      {
        subjectId: 'math',
        subjectName: 'Mathematics',
        theoryMarks: 45,
        totalMarks: 45,
        grade: 'A',
        isPass: true,
      },
      {
        subjectId: 'sci',
        subjectName: 'Science',
        theoryMarks: 42,
        totalMarks: 42,
        grade: 'A',
        isPass: true,
      },
    ],
    totalMarks: 87,
    maxTotalMarks: 100,
    percentage: 87,
    grade: 'A',
    result: 'pass',
    rank: 1,
    publishedAt: '2024-02-25',
  },
];

export function useExams() {
  const [exams, setExams] = useState<Examination[]>(mockExams);
  const [results, setResults] = useState<ExamResult[]>(mockResults);

  const createExam = useCallback((exam: Omit<Examination, 'id' | 'createdAt'>) => {
    const newExam: Examination = {
      ...exam,
      id: generateId(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setExams((prev) => [...prev, newExam]);
    return newExam;
  }, []);

  const updateExam = useCallback((id: string, updates: Partial<Examination>) => {
    setExams((prev) =>
      prev.map((exam) => (exam.id === id ? { ...exam, ...updates } : exam))
    );
  }, []);

  const deleteExam = useCallback((id: string) => {
    setExams((prev) => prev.filter((exam) => exam.id !== id));
  }, []);

  const publishResult = useCallback((examId: string) => {
    setExams((prev) =>
      prev.map((exam) =>
        exam.id === examId
          ? { ...exam, status: 'result_published' as const, resultPublishDate: new Date().toISOString().split('T')[0] }
          : exam
      )
    );
  }, []);

  const addResult = useCallback((result: Omit<ExamResult, 'id'>) => {
    const newResult: ExamResult = {
      ...result,
      id: generateId(),
    };
    setResults((prev) => [...prev, newResult]);
    return newResult;
  }, []);

  const getExamStats = useCallback((examId: string) => {
    const examResults = results.filter((r) => r.examId === examId);
    const totalStudents = examResults.length;
    const passed = examResults.filter((r) => r.result === 'pass').length;
    const failed = examResults.filter((r) => r.result === 'fail').length;
    const avgPercentage =
      totalStudents > 0
        ? examResults.reduce((sum, r) => sum + r.percentage, 0) / totalStudents
        : 0;

    return {
      totalStudents,
      passed,
      failed,
      passPercentage: totalStudents > 0 ? (passed / totalStudents) * 100 : 0,
      avgPercentage,
    };
  }, [results]);

  const getClassPerformance = useCallback(
    (examId: string, subjectId?: string) => {
      const examResults = results.filter((r) => r.examId === examId);
      
      if (subjectId) {
        const subjectMarks = examResults
          .map((r) => r.subjectResults.find((s) => s.subjectId === subjectId)?.totalMarks)
          .filter((m): m is number => m !== undefined);
        
        return {
          highest: Math.max(...subjectMarks, 0),
          lowest: Math.min(...subjectMarks, 0),
          average: subjectMarks.length > 0 ? subjectMarks.reduce((a, b) => a + b, 0) / subjectMarks.length : 0,
        };
      }

      return {
        highest: Math.max(...examResults.map((r) => r.percentage), 0),
        lowest: Math.min(...examResults.map((r) => r.percentage), 0),
        average: examResults.length > 0
          ? examResults.reduce((sum, r) => sum + r.percentage, 0) / examResults.length
          : 0,
      };
    },
    [results]
  );

  return {
    exams,
    results,
    createExam,
    updateExam,
    deleteExam,
    publishResult,
    addResult,
    getExamStats,
    getClassPerformance,
  };
}
