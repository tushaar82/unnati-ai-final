import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format date to Indian format
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...options,
  });
}

// Format date with time
export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Format number with Indian separators
export function formatNumber(num: number): string {
  return num.toLocaleString('en-IN');
}

// Format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Get initials from name
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('');
}

// Format currency in Indian Rupees
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

// Validate APAAR ID format (12 digits)
export function isValidApaarId(id: string): boolean {
  return /^\d{12}$/.test(id);
}

// Validate UDISE PEN format
export function isValidUdisePen(pen: string): boolean {
  return /^\d{16}$/.test(pen);
}

// Get status color
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    inactive: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
    pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    entered: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    validated: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    submitted: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
    verified: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    ready: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    generating: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
    approved: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    draft: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  };
  return colors[status.toLowerCase()] || 'bg-slate-500/10 text-slate-500 border-slate-500/20';
}

// Get role color
export function getRoleColor(role: string): string {
  const colors: Record<string, string> = {
    principal: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
    admin: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    teacher: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    staff: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  };
  return colors[role.toLowerCase()] || 'bg-slate-500/10 text-slate-500 border-slate-500/20';
}

// Generate unique ID
export function generateId(prefix: string = ''): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).substr(2, 5)}`;
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Download file
export function downloadFile(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Copy to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

// Calculate age from date of birth
export function calculateAge(dateOfBirth: string): number {
  const dob = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

// Get academic year
export function getCurrentAcademicYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  if (month >= 3) {
    return `${year}-${year + 1}`;
  }
  return `${year - 1}-${year}`;
}
