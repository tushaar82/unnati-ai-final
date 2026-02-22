import { useState, useCallback } from 'react';
import type { LibraryBook, LibraryMember, BookIssue } from '@/types';
import { generateId } from '@/lib/utils';

const mockBooks: LibraryBook[] = [
  {
    id: '1',
    isbn: '978-3-16-148410-0',
    title: 'NCERT Mathematics Class 10',
    author: 'NCERT',
    publisher: 'NCERT',
    publicationYear: 2023,
    category: 'Textbook',
    subject: 'Mathematics',
    language: 'English',
    pages: 350,
    price: 150,
    quantity: 50,
    available: 42,
    shelfLocation: 'A-12-3',
    description: 'Mathematics textbook for Class 10',
    status: 'available',
    addedAt: '2023-06-01',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    isbn: '978-0-13-110362-7',
    title: 'The C Programming Language',
    author: 'Kernighan & Ritchie',
    publisher: 'Prentice Hall',
    publicationYear: 1988,
    category: 'Reference',
    subject: 'Computer Science',
    language: 'English',
    pages: 272,
    price: 450,
    quantity: 20,
    available: 15,
    shelfLocation: 'B-05-2',
    description: 'Classic book on C programming',
    status: 'available',
    addedAt: '2023-07-10',
    updatedAt: '2024-01-15',
  },
  {
    id: '3',
    isbn: '978-0-14-044913-6',
    title: 'The Diary of a Young Girl',
    author: 'Anne Frank',
    publisher: 'Penguin',
    publicationYear: 2007,
    category: 'Biography',
    subject: 'Literature',
    language: 'English',
    pages: 352,
    price: 299,
    quantity: 30,
    available: 25,
    shelfLocation: 'C-08-1',
    status: 'available',
    addedAt: '2023-08-15',
    updatedAt: '2024-01-15',
  },
];

const mockMembers: LibraryMember[] = [
  {
    id: '1',
    userId: 'student1',
    userType: 'student',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '9876543210',
    memberSince: '2023-06-01',
    expiryDate: '2025-05-31',
    maxBooks: 5,
    currentIssues: 2,
    totalIssues: 15,
    finesDue: 0,
    status: 'active',
  },
  {
    id: '2',
    userId: 'teacher1',
    userType: 'teacher',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '9876543211',
    memberSince: '2023-06-01',
    expiryDate: '2025-05-31',
    maxBooks: 10,
    currentIssues: 3,
    totalIssues: 45,
    finesDue: 25,
    status: 'active',
  },
];

const mockIssues: BookIssue[] = [
  {
    id: '1',
    bookId: '1',
    memberId: '1',
    issueDate: '2024-01-01',
    dueDate: '2024-01-15',
    fineAmount: 0,
    finePaid: false,
    status: 'issued',
    issuedBy: 'Librarian',
  },
  {
    id: '2',
    bookId: '2',
    memberId: '1',
    issueDate: '2023-12-20',
    dueDate: '2024-01-03',
    returnDate: '2024-01-05',
    fineAmount: 0,
    finePaid: false,
    status: 'returned',
    issuedBy: 'Librarian',
  },
  {
    id: '3',
    bookId: '3',
    memberId: '2',
    issueDate: '2023-12-10',
    dueDate: '2023-12-24',
    fineAmount: 25,
    finePaid: false,
    status: 'overdue',
    issuedBy: 'Librarian',
  },
];

export function useLibrary() {
  const [books, setBooks] = useState<LibraryBook[]>(mockBooks);
  const [members, setMembers] = useState<LibraryMember[]>(mockMembers);
  const [issues, setIssues] = useState<BookIssue[]>(mockIssues);

  const addBook = useCallback((book: Omit<LibraryBook, 'id' | 'addedAt' | 'updatedAt'>) => {
    const newBook: LibraryBook = {
      ...book,
      id: generateId(),
      addedAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setBooks((prev) => [...prev, newBook]);
    return newBook;
  }, []);

  const updateBook = useCallback((id: string, updates: Partial<LibraryBook>) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? { ...book, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
          : book
      )
    );
  }, []);

  const deleteBook = useCallback((id: string) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  }, []);

  const issueBook = useCallback((bookId: string, memberId: string, dueDate: string) => {
    const newIssue: BookIssue = {
      id: generateId(),
      bookId,
      memberId,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate,
      fineAmount: 0,
      finePaid: false,
      status: 'issued',
      issuedBy: 'Librarian',
    };
    setIssues((prev) => [...prev, newIssue]);
    
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId ? { ...book, available: book.available - 1 } : book
      )
    );
    
    setMembers((prev) =>
      prev.map((member) =>
        member.id === memberId
          ? { ...member, currentIssues: member.currentIssues + 1 }
          : member
      )
    );
    
    return newIssue;
  }, []);

  const returnBook = useCallback((issueId: string, fineAmount: number = 0) => {
    const issue = issues.find((i) => i.id === issueId);
    if (!issue) return;

    setIssues((prev) =>
      prev.map((i) =>
        i.id === issueId
          ? {
              ...i,
              returnDate: new Date().toISOString().split('T')[0],
              status: 'returned',
              fineAmount,
            }
          : i
      )
    );

    setBooks((prev) =>
      prev.map((book) =>
        book.id === issue.bookId ? { ...book, available: book.available + 1 } : book
      )
    );

    setMembers((prev) =>
      prev.map((member) =>
        member.id === issue.memberId
          ? {
              ...member,
              currentIssues: member.currentIssues - 1,
              finesDue: member.finesDue + fineAmount,
            }
          : member
      )
    );
  }, [issues]);

  const getOverdueBooks = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return issues.filter(
      (issue) => issue.status === 'issued' && issue.dueDate < today
    );
  }, [issues]);

  const getLibraryStats = useCallback(() => {
    const totalBooks = books.reduce((sum, book) => sum + book.quantity, 0);
    const availableBooks = books.reduce((sum, book) => sum + book.available, 0);
    const totalMembers = members.length;
    const activeIssues = issues.filter((i) => i.status === 'issued').length;
    const overdueBooks = getOverdueBooks().length;
    const totalFines = members.reduce((sum, member) => sum + member.finesDue, 0);

    return {
      totalBooks,
      availableBooks,
      issuedBooks: totalBooks - availableBooks,
      totalMembers,
      activeIssues,
      overdueBooks,
      totalFines,
    };
  }, [books, members, issues, getOverdueBooks]);

  return {
    books,
    members,
    issues,
    addBook,
    updateBook,
    deleteBook,
    issueBook,
    returnBook,
    getOverdueBooks,
    getLibraryStats,
  };
}
