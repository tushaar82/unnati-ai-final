import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  FileArchive,
  CheckCircle2,
  Clock,
  Building2,
  Users,
  GraduationCap,
  Wallet,
  School,
  FileCheck,
  Package,
  ChevronRight,
  Loader2,
  FolderOpen,
  FileSpreadsheet,
  FileCode,
  AlertCircle,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface DocumentCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  documents: DocumentItem[];
}

interface DocumentItem {
  id: string;
  name: string;
  description: string;
  fileSize: string;
  lastUpdated: string;
  status: 'available' | 'generating' | 'missing';
}

const documentCategories: DocumentCategory[] = [
  {
    id: 'govt_reports',
    name: 'Government Reports',
    description: 'Last 3 years of all government report submissions',
    icon: Building2,
    documents: [
      { id: 'gov_1', name: 'UDISE+ Annual Report 2025-26', description: 'Complete school profile submission', fileSize: '2.4 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'gov_2', name: 'APAAR ID Generation Report', description: 'Academic ID generation status', fileSize: '1.8 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'gov_3', name: 'NCrF Credit Accumulation Report', description: 'Credit accumulation and transfer', fileSize: '3.2 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'gov_4', name: 'RTE Compliance Report 2024-25', description: 'RTE Act compliance status', fileSize: '1.5 MB', lastUpdated: '2024-12-20', status: 'available' },
      { id: 'gov_5', name: 'UDISE+ Annual Report 2024-25', description: 'Previous year submission', fileSize: '2.2 MB', lastUpdated: '2024-09-30', status: 'available' },
      { id: 'gov_6', name: 'PM POSHAN Report - Dec 2025', description: 'Mid-day meal scheme compliance', fileSize: '890 KB', lastUpdated: '2025-01-10', status: 'available' }
    ]
  },
  {
    id: 'teacher_docs',
    name: 'Teacher Qualifications',
    description: 'Teacher qualification matrix & training certificates',
    icon: GraduationCap,
    documents: [
      { id: 'tch_1', name: 'Teacher Qualification Matrix', description: 'Complete qualification breakdown', fileSize: '1.2 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'tch_2', name: 'B.Ed Certificate - Staff', description: 'Education degrees', fileSize: '15.6 MB', lastUpdated: '2025-01-10', status: 'available' },
      { id: 'tch_3', name: 'CTET/TET Certificates', description: 'Teaching eligibility certificates', fileSize: '8.4 MB', lastUpdated: '2025-01-12', status: 'available' },
      { id: 'tch_4', name: 'Professional Development Records', description: 'Training and workshop records', fileSize: '4.2 MB', lastUpdated: '2025-01-14', status: 'available' },
      { id: 'tch_5', name: 'Teacher Service Book', description: 'Employment history', fileSize: '2.8 MB', lastUpdated: '2025-01-15', status: 'available' }
    ]
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure Compliance',
    description: 'Infrastructure compliance checklist with photo evidence',
    icon: School,
    documents: [
      { id: 'inf_1', name: 'Infrastructure Compliance Checklist', description: 'Detailed facility report', fileSize: '5.6 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'inf_2', name: 'Classroom Photos', description: 'All classrooms with facilities', fileSize: '45.2 MB', lastUpdated: '2025-01-14', status: 'available' },
      { id: 'inf_3', name: 'Laboratory Photos', description: 'Science, Computer, Math labs', fileSize: '28.4 MB', lastUpdated: '2025-01-14', status: 'available' },
      { id: 'inf_4', name: 'Safety Equipment Photos', description: 'Fire safety, CCTV, security', fileSize: '12.8 MB', lastUpdated: '2025-01-13', status: 'available' },
      { id: 'inf_5', name: 'Toilet & Hygiene Photos', description: 'Swachh Vidyalaya compliance', fileSize: '18.6 MB', lastUpdated: '2025-01-13', status: 'available' }
    ]
  },
  {
    id: 'financial',
    name: 'Financial Records',
    description: 'Financial audit reports and balance sheets',
    icon: Wallet,
    documents: [
      { id: 'fin_1', name: 'Annual Financial Audit Report 2024-25', description: 'Audited financial statements', fileSize: '4.8 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'fin_2', name: 'Balance Sheet - March 2025', description: 'Year-end balance sheet', fileSize: '1.2 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'fin_3', name: 'Income & Expenditure Statement', description: 'Annual income/expenditure', fileSize: '2.1 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'fin_4', name: 'Fee Structure & Collection', description: 'Fee details and collection records', fileSize: '3.4 MB', lastUpdated: '2025-01-14', status: 'available' },
      { id: 'fin_5', name: 'Scholarship Disbursement Records', description: 'SC/ST/OBC/EWS scholarships', fileSize: '2.8 MB', lastUpdated: '2025-01-12', status: 'available' }
    ]
  },
  {
    id: 'rte',
    name: 'RTE Admissions',
    description: 'RTE admission data with reimbursement history',
    icon: Users,
    documents: [
      { id: 'rte_1', name: 'RTE Admission Register 2024-25', description: 'Complete admission records', fileSize: '1.8 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'rte_2', name: 'RTE Reimbursement Claims', description: 'Claimed vs received analysis', fileSize: '2.4 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'rte_3', name: 'EWS Certificate Verification', description: 'Economically weaker section docs', fileSize: '8.6 MB', lastUpdated: '2025-01-10', status: 'available' },
      { id: 'rte_4', name: 'Category Certificate Copies', description: 'SC/ST/OBC certificates', fileSize: '12.4 MB', lastUpdated: '2025-01-10', status: 'available' }
    ]
  },
  {
    id: 'enrollment',
    name: 'Student Enrollment',
    description: 'Student enrollment summaries by category/class/gender',
    icon: FileSpreadsheet,
    documents: [
      { id: 'enr_1', name: 'Student Enrollment Summary 2025-26', description: 'Complete enrollment data', fileSize: '1.2 MB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'enr_2', name: 'Category-wise Enrollment', description: 'SC/ST/OBC/General/EWS breakdown', fileSize: '890 KB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'enr_3', name: 'Gender-wise Enrollment', description: 'Boys vs Girls statistics', fileSize: '720 KB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'enr_4', name: 'Class-wise Strength', description: 'Student count per class', fileSize: '650 KB', lastUpdated: '2025-01-15', status: 'available' },
      { id: 'enr_5', name: 'Student Database Export', description: 'Complete student records', fileSize: '4.8 MB', lastUpdated: '2025-01-15', status: 'available' }
    ]
  }
];

export const InspectionDocumentPack: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    documentCategories.map(c => c.id)
  );
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>(
    documentCategories.flatMap(c => c.documents.map(d => d.id))
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [generatedPack, setGeneratedPack] = useState<{
    id: string;
    name: string;
    generatedAt: string;
    totalSize: string;
    documentCount: number;
  } | null>(null);

  const filteredCategories = documentCategories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.documents.some(doc => 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const toggleCategory = (categoryId: string) => {
    const category = documentCategories.find(c => c.id === categoryId);
    if (!category) return;

    const docIds = category.documents.map(d => d.id);
    
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(prev => prev.filter(id => id !== categoryId));
      setSelectedDocuments(prev => prev.filter(id => !docIds.includes(id)));
    } else {
      setSelectedCategories(prev => [...prev, categoryId]);
      setSelectedDocuments(prev => [...new Set([...prev, ...docIds])]);
    }
  };

  const toggleDocument = (docId: string, categoryId: string) => {
    if (selectedDocuments.includes(docId)) {
      setSelectedDocuments(prev => prev.filter(id => id !== docId));
      // Check if any docs in category are still selected
      const category = documentCategories.find(c => c.id === categoryId);
      if (category) {
        const hasSelected = category.documents.some(d => 
          selectedDocuments.includes(d.id) && d.id !== docId
        );
        if (!hasSelected) {
          setSelectedCategories(prev => prev.filter(id => id !== categoryId));
        }
      }
    } else {
      setSelectedDocuments(prev => [...prev, docId]);
      if (!selectedCategories.includes(categoryId)) {
        setSelectedCategories(prev => [...prev, categoryId]);
      }
    }
  };

  const handleGeneratePack = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    // Simulate generation progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setGenerationProgress(i);
    }

    setGeneratedPack({
      id: `PACK-${Date.now()}`,
      name: `Inspection Pack ${new Date().toLocaleDateString('en-IN')}`,
      generatedAt: new Date().toISOString(),
      totalSize: '156.8 MB',
      documentCount: selectedDocuments.length
    });

    setIsGenerating(false);
    setShowPreview(true);
  };

  const handleDownload = async (format: 'zip' | 'pdf_bundle') => {
    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert(`Inspection pack downloaded as ${format === 'zip' ? 'ZIP' : 'PDF Bundle'}`);
  };

  const totalDocuments = documentCategories.reduce(
    (sum, cat) => sum + cat.documents.length, 
    0
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 lg:p-6 space-y-6 page-container"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Package className="w-7 h-7 text-blue-600" />
            Inspection-Ready Document Pack
          </h1>
          <p className="text-slate-600 mt-1">
            Generate a complete document bundle for CBSE/Government inspections in one click
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setShowPreview(true)}
            disabled={!generatedPack}
            className="gap-2"
          >
            <FolderOpen className="w-4 h-4" />
            View Last Pack
          </Button>
          <Button
            onClick={handleGeneratePack}
            disabled={isGenerating || selectedDocuments.length === 0}
            className="gap-2"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileArchive className="w-4 h-4" />
            )}
            Generate Pack
          </Button>
        </div>
      </div>

      {/* Generation Progress */}
      {isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-blue-900">Generating Document Pack...</span>
            <span className="text-sm text-blue-700">{generationProgress}%</span>
          </div>
          <Progress value={generationProgress} className="h-2" />
          <p className="text-sm text-blue-600 mt-2">
            Compiling {selectedDocuments.length} documents from {selectedCategories.length} categories
          </p>
        </motion.div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{totalDocuments}</p>
                <p className="text-xs text-slate-500">Total Documents</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{selectedDocuments.length}</p>
                <p className="text-xs text-slate-500">Selected</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{selectedCategories.length}</p>
                <p className="text-xs text-slate-500">Categories</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{'< 5 min'}</p>
                <p className="text-xs text-slate-500">Generation Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          placeholder="Search documents..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Document Categories */}
      <div className="space-y-4">
        {filteredCategories.map((category, categoryIndex) => {
          const Icon = category.icon;
          const isSelected = selectedCategories.includes(category.id);
          const selectedCount = category.documents.filter(d => 
            selectedDocuments.includes(d.id)
          ).length;

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <Card className={cn(
                'transition-colors',
                isSelected && 'border-blue-200 bg-blue-50/30'
              )}>
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleCategory(category.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Icon className="w-5 h-5 text-blue-600" />
                        {category.name}
                        {selectedCount > 0 && (
                          <Badge variant="secondary" className="text-xs">
                            {selectedCount}/{category.documents.length}
                          </Badge>
                        )}
                      </CardTitle>
                      <p className="text-sm text-slate-500 mt-1">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-lg border transition-colors',
                          selectedDocuments.includes(doc.id)
                            ? 'bg-white border-blue-200'
                            : 'bg-slate-50 border-slate-100'
                        )}
                      >
                        <Checkbox
                          checked={selectedDocuments.includes(doc.id)}
                          onCheckedChange={() => toggleDocument(doc.id, category.id)}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-slate-400 flex-shrink-0" />
                            <span className="font-medium text-slate-900 truncate">
                              {doc.name}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 ml-6">
                            {doc.description}
                          </p>
                        </div>
                        <div className="text-right text-xs text-slate-500">
                          <p>{doc.fileSize}</p>
                          <p>Updated {new Date(doc.lastUpdated).toLocaleDateString('en-IN')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileArchive className="w-5 h-5 text-blue-600" />
              Document Pack Generated
            </DialogTitle>
            <DialogDescription>
              Your inspection-ready document pack is ready for download
            </DialogDescription>
          </DialogHeader>
          
          {generatedPack && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Pack ID</span>
                  <span className="font-medium">{generatedPack.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Generated</span>
                  <span className="font-medium">
                    {new Date(generatedPack.generatedAt).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Documents</span>
                  <span className="font-medium">{generatedPack.documentCount} files</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Size</span>
                  <span className="font-medium">{generatedPack.totalSize}</span>
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-lg border border-amber-100">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900">Inspector Handover Ready</p>
                    <p className="text-sm text-amber-700 mt-1">
                      This pack includes all mandatory documents for CBSE/Government inspections. 
                      Print the index page for easy reference.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => handleDownload('zip')}
              className="gap-2"
            >
              <FileArchive className="w-4 h-4" />
              Download ZIP
            </Button>
            <Button
              onClick={() => handleDownload('pdf_bundle')}
              className="gap-2"
            >
              <FileText className="w-4 h-4" />
              Download PDF Bundle
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default InspectionDocumentPack;