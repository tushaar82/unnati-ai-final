import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Building2,
  Receipt,
  Users,
  Award,
  Target,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useGovernmentReports } from '@/hooks/useGovernmentReports';
import { useCompliance } from '@/hooks/useCompliance';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

interface ScoreCategory {
  id: string;
  name: string;
  score: number;
  weight: number;
  icon: React.ElementType;
  color: string;
  status: 'excellent' | 'good' | 'average' | 'poor';
}

interface TrendData {
  month: string;
  score: number;
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const getScoreGrade = (score: number): { grade: string; color: string; bgColor: string } => {
  if (score >= 95) return { grade: 'A+', color: 'text-emerald-600', bgColor: 'bg-emerald-50' };
  if (score >= 85) return { grade: 'A', color: 'text-green-600', bgColor: 'bg-green-50' };
  if (score >= 70) return { grade: 'B', color: 'text-blue-600', bgColor: 'bg-blue-50' };
  if (score >= 50) return { grade: 'C', color: 'text-amber-600', bgColor: 'bg-amber-50' };
  return { grade: 'D', color: 'text-red-600', bgColor: 'bg-red-50' };
};

const getStatusFromScore = (score: number): 'excellent' | 'good' | 'average' | 'poor' => {
  if (score >= 85) return 'excellent';
  if (score >= 70) return 'good';
  if (score >= 50) return 'average';
  return 'poor';
};

export default function ComplianceScore() {
  const { reports } = useGovernmentReports();
  useCompliance();
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('month');

  // Calculate compliance score based on reports
  const scoreData = useMemo(() => {
    const totalReports = reports.length;
    const submittedReports = reports.filter(r => r.status === 'submitted' || r.status === 'approved').length;
    const approvedReports = reports.filter(r => r.status === 'approved').length;
    const draftReports = reports.filter(r => r.status === 'draft').length;
    
    const submissionRate = totalReports > 0 ? (submittedReports / totalReports) * 100 : 0;
    const approvalRate = submittedReports > 0 ? (approvedReports / submittedReports) * 100 : 0;
    
    return {
      totalReports,
      submittedReports,
      approvedReports,
      draftReports,
      submissionRate,
      approvalRate,
      overallScore: Math.round((submissionRate * 0.6) + (approvalRate * 0.4))
    };
  }, [reports]);

  // Category scores
  const categoryScores: ScoreCategory[] = useMemo(() => {
    const categories = [
      { id: 'government', name: 'Government Reports', icon: Building2, color: '#3b82f6', weight: 30 },
      { id: 'audit', name: 'Audit Compliance', icon: FileText, color: '#8b5cf6', weight: 20 },
      { id: 'gst', name: 'GST Compliance', icon: Receipt, color: '#10b981', weight: 20 },
      { id: 'teacher', name: 'Teacher Compliance', icon: Users, color: '#f59e0b', weight: 15 },
      { id: 'infrastructure', name: 'Infrastructure', icon: Award, color: '#ec4899', weight: 15 }
    ];

    return categories.map(cat => {
      const score = Math.round(70 + Math.random() * 30); // Simulated score
      return {
        ...cat,
        score,
        status: getStatusFromScore(score)
      };
    });
  }, []);

  // Trend data (last 6 months)
  const trendData: TrendData[] = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, index) => ({
      month,
      score: Math.round(65 + (index * 5) + Math.random() * 10)
    }));
  }, []);

  // Radar chart data
  const radarData = useMemo(() => {
    return categoryScores.map(cat => ({
      subject: cat.name,
      A: cat.score,
      fullMark: 100
    }));
  }, [categoryScores]);

  // Recommendations
  const recommendations: Recommendation[] = useMemo(() => [
    {
      id: '1',
      title: 'Submit pending UDISE+ report',
      description: 'The annual UDISE+ report is due in 5 days. Submit now to avoid penalties.',
      impact: 'high',
      category: 'Government Reports'
    },
    {
      id: '2',
      title: 'Complete teacher training records',
      description: 'Update professional development hours for 3 teachers.',
      impact: 'medium',
      category: 'Teacher Compliance'
    },
    {
      id: '3',
      title: 'Reconcile GST returns',
      description: 'GSTR-3B filing has a mismatch in input tax credit.',
      impact: 'high',
      category: 'GST Compliance'
    },
    {
      id: '4',
      title: 'Update infrastructure checklist',
      description: 'Annual infrastructure compliance verification pending.',
      impact: 'low',
      category: 'Infrastructure'
    }
  ], []);

  const grade = getScoreGrade(scoreData.overallScore);

  return (
    <div className="min-h-screen bg-slate-50/50 p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Compliance Health Score</h1>
            <p className="text-slate-500 mt-1">Track your school's compliance performance and get recommendations</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setSelectedPeriod('month')} className={selectedPeriod === 'month' ? 'bg-slate-100' : ''}>Month</Button>
            <Button variant="outline" size="sm" onClick={() => setSelectedPeriod('quarter')} className={selectedPeriod === 'quarter' ? 'bg-slate-100' : ''}>Quarter</Button>
            <Button variant="outline" size="sm" onClick={() => setSelectedPeriod('year')} className={selectedPeriod === 'year' ? 'bg-slate-100' : ''}>Year</Button>
          </div>
        </motion.div>

        {/* Overall Score Card */}
        <motion.div variants={itemVariants}>
          <Card className={`border-2 ${grade.bgColor.replace('bg-', 'border-')}`}>
            <CardContent className="p-8">
              <div className="flex items-center gap-8">
                <div className="relative">
                  <svg className="w-40 h-40 transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="12"
                      className="text-slate-200"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeDasharray={`${(scoreData.overallScore / 100) * 440} 440`}
                      strokeLinecap="round"
                      className={grade.color}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-5xl font-bold ${grade.color}`}>{scoreData.overallScore}</span>
                    <span className="text-sm text-slate-500">/ 100</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h2 className="text-3xl font-bold text-slate-900">Overall Compliance Score</h2>
                    <Badge className={`${grade.bgColor} ${grade.color} text-lg px-4 py-1`}>
                      Grade {grade.grade}
                    </Badge>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Your school is performing <span className="font-semibold">{getStatusFromScore(scoreData.overallScore)}</span> in compliance.
                    {scoreData.overallScore >= 85 
                      ? ' Great job maintaining high standards!' 
                      : ' There are areas that need attention.'}
                  </p>
                  <div className="flex gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span>{scoreData.approvedReports} Approved</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-amber-500" />
                      <span>{scoreData.submittedReports - scoreData.approvedReports} Pending</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <span>{scoreData.draftReports} Draft</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    {trendData[trendData.length - 1].score > trendData[0].score ? (
                      <>
                        <TrendingUp className="w-5 h-5 text-emerald-500" />
                        <span className="text-emerald-600 font-medium">+{trendData[trendData.length - 1].score - trendData[0].score} points</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-5 h-5 text-red-500" />
                        <span className="text-red-600 font-medium">{trendData[trendData.length - 1].score - trendData[0].score} points</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">vs last {selectedPeriod}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Scores & Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-600" />
                  Score by Category
                </CardTitle>
                <CardDescription>Compliance performance across different areas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {categoryScores.map((category) => (
                  <div key={category.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${category.color}20` }}>
                          <category.icon className="w-4 h-4" style={{ color: category.color }} />
                        </div>
                        <span className="font-medium text-slate-700">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-slate-900">{category.score}%</span>
                        <Badge variant={category.status === 'excellent' ? 'default' : category.status === 'good' ? 'secondary' : 'outline'} className="text-xs">
                          {category.status}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={category.score} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-indigo-600" />
                  Compliance Radar
                </CardTitle>
                <CardDescription>Visual breakdown of compliance areas</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name="Score"
                      dataKey="A"
                      stroke="#6366f1"
                      fill="#6366f1"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Trend Chart & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  Compliance Trend
                </CardTitle>
                <CardDescription>Score progression over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ fill: '#6366f1', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                  Recommendations
                </CardTitle>
                <CardDescription>Actions to improve your score</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        rec.impact === 'high' ? 'bg-red-500' : rec.impact === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 text-sm">{rec.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{rec.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {rec.impact} impact
                          </Badge>
                          <span className="text-xs text-slate-400">{rec.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
