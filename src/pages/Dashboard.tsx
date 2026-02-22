import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  IdCard,
  FileCheck,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Clock,
  ArrowRight,
  FileText,
  Receipt,
  FileSearch,
  Zap,
} from 'lucide-react';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/contexts/AuthContext';
import { useAuditReports } from '@/hooks/useAuditReports';
import { useGSTCompliance } from '@/hooks/useGSTCompliance';
import { formatNumber, formatDateTime, formatCurrency } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: { value: number; isPositive: boolean };
  color: 'blue' | 'emerald' | 'violet' | 'amber' | 'red';
  isLoading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon: Icon, trend, color, isLoading }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    emerald: 'from-emerald-500 to-emerald-600',
    violet: 'from-violet-500 to-violet-600',
    amber: 'from-amber-500 to-amber-600',
    red: 'from-red-500 to-red-600',
  };

  if (isLoading) {
    return (
      <Card className="border-slate-200">
        <CardContent className="p-5">
          <Skeleton className="h-8 w-24 mb-2" />
          <Skeleton className="h-12 w-32 mb-2" />
          <Skeleton className="h-4 w-20" />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div variants={itemVariants}>
      <Card className="border-slate-200 hover:shadow-md transition-shadow group">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">{title}</p>
              <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
              {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
              {trend && (
                <div className={`flex items-center gap-1 mt-2 text-xs ${trend.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                  {trend.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{trend.value}% from last month</span>
                </div>
              )}
            </div>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const ActivityItem: React.FC<{ activity: { id: string; type: string; description: string; user: string; timestamp: string }; index: number }> = ({ activity, index }) => {
  const icons: Record<string, React.ElementType> = {
    student_added: Users,
    apaar_entered: IdCard,
    report_generated: FileCheck,
    credit_updated: TrendingUp,
    user_login: Clock,
  };

  const Icon = icons[activity.type] || Clock;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
    >
      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-blue-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-700">{activity.description}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-slate-500">{activity.user.split('@')[0]}</span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs text-slate-500">{formatDateTime(activity.timestamp)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { stats, activities, isLoading } = useDashboard();
  const { stats: auditStats } = useAuditReports();
  const { stats: gstStats, summary: gstSummary } = useGSTCompliance();

  const creditData = stats?.creditDistribution.map(item => ({
    name: item.category,
    value: item.credits,
  })) || [];

  const creditColors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];

  const quickActions = [
    { label: 'Government Reports', icon: FileText, path: '/government-reports', color: 'blue' },
    { label: 'Audit Reports', icon: FileSearch, path: '/audit-reports', color: 'emerald' },
    { label: 'GST Compliance', icon: Receipt, path: '/gst-compliance', color: 'violet' },
    { label: 'Analytics', icon: Zap, path: '/analytics', color: 'amber' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-4 lg:p-6 space-y-6"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.name.split(' ')[0]}
          </h1>
          <p className="text-slate-600 mt-1">
            Here's what's happening with your institution today
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
          <Clock className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <Link key={action.label} to={action.path}>
            <Card className="border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group">
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-${action.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <action.icon className={`w-5 h-5 text-${action.color}-600`} />
                </div>
                <span className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{action.label}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-blue-600 transition-colors" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value={isLoading ? '-' : formatNumber(stats?.totalStudents || 0)}
          subtitle="Across all classes"
          icon={Users}
          trend={{ value: 5.2, isPositive: true }}
          color="blue"
          isLoading={isLoading}
        />
        <StatCard
          title="APAAR Linked"
          value={isLoading ? '-' : formatNumber(stats?.apaarLinked || 0)}
          subtitle={`${Math.round((stats?.apaarLinked || 0) / (stats?.totalStudents || 1) * 100)}% completion rate`}
          icon={IdCard}
          trend={{ value: 12.5, isPositive: true }}
          color="emerald"
          isLoading={isLoading}
        />
        <StatCard
          title="Compliance Score"
          value={isLoading ? '-' : `${stats?.complianceScore || 0}%`}
          subtitle="Government standards met"
          icon={FileCheck}
          trend={{ value: 2.1, isPositive: true }}
          color="violet"
          isLoading={isLoading}
        />
        <StatCard
          title="Pending Actions"
          value={isLoading ? '-' : (stats?.pendingActions || 0) + auditStats.openFindings}
          subtitle="Requires attention"
          icon={AlertCircle}
          color="amber"
          isLoading={isLoading}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrollment Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Student Enrollment Trend</CardTitle>
                <select className="bg-white border border-slate-200 rounded-lg text-sm text-slate-700 px-3 py-1.5 focus:outline-none focus:border-blue-500">
                  <option>Last 12 Months</option>
                  <option>Last 6 Months</option>
                  <option>This Year</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                {isLoading ? (
                  <Skeleton className="h-full w-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats?.monthlyEnrollments}>
                      <defs>
                        <linearGradient id="colorEnrollments" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#fff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          color: '#1e293b',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="count"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorEnrollments)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Credit Distribution */}
        <motion.div variants={itemVariants}>
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">NCrF Credit Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                {isLoading ? (
                  <Skeleton className="h-full w-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={creditData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {creditData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={creditColors[index % creditColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#fff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          color: '#1e293b',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {creditData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: creditColors[index % creditColors.length] }}
                    />
                    <span className="text-xs text-slate-600">{entry.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Compliance Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Audit Summary */}
        <motion.div variants={itemVariants}>
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileSearch className="w-5 h-5 text-blue-600" />
                  Audit Summary
                </CardTitle>
                <Link to="/audit-reports">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{auditStats.totalReports}</p>
                  <p className="text-xs text-slate-600">Total Audits</p>
                </div>
                <div className="text-center p-3 bg-amber-50 rounded-lg">
                  <p className="text-2xl font-bold text-amber-600">{auditStats.openFindings}</p>
                  <p className="text-xs text-slate-600">Open Findings</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-2xl font-bold text-red-600">{auditStats.criticalFindings}</p>
                  <p className="text-xs text-slate-600">Critical</p>
                </div>
              </div>
              {auditStats.criticalFindings > 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <p className="text-sm text-red-700">
                    {auditStats.criticalFindings} critical finding{auditStats.criticalFindings > 1 ? 's' : ''} require{auditStats.criticalFindings === 1 ? 's' : ''} immediate attention
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* GST Summary */}
        <motion.div variants={itemVariants}>
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-emerald-600" />
                  GST Summary
                </CardTitle>
                <Link to="/gst-compliance">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-emerald-50 rounded-lg">
                  <p className="text-lg font-bold text-emerald-600">{formatCurrency(gstSummary.netTaxLiability)}</p>
                  <p className="text-xs text-slate-600">Net Tax</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{gstStats.filedReturns}</p>
                  <p className="text-xs text-slate-600">Filed</p>
                </div>
                <div className="text-center p-3 bg-amber-50 rounded-lg">
                  <p className="text-2xl font-bold text-amber-600">{gstStats.pendingReturns}</p>
                  <p className="text-xs text-slate-600">Pending</p>
                </div>
              </div>
              {gstStats.totalPenalties > 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">
                    Total penalties: <span className="font-semibold">{formatCurrency(gstStats.totalPenalties)}</span> (Late fees + Interest)
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-slate-100">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="py-3">
                    <Skeleton className="h-12 w-full" />
                  </div>
                ))
              ) : activities.length === 0 ? (
                <p className="text-center text-slate-500 py-8">No recent activity</p>
              ) : (
                activities.slice(0, 5).map((activity, index) => (
                  <ActivityItem key={activity.id} activity={activity} index={index} />
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};
