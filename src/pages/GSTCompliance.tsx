import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Receipt,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Download,
  FileCheck,
  Calendar,
  Building2,
  AlertTriangle,
  ChevronRight,
  IndianRupee,
  Search,
  Filter,
} from 'lucide-react';
import { useGSTCompliance } from '@/hooks/useGSTCompliance';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import type { GSTCompliance } from '@/types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const statusColors = {
  filed: 'bg-green-100 text-green-700 border-green-200',
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  late: 'bg-red-100 text-red-700 border-red-200',
  overdue: 'bg-red-100 text-red-700 border-red-200',
};

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export const GSTCompliance: React.FC = () => {
  const { returns, summary, stats, fileReturn, getUpcomingDueDates, generateGSTRReport } = useGSTCompliance();
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedReturn, setSelectedReturn] = useState<GSTCompliance | null>(null);

  const filteredReturns = returns.filter(ret => {
    if (filterType !== 'all' && ret.returnType !== filterType) return false;
    if (filterStatus !== 'all' && ret.status !== filterStatus) return false;
    return true;
  });

  const upcomingDueDates = getUpcomingDueDates();

  const statCards = [
    { 
      title: 'Total Output Tax', 
      value: formatCurrency(summary.totalOutputTax), 
      icon: Receipt, 
      color: 'bg-blue-500',
      trend: 'YTD'
    },
    { 
      title: 'Input Tax Credit', 
      value: formatCurrency(summary.totalInputTax), 
      icon: FileCheck, 
      color: 'bg-emerald-500',
      trend: 'YTD'
    },
    { 
      title: 'Net Tax Liability', 
      value: formatCurrency(summary.netTaxLiability), 
      icon: IndianRupee, 
      color: 'bg-amber-500',
      trend: 'Payable'
    },
    { 
      title: 'Pending Returns', 
      value: stats.pendingReturns, 
      icon: Clock, 
      color: 'bg-red-500',
      trend: stats.overdueReturns > 0 ? `${stats.overdueReturns} overdue` : 'On track'
    },
  ];

  const gstinInfo = {
    gstin: '07AABCU9603R1ZX',
    businessName: 'Delhi Public School',
    registrationDate: '2017-07-01',
    status: 'Active',
    constitution: 'Society',
    taxType: 'Regular',
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">GST Compliance</h1>
          <p className="text-slate-600 mt-1">Tax filing, returns management, and compliance tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Reports
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <FileText className="w-4 h-4" />
            File Return
          </Button>
        </div>
      </motion.div>

      {/* GSTIN Info Card */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <Building2 className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{gstinInfo.businessName}</h2>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-slate-600">
                      <span className="font-medium">GSTIN:</span> {gstinInfo.gstin}
                    </span>
                    <Badge className="bg-green-100 text-green-700">{gstinInfo.status}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-slate-500">Registration Date</p>
                  <p className="font-medium text-slate-900">{formatDate(gstinInfo.registrationDate)}</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-500">Constitution</p>
                  <p className="font-medium text-slate-900">{gstinInfo.constitution}</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-500">Taxpayer Type</p>
                  <p className="font-medium text-slate-900">{gstinInfo.taxType}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="border-slate-200 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.trend}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Tax Trend */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Monthly Tax Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(value) => `₹${value / 1000}k`} tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                  <Bar dataKey="cgst" stackId="a" fill="#3b82f6" name="CGST" />
                  <Bar dataKey="sgst" stackId="a" fill="#10b981" name="SGST" />
                  <Bar dataKey="igst" stackId="a" fill="#f59e0b" name="IGST" />
                  <Legend />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tax Distribution */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Tax Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Taxable Collections', value: summary.taxableCollections },
                      { name: 'Exempted Collections', value: summary.exemptedCollections },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    <Cell fill="#3b82f6" />
                    <Cell fill="#10b981" />
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Upcoming Due Dates */}
      {upcomingDueDates.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-amber-800">
                <AlertTriangle className="w-5 h-5" />
                Upcoming Due Dates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingDueDates.map((ret) => (
                  <div key={ret.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-amber-200">
                    <div>
                      <p className="font-medium text-slate-900">{ret.returnType}</p>
                      <p className="text-sm text-slate-600">{ret.period}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-amber-700">
                        Due {formatDate(ret.dueDate)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {Math.ceil((new Date(ret.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg">
          <Filter className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-600">Filter:</span>
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm bg-transparent border-none focus:outline-none text-slate-900"
          >
            <option value="all">All Returns</option>
            <option value="GSTR1">GSTR-1</option>
            <option value="GSTR3B">GSTR-3B</option>
            <option value="GSTR9">GSTR-9 (Annual)</option>
          </select>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg">
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm bg-transparent border-none focus:outline-none text-slate-900"
          >
            <option value="all">All Status</option>
            <option value="filed">Filed</option>
            <option value="pending">Pending</option>
            <option value="late">Late</option>
          </select>
        </div>
      </motion.div>

      {/* Returns Table */}
      <motion.div variants={itemVariants}>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">GST Returns History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Return</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Period</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">Taxable Value</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">Total Tax</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Status</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Due Date</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReturns.map((ret) => (
                    <tr key={ret.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-slate-900">{ret.returnType}</p>
                          <p className="text-xs text-slate-500">{ret.id}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-900">{ret.period}</td>
                      <td className="py-4 px-4 text-right text-slate-900">{formatCurrency(ret.taxableValue)}</td>
                      <td className="py-4 px-4 text-right text-slate-900">{formatCurrency(ret.totalTax)}</td>
                      <td className="py-4 px-4 text-center">
                        <Badge className={statusColors[ret.status]}>
                          {ret.status.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-center text-slate-600">{formatDate(ret.dueDate)}</td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {ret.status === 'pending' && (
                            <Button 
                              size="sm" 
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={() => fileReturn(ret.id)}
                            >
                              File Now
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedReturn(ret)}
                          >
                            View
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Return Detail Dialog */}
      <Dialog open={!!selectedReturn} onOpenChange={() => setSelectedReturn(null)}>
        <DialogContent className="max-w-3xl">
          {selectedReturn && (
            <div className="space-y-6">
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <DialogTitle className="text-2xl">{selectedReturn.returnType} Details</DialogTitle>
                    <p className="text-slate-500 mt-1">{selectedReturn.id} • {selectedReturn.period}</p>
                  </div>
                  <Badge className={statusColors[selectedReturn.status]}>
                    {selectedReturn.status.toUpperCase()}
                  </Badge>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg text-center">
                  <p className="text-sm text-slate-500">Taxable Value</p>
                  <p className="text-xl font-bold text-slate-900">{formatCurrency(selectedReturn.taxableValue)}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg text-center">
                  <p className="text-sm text-slate-500">CGST + SGST</p>
                  <p className="text-xl font-bold text-slate-900">{formatCurrency(selectedReturn.cgst + selectedReturn.sgst)}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg text-center">
                  <p className="text-sm text-slate-500">Total Tax</p>
                  <p className="text-xl font-bold text-slate-900">{formatCurrency(selectedReturn.totalTax)}</p>
                </div>
              </div>

              {selectedReturn.lateFees > 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 text-red-800 mb-2">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium">Late Filing Penalties</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-600">Late Fees: </span>
                      <span className="font-medium text-red-700">{formatCurrency(selectedReturn.lateFees)}</span>
                    </div>
                    <div>
                      <span className="text-slate-600">Interest: </span>
                      <span className="font-medium text-red-700">{formatCurrency(selectedReturn.interest)}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button className="gap-2" onClick={() => generateGSTRReport(selectedReturn.returnType, selectedReturn.period)}>
                  <Download className="w-4 h-4" />
                  Download JSON
                </Button>
                {selectedReturn.status === 'pending' && (
                  <Button 
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      fileReturn(selectedReturn.id);
                      setSelectedReturn(null);
                    }}
                  >
                    <FileText className="w-4 h-4" />
                    File Return
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};
