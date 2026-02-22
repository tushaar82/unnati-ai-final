import { useState, useCallback } from 'react';
import type { AIInsight, PredictiveAnalytics, CareerRecommendation } from '@/types';

// Simulated AI service - In production, this would connect to ML models
const mockAIInsights: AIInsight[] = [
  {
    id: '1',
    type: 'prediction',
    title: 'Dropout Risk Alert',
    description: '3 students in Class 10 show high dropout risk based on attendance and academic patterns',
    confidence: 0.87,
    category: 'academic',
    relatedStudents: ['st_001', 'st_002', 'st_003'],
    actionable: true,
    suggestedActions: [
      'Schedule parent-teacher meeting',
      'Assign mentor teacher',
      'Provide additional academic support'
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    type: 'anomaly',
    title: 'Unusual Fee Payment Pattern',
    description: 'Fee collection rate dropped 15% this month compared to previous year',
    confidence: 0.92,
    category: 'financial',
    actionable: true,
    suggestedActions: [
      'Send payment reminders',
      'Offer installment options',
      'Review fee structure'
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    type: 'recommendation',
    title: 'Optimal Class Schedule',
    description: 'AI analysis suggests restructuring Tuesday schedule for better learning outcomes',
    confidence: 0.78,
    category: 'operational',
    actionable: true,
    suggestedActions: [
      'Review current timetable',
      'Consult with teachers',
      'Implement pilot program'
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    type: 'sentiment',
    title: 'Student Sentiment Analysis',
    description: 'Positive sentiment increased by 23% after new extracurricular programs',
    confidence: 0.85,
    category: 'behavioral',
    actionable: false,
    createdAt: new Date().toISOString()
  }
];

const mockPredictiveAnalytics: Record<string, PredictiveAnalytics> = {
  'st_001': {
    studentId: 'st_001',
    dropoutRisk: { score: 0.75, factors: ['Low attendance', 'Declining grades', 'Behavioral issues'] },
    performancePrediction: { expectedGrade: 'B-', confidence: 0.82 },
    careerRecommendations: [
      { field: 'Data Science', matchScore: 92, requiredSkills: ['Mathematics', 'Programming', 'Statistics'], relevantCourses: ['Computer Science', 'Mathematics'], careerPath: ['Junior Analyst', 'Data Scientist', 'Senior Data Scientist'], marketDemand: 'high', avgSalary: '₹12-25 LPA' },
      { field: 'Software Engineering', matchScore: 88, requiredSkills: ['Coding', 'Problem Solving', 'Logic'], relevantCourses: ['Computer Science', 'IT'], careerPath: ['Junior Developer', 'Software Engineer', 'Tech Lead'], marketDemand: 'high', avgSalary: '₹10-30 LPA' }
    ],
    learningStyle: 'visual',
    strengths: ['Logical reasoning', 'Mathematical aptitude', 'Problem solving'],
    areasForImprovement: ['Communication skills', 'Time management', 'Regular attendance']
  }
};

export function useAI() {
  const [insights, setInsights] = useState<AIInsight[]>(mockAIInsights);
  const [isLoading, setIsLoading] = useState(false);

  const generateInsights = useCallback(async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setInsights(mockAIInsights);
    setIsLoading(false);
  }, []);

  const getStudentPrediction = useCallback(async (studentId: string): Promise<PredictiveAnalytics | null> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsLoading(false);
    return mockPredictiveAnalytics[studentId] || null;
  }, []);

  const getCareerRecommendations = useCallback(async (studentId: string): Promise<CareerRecommendation[]> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    return mockPredictiveAnalytics[studentId]?.careerRecommendations || [];
  }, []);

  const dismissInsight = useCallback((insightId: string) => {
    setInsights(prev => prev.filter(i => i.id !== insightId));
  }, []);

  return {
    insights,
    isLoading,
    generateInsights,
    getStudentPrediction,
    getCareerRecommendations,
    dismissInsight
  };
}
