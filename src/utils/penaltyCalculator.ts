/**
 * Penalty Calculator Utility
 * Calculates financial penalties for missed government report deadlines
 */

export interface PenaltyConfig {
  reportType: string;
  authority: string;
  basePenalty: number;
  dailyPenalty: number;
  maxPenalty: number;
  gracePeriodDays: number;
}

export interface PenaltyCalculation {
  reportType: string;
  dueDate: Date;
  submittedDate?: Date;
  daysOverdue: number;
  basePenalty: number;
  dailyPenalty: number;
  totalPenalty: number;
  maxPenaltyReached: boolean;
  status: 'no_penalty' | 'grace_period' | 'penalty_applied' | 'max_penalty';
}

// Penalty configurations for different report types
const penaltyConfigs: Record<string, PenaltyConfig> = {
  udise: {
    reportType: 'UDISE+ Annual Report',
    authority: 'UDISE+ Portal',
    basePenalty: 50000,
    dailyPenalty: 2000,
    maxPenalty: 200000,
    gracePeriodDays: 15
  },
  apaar: {
    reportType: 'APAAR ID Generation Report',
    authority: 'APAAR Portal',
    basePenalty: 25000,
    dailyPenalty: 1000,
    maxPenalty: 100000,
    gracePeriodDays: 10
  },
  ncrf: {
    reportType: 'NCrF Credit Accumulation Report',
    authority: 'ABC Portal',
    basePenalty: 30000,
    dailyPenalty: 1500,
    maxPenalty: 150000,
    gracePeriodDays: 15
  },
  rte: {
    reportType: 'RTE Compliance Report',
    authority: 'RTE Portal',
    basePenalty: 40000,
    dailyPenalty: 2000,
    maxPenalty: 200000,
    gracePeriodDays: 7
  },
  teacher: {
    reportType: 'Teacher Qualification Report',
    authority: 'CBSE/State Board',
    basePenalty: 20000,
    dailyPenalty: 500,
    maxPenalty: 50000,
    gracePeriodDays: 30
  },
  infrastructure: {
    reportType: 'Infrastructure & Facilities Report',
    authority: 'UDISE+ / CBSE',
    basePenalty: 25000,
    dailyPenalty: 1000,
    maxPenalty: 100000,
    gracePeriodDays: 15
  },
  examination: {
    reportType: 'Board Examination Results Report',
    authority: 'CBSE/State Board',
    basePenalty: 35000,
    dailyPenalty: 1500,
    maxPenalty: 150000,
    gracePeriodDays: 10
  },
  financial: {
    reportType: 'Financial Audit Report',
    authority: 'State Education Department',
    basePenalty: 50000,
    dailyPenalty: 2500,
    maxPenalty: 250000,
    gracePeriodDays: 15
  },
  middaymeal: {
    reportType: 'PM POSHAN Report',
    authority: 'PM POSHAN Portal',
    basePenalty: 15000,
    dailyPenalty: 500,
    maxPenalty: 50000,
    gracePeriodDays: 7
  },
  pmshri: {
    reportType: 'PM SHRI Schools Progress Report',
    authority: 'PM SHRI Portal',
    basePenalty: 30000,
    dailyPenalty: 1500,
    maxPenalty: 150000,
    gracePeriodDays: 10
  },
  samagrashiksha: {
    reportType: 'Samagra Shiksha Implementation Report',
    authority: 'Samagra Shiksha Portal',
    basePenalty: 40000,
    dailyPenalty: 2000,
    maxPenalty: 200000,
    gracePeriodDays: 15
  },
  atal: {
    reportType: 'Atal Tinkering Lab Report',
    authority: 'AIM / NITI Aayog',
    basePenalty: 20000,
    dailyPenalty: 1000,
    maxPenalty: 100000,
    gracePeriodDays: 10
  },
  nipun: {
    reportType: 'NIPUN Bharat Progress Report',
    authority: 'NCERT / NEP 2020',
    basePenalty: 15000,
    dailyPenalty: 500,
    maxPenalty: 50000,
    gracePeriodDays: 7
  },
  kgbv: {
    reportType: 'KGBV Report',
    authority: 'MoE / State Education',
    basePenalty: 25000,
    dailyPenalty: 1000,
    maxPenalty: 100000,
    gracePeriodDays: 15
  },
  inclusive: {
    reportType: 'Inclusive Education (CWSN) Report',
    authority: 'DEPwD / State',
    basePenalty: 20000,
    dailyPenalty: 800,
    maxPenalty: 80000,
    gracePeriodDays: 15
  },
  vocational: {
    reportType: 'Vocational Education Report',
    authority: 'NSDC / CBSE',
    basePenalty: 25000,
    dailyPenalty: 1000,
    maxPenalty: 100000,
    gracePeriodDays: 15
  },
  digitalindia: {
    reportType: 'Digital India / ICT Report',
    authority: 'MeitY / DIKSHA',
    basePenalty: 15000,
    dailyPenalty: 500,
    maxPenalty: 50000,
    gracePeriodDays: 15
  },
  swachh: {
    reportType: 'Swachh Vidyalaya Report',
    authority: 'MoE / Swachh Bharat',
    basePenalty: 10000,
    dailyPenalty: 300,
    maxPenalty: 30000,
    gracePeriodDays: 15
  },
  gst: {
    reportType: 'GST Return',
    authority: 'GST Portal',
    basePenalty: 10000,
    dailyPenalty: 100,
    maxPenalty: 10000,
    gracePeriodDays: 0
  }
};

/**
 * Calculate penalty for a missed deadline
 */
export function calculatePenalty(
  reportType: string,
  dueDate: Date | string,
  submittedDate?: Date | string
): PenaltyCalculation {
  const config = penaltyConfigs[reportType] || penaltyConfigs.udise;
  const due = new Date(dueDate);
  const submitted = submittedDate ? new Date(submittedDate) : new Date();
  
  // Calculate days overdue
  const diffTime = submitted.getTime() - due.getTime();
  const daysOverdue = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  
  // Check grace period
  if (daysOverdue <= config.gracePeriodDays) {
    return {
      reportType: config.reportType,
      dueDate: due,
      submittedDate: submittedDate ? new Date(submittedDate) : undefined,
      daysOverdue,
      basePenalty: 0,
      dailyPenalty: 0,
      totalPenalty: 0,
      maxPenaltyReached: false,
      status: daysOverdue === 0 ? 'no_penalty' : 'grace_period'
    };
  }
  
  // Calculate penalty after grace period
  const daysAfterGrace = daysOverdue - config.gracePeriodDays;
  const calculatedPenalty = config.basePenalty + (daysAfterGrace * config.dailyPenalty);
  const totalPenalty = Math.min(calculatedPenalty, config.maxPenalty);
  const maxPenaltyReached = calculatedPenalty >= config.maxPenalty;
  
  return {
    reportType: config.reportType,
    dueDate: due,
    submittedDate: submittedDate ? new Date(submittedDate) : undefined,
    daysOverdue,
    basePenalty: config.basePenalty,
    dailyPenalty: config.dailyPenalty,
    totalPenalty,
    maxPenaltyReached,
    status: maxPenaltyReached ? 'max_penalty' : 'penalty_applied'
  };
}

/**
 * Get penalty configuration for a report type
 */
export function getPenaltyConfig(reportType: string): PenaltyConfig {
  return penaltyConfigs[reportType] || penaltyConfigs.udise;
}

/**
 * Format penalty amount for display
 */
export function formatPenalty(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Get urgency color based on days until deadline
 */
export function getUrgencyColor(daysUntil: number): string {
  if (daysUntil < 0) return 'red';     // Overdue
  if (daysUntil <= 7) return 'red';    // Less than 7 days
  if (daysUntil <= 30) return 'amber'; // Less than 30 days
  return 'green';                       // More than 30 days
}

/**
 * Get urgency label based on days until deadline
 */
export function getUrgencyLabel(daysUntil: number): string {
  if (daysUntil < 0) return 'Overdue';
  if (daysUntil === 0) return 'Due Today';
  if (daysUntil === 1) return 'Due Tomorrow';
  if (daysUntil <= 7) return `${daysUntil} days left`;
  if (daysUntil <= 30) return `${daysUntil} days left`;
  return `${Math.floor(daysUntil / 30)} months left`;
}

/**
 * Calculate total potential penalties for multiple reports
 */
export function calculateTotalPenalties(
  reports: { type: string; dueDate: Date | string; submittedDate?: Date | string }[]
): {
  totalPenalty: number;
  reportsWithPenalty: number;
  maxPotentialPenalty: number;
  details: PenaltyCalculation[];
} {
  const details = reports.map(report => 
    calculatePenalty(report.type, report.dueDate, report.submittedDate)
  );
  
  const totalPenalty = details.reduce((sum, calc) => sum + calc.totalPenalty, 0);
  const reportsWithPenalty = details.filter(calc => calc.totalPenalty > 0).length;
  
  // Calculate max potential penalty if none submitted
  const maxPotentialPenalty = reports.reduce((sum, report) => {
    const config = getPenaltyConfig(report.type);
    return sum + config.maxPenalty;
  }, 0);
  
  return {
    totalPenalty,
    reportsWithPenalty,
    maxPotentialPenalty,
    details
  };
}

export default {
  calculatePenalty,
  getPenaltyConfig,
  formatPenalty,
  getUrgencyColor,
  getUrgencyLabel,
  calculateTotalPenalties
};