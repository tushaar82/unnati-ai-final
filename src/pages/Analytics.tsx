import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Target,
  Zap,
  X,
  CheckCircle2,
  BarChart3,
  Activity,
  Users,
  GraduationCap,
  DollarSign
} from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const performanceData = [
  { month: 'Jan', attendance: 92, performance: 78 },
  { month: 'Feb', attendance: 94, performance: 82 },
  { month: 'Mar', attendance: 91, performance: 80 },
  { month: 'Apr', attendance: 95, performance: 85 },
  { month: 'May', attendance: 93, performance: 88 },
  { month: 'Jun', attendance: 96, performance: 90 }
];

const enrollmentData = [
  { year: '2021', students: 850 },
  { year: '2022', students: 920 },
  { year: '2023', students: 1050 },
  { year: '2024', students: 1180 },
  { year: '2025', students: 1320 }
];

export const Analytics: React.FC = () => {
  const { insights, isLoading, dismissInsight } = useAI();

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'prediction': return Brain;
      case 'anomaly': return AlertTriangle;
      case 'recommendation': return Lightbulb;
      case 'sentiment': return Activity;
      default: return Target;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'prediction': return 'text-violet-400 bg-violet-500/20';
      case 'anomaly': return 'text-amber-400 bg-amber-500/20';
      case 'recommendation': return 'text-emerald-400 bg-emerald-500/20';
      case 'sentiment': return 'text-blue-600 bg-blue-600/20';
      default: return 'text-slate-600 bg-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <Brain className="w-8 h-8 text-violet-400" />
              AI-Powered Analytics
            </h1>
            <p className="text-slate-600 mt-1">Advanced insights powered by machine learning</p>
          </div>
          <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500">
            <Zap className="w-4 h-4 mr-2" />
            Generate New Insights
          </Button>
        </motion.div>

        {/* AI Insights Cards */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/50 border-slate-200">
            <CardHeader>
              <CardTitle className="text-slate-900 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                AI-Generated Insights
              </CardTitle>
              <CardDescription>Smart recommendations based on your data patterns</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {insights.map((insight) => {
                    const Icon = getInsightIcon(insight.type);
                    const colorClass = getInsightColor(insight.type);
                    
                    return (
                      <motion.div
                        key={insight.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white/50 border border-slate-200 rounded-xl p-4 group"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="text-slate-900 font-semibold">{insight.title}</h4>
                                <p className="text-slate-600 text-sm mt-1">{insight.description}</p>
                              </div>
                              <button
                                onClick={() => dismissInsight(insight.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded"
                              >
                                <X className="w-4 h-4 text-slate-500" />
                              </button>
                            </div>
                            
                            <div className="flex items-center gap-4 mt-3">
                              <Badge variant="secondary" className={cn(
                                insight.confidence > 0.85 ? 'bg-emerald-500/20 text-emerald-400' :
                                insight.confidence > 0.7 ? 'bg-amber-500/20 text-amber-400' :
                                'bg-slate-500/20 text-slate-600'
                              )}>
                                {Math.round(insight.confidence * 100)}% Confidence
                              </Badge>
                              <Badge variant="outline" className="text-slate-600">
                                {insight.category}
                              </Badge>
                              {insight.actionable && (
                                <Badge className="bg-violet-500/20 text-violet-400">
                                  Action Required
                                </Badge>
                              )}
                            </div>

                            {insight.suggestedActions && insight.suggestedActions.length > 0 && (
                              <div className="mt-3 pt-3 border-t border-slate-200">
                                <p className="text-xs text-slate-500 mb-2">Suggested Actions:</p>
                                <div className="flex flex-wrap gap-2">
                                  {insight.suggestedActions.map((action, idx) => (
                                    <button
                                      key={idx}
                                      className="text-xs bg-white hover:bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
                                    >
                                      <CheckCircle2 className="w-3 h-3" />
                                      {action}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance Trends */}
          <motion.div variants={itemVariants}>
            <Card className="bg-white/50 border-slate-200">
              <CardHeader>
                <CardTitle className="text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  Performance Trends
                </CardTitle>
                <CardDescription>Attendance vs Academic performance correlation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                      labelStyle={{ color: '#94a3b8' }}
                    />
                    <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={2} name="Attendance %" />
                    <Line type="monotone" dataKey="performance" stroke="#8b5cf6" strokeWidth={2} name="Performance %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Enrollment Growth */}
          <motion.div variants={itemVariants}>
            <Card className="bg-white/50 border-slate-200">
              <CardHeader>
                <CardTitle className="text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Enrollment Growth
                </CardTitle>
                <CardDescription>Year-over-year student enrollment</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={enrollmentData}>
                    <defs>
                      <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="year" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                      labelStyle={{ color: '#94a3b8' }}
                    />
                    <Area type="monotone" dataKey="students" stroke="#06b6d4" fillOpacity={1} fill="url(#colorStudents)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Key Metrics */}
        <motion.div variants={itemVariants}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Avg Attendance', value: '94.2%', change: '+2.3%', icon: Users, color: 'emerald' },
              { label: 'Academic Score', value: '87.5%', change: '+4.1%', icon: GraduationCap, color: 'violet' },
              { label: 'Fee Collection', value: '96.8%', change: '+1.5%', icon: DollarSign, color: 'cyan' },
              { label: 'Dropout Risk', value: '2.1%', change: '-0.8%', icon: AlertTriangle, color: 'amber' }
            ].map((metric, idx) => (
              <Card key={idx} className="bg-white/50 border-slate-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-lg bg-${metric.color}-500/20 flex items-center justify-center`}>
                      <metric.icon className={`w-5 h-5 text-${metric.color}-400`} />
                    </div>
                    <Badge className={metric.change.startsWith('+') ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}>
                      {metric.change}
                    </Badge>
                  </div>
                  <div className="mt-3">
                    <p className="text-2xl font-bold text-slate-900">{metric.value}</p>
                    <p className="text-sm text-slate-600">{metric.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Predictive Analytics Section */}
        <motion.div variants={itemVariants}>
          <Card className="bg-white/50 border-slate-200">
            <CardHeader>
              <CardTitle className="text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-rose-400" />
                Predictive Analytics
              </CardTitle>
              <CardDescription>AI-powered predictions for the upcoming academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="text-slate-900 font-medium">Expected Enrollment</h4>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-slate-900">1,450</span>
                    <span className="text-emerald-400 text-sm mb-1">+9.8%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                  <p className="text-xs text-slate-600">78% confidence based on current trends</p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-slate-900 font-medium">Projected Revenue</h4>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-slate-900">₹5.2Cr</span>
                    <span className="text-emerald-400 text-sm mb-1">+12.3%</span>
                  </div>
                  <Progress value={82} className="h-2" />
                  <p className="text-xs text-slate-600">82% confidence based on fee projections</p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-slate-900 font-medium">At-Risk Students</h4>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-slate-900">28</span>
                    <span className="text-emerald-400 text-sm mb-1">-15.2%</span>
                  </div>
                  <Progress value={91} className="h-2" />
                  <p className="text-xs text-slate-600">91% confidence in identification accuracy</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Analytics;
