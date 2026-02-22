import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Users,
  Download,
  RefreshCw,
  Filter,
  Calendar,
  School,
  Award,
  BookOpen,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
// Types
interface ChartData {
  name: string;
  value?: number;
  [key: string]: any;
}

interface VisualizationConfig {
  id: string;
  name: string;
  type: 'pie' | 'bar' | 'line' | 'area' | 'radar';
  data: ChartData[];
  colors: string[];
  description: string;
  category: 'students' | 'academic' | 'attendance' | 'performance';
}

// Mock data for visualizations
const MOCK_VISUALIZATIONS: VisualizationConfig[] = [
  {
    id: '1',
    name: 'Student Gender Distribution',
    type: 'pie',
    description: 'Distribution of students by gender across all classes',
    category: 'students',
    colors: ['#3b82f6', '#ec4899', '#8b5cf6'],
    data: [
      { name: 'Male', value: 485 },
      { name: 'Female', value: 412 },
      { name: 'Other', value: 23 },
    ],
  },
  {
    id: '2',
    name: 'Class-wise Student Strength',
    type: 'bar',
    description: 'Number of students in each class',
    category: 'students',
    colors: ['#3b82f6'],
    data: [
      { name: 'Class 6', value: 120 },
      { name: 'Class 7', value: 135 },
      { name: 'Class 8', value: 128 },
      { name: 'Class 9', value: 142 },
      { name: 'Class 10', value: 138 },
      { name: 'Class 11', value: 125 },
      { name: 'Class 12', value: 132 },
    ],
  },
  {
    id: '3',
    name: 'Monthly Attendance Trend',
    type: 'line',
    description: 'Average attendance percentage over the last 6 months',
    category: 'attendance',
    colors: ['#10b981'],
    data: [
      { name: 'Aug', value: 87 },
      { name: 'Sep', value: 89 },
      { name: 'Oct', value: 91 },
      { name: 'Nov', value: 88 },
      { name: 'Dec', value: 85 },
      { name: 'Jan', value: 92 },
    ],
  },
  {
    id: '4',
    name: 'Grade Distribution',
    type: 'pie',
    description: 'Distribution of grades across all subjects',
    category: 'academic',
    colors: ['#22c55e', '#84cc16', '#eab308', '#f97316', '#ef4444'],
    data: [
      { name: 'A+ (90-100%)', value: 245 },
      { name: 'A (80-89%)', value: 380 },
      { name: 'B (70-79%)', value: 185 },
      { name: 'C (60-69%)', value: 75 },
      { name: 'Below 60%', value: 35 },
    ],
  },
  {
    id: '5',
    name: 'Subject Performance Analysis',
    type: 'radar',
    description: 'Average marks distribution across subjects',
    category: 'academic',
    colors: ['#3b82f6', '#8b5cf6'],
    data: [
      { name: 'Mathematics', A: 85, B: 78 },
      { name: 'Science', A: 88, B: 82 },
      { name: 'English', A: 82, B: 85 },
      { name: 'Social Studies', A: 86, B: 80 },
      { name: 'Hindi', A: 84, B: 83 },
      { name: 'Computer', A: 90, B: 88 },
    ],
  },
  {
    id: '6',
    name: 'Fee Collection Trends',
    type: 'area',
    description: 'Monthly fee collection over the academic year',
    category: 'performance',
    colors: ['#8b5cf6'],
    data: [
      { name: 'Apr', value: 450000 },
      { name: 'May', value: 380000 },
      { name: 'Jun', value: 420000 },
      { name: 'Jul', value: 395000 },
      { name: 'Aug', value: 410000 },
      { name: 'Sep', value: 435000 },
      { name: 'Oct', value: 390000 },
      { name: 'Nov', value: 425000 },
      { name: 'Dec', value: 380000 },
      { name: 'Jan', value: 440000 },
    ],
  },
];

// Summary stats
const SUMMARY_STATS = [
  { label: 'Total Students', value: 920, change: '+12%', trend: 'up', icon: Users },
  { label: 'Avg Attendance', value: '89.4%', change: '+2.3%', trend: 'up', icon: Calendar },
  { label: 'Pass Rate', value: '94.2%', change: '+1.8%', trend: 'up', icon: Award },
  { label: 'Total Revenue', value: '₹42.5L', change: '+8.5%', trend: 'up', icon: TrendingUp },
];



export const DataVisualization: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedChart, setSelectedChart] = useState<string>('1');
  const [dateRange, setDateRange] = useState('6months');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter visualizations
  const filteredVisualizations = useMemo(() => {
    if (activeTab === 'all') return MOCK_VISUALIZATIONS;
    return MOCK_VISUALIZATIONS.filter(v => v.category === activeTab);
  }, [activeTab]);

  // Get selected chart config
  const selectedChartConfig = useMemo(() => {
    return MOCK_VISUALIZATIONS.find(v => v.id === selectedChart) || MOCK_VISUALIZATIONS[0];
  }, [selectedChart]);

  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Data refreshed successfully');
    }, 1500);
  };

  // Handle export
  const handleExport = (format: 'png' | 'pdf' | 'svg') => {
    toast.success(`Chart exported as ${format.toUpperCase()}`);
  };

  // Render chart based on type
  const renderChart = (config: VisualizationConfig) => {
    const commonProps = {
      width: '100%',
      height: 300,
    };

    switch (config.type) {
      case 'pie':
        return (
          <ResponsiveContainer {...commonProps}>
            <PieChart>
              <Pie
                data={config.data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {config.data.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={config.colors[index % config.colors.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer {...commonProps}>
            <BarChart data={config.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fill: '#64748b' }} />
              <YAxis tick={{ fill: '#64748b' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill={config.colors[0]} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'line':
        return (
          <ResponsiveContainer {...commonProps}>
            <LineChart data={config.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fill: '#64748b' }} />
              <YAxis tick={{ fill: '#64748b' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={config.colors[0]}
                strokeWidth={2}
                dot={{ fill: config.colors[0], strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer {...commonProps}>
            <AreaChart data={config.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fill: '#64748b' }} />
              <YAxis tick={{ fill: '#64748b' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={config.colors[0]}
                fill={config.colors[0]}
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'radar':
        return (
          <ResponsiveContainer {...commonProps}>
            <RadarChart data={config.data}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
              <PolarRadiusAxis tick={{ fill: '#64748b' }} />
              <Radar
                name="Section A"
                dataKey="A"
                stroke={config.colors[0]}
                fill={config.colors[0]}
                fillOpacity={0.3}
              />
              <Radar
                name="Section B"
                dataKey="B"
                stroke={config.colors[1]}
                fill={config.colors[1]}
                fillOpacity={0.3}
              />
              <Legend />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'students':
        return <Users className="w-4 h-4" />;
      case 'academic':
        return <BookOpen className="w-4 h-4" />;
      case 'attendance':
        return <Calendar className="w-4 h-4" />;
      case 'performance':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <BarChart3 className="w-4 h-4" />;
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Data Visualization</h1>
          <p className="text-slate-600 mt-1">Interactive charts and visual analytics</p>
        </div>
        <div className="flex gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[150px] bg-white border-slate-200">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="border-slate-200"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {SUMMARY_STATS.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="bg-white border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                    <div className={`flex items-center gap-1 mt-2 text-sm ${
                      stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                      <span>{stat.change}</span>
                      <span className="text-slate-400">vs last month</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <stat.icon className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white border border-slate-200">
          <TabsTrigger value="all" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            All Charts
          </TabsTrigger>
          <TabsTrigger value="students" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Students
          </TabsTrigger>
          <TabsTrigger value="academic" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Academic
          </TabsTrigger>
          <TabsTrigger value="attendance" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Attendance
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {/* Featured Chart */}
          <Card className="bg-white border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-xl font-semibold text-slate-900">
                  {selectedChartConfig.name}
                </CardTitle>
                <CardDescription className="text-slate-600">
                  {selectedChartConfig.description}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Select value={selectedChart} onValueChange={setSelectedChart}>
                  <SelectTrigger className="w-[200px] bg-white border-slate-200">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Select chart" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredVisualizations.map((v) => (
                      <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport('png')}
                  className="border-slate-200"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                {renderChart(selectedChartConfig)}
              </div>
            </CardContent>
          </Card>

          {/* Chart Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredVisualizations
              .filter(v => v.id !== selectedChart)
              .map((chart, index) => (
                <motion.div
                  key={chart.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card 
                    className="bg-white border-slate-200 cursor-pointer hover:border-blue-300 transition-colors"
                    onClick={() => setSelectedChart(chart.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-blue-50 rounded-lg">
                            {getCategoryIcon(chart.category)}
                          </div>
                          <div>
                            <CardTitle className="text-base font-semibold text-slate-900">{chart.name}</CardTitle>
                            <CardDescription className="text-sm text-slate-600">{chart.description}</CardDescription>
                          </div>
                        </div>
                        <Badge variant="outline" className="capitalize border-slate-200">
                          {chart.type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px]">
                        {renderChart(chart)}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Insights */}
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-slate-200 mt-8">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <School className="w-5 h-5 text-blue-600" />
            Quick Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-slate-200">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900">Attendance Improvement</p>
                <p className="text-sm text-slate-600">Overall attendance has improved by 3.2% compared to last term.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-slate-200">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Award className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900">Top Performers</p>
                <p className="text-sm text-slate-600">Class 10-A has the highest average marks at 87.5%.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-slate-200">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900">New Admissions</p>
                <p className="text-sm text-slate-600">45 new students admitted this month across all classes.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
