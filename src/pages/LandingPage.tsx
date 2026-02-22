import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  FileText,
  Shield,
  TrendingUp,
  Zap,
  Clock,
  CheckCircle,
  ArrowRight,
  Building2,
  GraduationCap,
  Users,
  PieChart,
  Receipt,
  FileCheck,
  Activity,
  ChevronRight,
  Star,
  Quote,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: FileText,
    title: 'Automated Report Generation',
    description: 'Generate UDISE+, APAAR, NCrF, and RTE compliance reports automatically with 99.9% accuracy.',
    color: 'blue',
  },
  {
    icon: Shield,
    title: 'Audit-Ready Documentation',
    description: 'Maintain comprehensive audit trails with digitally signed reports for CBSE, State Boards, and Government inspections.',
    color: 'emerald',
  },
  {
    icon: Receipt,
    title: 'GST Compliance Tracking',
    description: 'Track GST on educational services, generate GSTR reports, and ensure 100% tax compliance.',
    color: 'violet',
  },
  {
    icon: TrendingUp,
    title: 'Interactive Visualizations',
    description: 'Beautiful charts and dashboards that make complex data easy to understand and present.',
    color: 'amber',
  },
  {
    icon: Zap,
    title: 'AI-Powered Insights',
    description: 'Get intelligent recommendations for improvement and early warnings on compliance issues.',
    color: 'rose',
  },
  {
    icon: Clock,
    title: 'Time-Saving Automation',
    description: 'Reduce report preparation time by 80% with smart templates and auto-fill capabilities.',
    color: 'cyan',
  },
];

const stats = [
  { value: '50,000+', label: 'Reports Generated' },
  { value: '500+', label: 'Schools Trust Us' },
  { value: '99.9%', label: 'Accuracy Rate' },
  { value: '24/7', label: 'Support Available' },
];

const reportTypes = [
  { name: 'UDISE+ Reports', icon: Building2, desc: 'Annual data submission to Ministry of Education' },
  { name: 'APAAR ID Registry', icon: GraduationCap, desc: 'One Nation, One Student ID tracking' },
  { name: 'NCrF Credits', icon: Activity, desc: 'National Credit Framework compliance' },
  { name: 'RTE Compliance', icon: FileCheck, desc: 'Right to Education Act adherence' },
  { name: 'Financial Audit', icon: PieChart, desc: 'Comprehensive financial reporting' },
  { name: 'GST Reports', icon: Receipt, desc: 'Tax compliance and GSTR filing' },
];

const testimonials = [
  {
    quote: "Unnati AI has transformed how we handle government reporting. What used to take weeks now takes hours.",
    author: "Dr. Rajesh Kumar",
    role: "Principal, Delhi Public School",
  },
  {
    quote: "The audit reports are comprehensive and saved us during our CBSE inspection. Highly recommended!",
    author: "Mrs. Priya Sharma",
    role: "Administrator, Modern Academy",
  },
  {
    quote: "GST compliance for our institution was a nightmare before Unnati AI. Now it's completely automated.",
    author: "Mr. Amit Patel",
    role: "CFO, Sunshine International School",
  },
];

const governmentSchemes = [
  { name: 'PM SHRI Schools', status: 'Compliant', icon: Star },
  { name: 'Samagra Shiksha', status: 'Tracking', icon: Activity },
  { name: 'Mid-Day Meal', status: 'Reporting', icon: Users },
  { name: 'Beti Bachao Beti Padhao', status: 'Analytics', icon: GraduationCap },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                Unnati AI
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#reports" className="text-slate-600 hover:text-blue-600 transition-colors">Reports</a>
              <a href="#schemes" className="text-slate-600 hover:text-blue-600 transition-colors">Government Schemes</a>
              <Button onClick={() => navigate('/login')} className="bg-blue-600 hover:bg-blue-700">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6">
                <Star className="w-4 h-4" />
                Trusted by 500+ Educational Institutions
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Generate Accurate Reports for{' '}
                <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                  Smooth Operations
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Unlike generic school management software, Unnati AI specializes in generating 
                precise, audit-ready reports that keep your institution compliant and running efficiently.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  onClick={() => navigate('/login')}
                  className="bg-blue-600 hover:bg-blue-700 text-lg px-8"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8"
                  onClick={() => navigate('/login')}
                >
                  View Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-slate-200">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-emerald-400 border-2 border-white"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">Rated 4.9/5 by 500+ schools</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-blue-50 to-emerald-50 rounded-3xl p-8">
                <div className="bg-white rounded-2xl shadow-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-slate-500">Annual Compliance Report</p>
                      <p className="text-lg font-semibold text-slate-900">UDISE+ 2025-26</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: 'Enrollment Data', status: 'Complete', color: 'green' },
                      { label: 'Teacher Records', status: 'Complete', color: 'green' },
                      { label: 'Infrastructure', status: 'Complete', color: 'green' },
                      { label: 'Financial Summary', status: 'In Progress', color: 'amber' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">{item.label}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-slate-900">98%</p>
                        <p className="text-xs text-slate-500">Compliance Score</p>
                      </div>
                      <Button size="sm" className="bg-blue-600">
                        Generate Report
                      </Button>
                    </div>
                  </div>
                </div>
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4"
                >
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4"
                >
                  <Shield className="w-8 h-8 text-emerald-600" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-slate-600 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Why Schools Choose Unnati AI
            </h2>
            <p className="text-lg text-slate-600">
              While other software manages day-to-day operations, we specialize in the critical 
              reporting that keeps your institution compliant and audit-ready.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl bg-${feature.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Types Section */}
      <section id="reports" className="py-20 bg-gradient-to-br from-blue-50 to-emerald-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Comprehensive Reporting Suite
            </h2>
            <p className="text-lg text-slate-600">
              Generate all mandatory reports required by government bodies, CBSE, and state boards.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportTypes.map((report, index) => (
              <motion.div
                key={report.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <report.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{report.name}</h3>
                    <p className="text-sm text-slate-600 mt-1">{report.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Schemes Section */}
      <section id="schemes" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Track Government Schemes & Benefits
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Stay updated with the latest government schemes for educational institutions. 
                Track compliance, apply for benefits, and generate required reports automatically.
              </p>
              <div className="space-y-4">
                {governmentSchemes.map((scheme, index) => (
                  <motion.div
                    key={scheme.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <scheme.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="font-medium text-slate-900">{scheme.name}</span>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                      {scheme.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-emerald-500 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Additional Schemes Supported</h3>
              <div className="space-y-4">
                {[
                  'Rashtriya Madhyamik Shiksha Abhiyan (RMSA)',
                  'Sarva Shiksha Abhiyan (SSA)',
                  'Mid-Day Meal Scheme Reports',
                  'National Education Policy 2020 Compliance',
                  'Digital India - Smart Classroom Initiative',
                  'Atal Tinkering Lab (ATL) Reports',
                  'Kasturba Gandhi Balika Vidyalaya (KGBV)',
                  'Inclusive Education for Disabled',
                ].map((scheme) => (
                  <div key={scheme} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-300" />
                    <span className="text-blue-50">{scheme}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Trusted by Educational Leaders
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <Quote className="w-8 h-8 text-blue-200 mb-4" />
                <p className="text-slate-700 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Reporting?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join 500+ educational institutions that have streamlined their compliance 
              reporting with Unnati AI.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                onClick={() => navigate('/login')}
                className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8"
              >
                Get Started Free
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate('/login')}
                className="border-white text-white hover:bg-white/10 text-lg px-8"
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Unnati AI</span>
              </div>
              <p className="text-sm text-slate-400">
                Intelligent reporting platform designed specifically for Indian educational institutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#reports" className="hover:text-white transition-colors">Reports</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>support@unnati.ai</li>
                <li>+91 1800-XXX-XXXX</li>
                <li>New Delhi, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © 2025 Unnati AI. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
