 import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Book,
  BookCopy,
  Member,
  Librarian,
  Loan,
  Fine,
  CopyStatus,
  MemberStatus,
  LoanStatus,
} from "../models/domain";

const LibraryContext = createContext(null);

const STORAGE_KEY = "libraryData";

function createDemoData() {
  const books = [
    new Book(1, "Clean Code", "Robert C. Martin"),
    new Book(2, "JavaScript: The Good Parts", "Douglas Crockford"),
  ];

  const bookCopies = [
    new BookCopy(1, 1),
    new BookCopy(2, 1),
    new BookCopy(3, 2),
  ];

  books.forEach((book) => {
    book.bookCopies = bookCopies
      .filter((copy) => copy.bookId === book.id)
      .map((copy) => copy.id);
  });

  return {
    books,
    bookCopies,
    members: [
      new Member(1, "Ahmed", "ahmed@example.com"),
      new Member(2, "Mohamed", "mohamed@example.com"),
    ],
    librarians: [
      new Librarian(1, "Sara", "sara@example.com"),
      new Librarian(2, "Omar", "omar@example.com"),
    ],
    loans: [],
    fines: [],
  };
}

function loadInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error("Could not load library data:", error);
  }

  return createDemoData();
}

export function LibraryProvider({ children }) {
  const [data, setData] = useState(loadInitialData);
  const [toast, setToast] = useState(null);

  const showToast = (message) => setToast(message);
  const clearToast = () => setToast(null);

  // Automatically persist every state update
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // Check whether a book has an available copy
  const checkBookAvailability = (bookId) => {
    return data.bookCopies.some(
      (copy) =>
        copy.bookId === bookId &&
        copy.status === CopyStatus.AVAILABLE
    );
  };

  // Request Loan
  const requestLoan = (memberId, bookId) => {
    const member = data.members.find(
      (item) => item.id === memberId
    );

    if (!member) {
      showToast("Member not found");
      return null;
    }

    if (
      member.status === MemberStatus.SUSPENDED ||
      member.status === MemberStatus.PENDING_SUSPENSION
    ) {
      showToast("Member is suspended or pending suspension");
      return null;
    }

    if (!checkBookAvailability(bookId)) {
      showToast("No available copies");
      return null;
    }

    const copy = data.bookCopies.find(
      (item) =>
        item.bookId === bookId &&
        item.status === CopyStatus.AVAILABLE
    );

    const loanId = Date.now();

    const loan = new Loan(
      loanId,
      memberId,
      bookId,
      copy.id,
      LoanStatus.PENDING
    );

    copy.status = CopyStatus.RESERVED;

    setData((prev) => ({
      ...prev,
      bookCopies: prev.bookCopies.map((item) =>
        item.id === copy.id
          ? { ...item, status: CopyStatus.RESERVED }
          : item
      ),
      loans: [...prev.loans, loan],
    }));

    showToast("Loan requested successfully");
    return loan;
  };

  // Assign one librarian to a loan
  const assignLibrarian = (loan, librarianId) => {
    if (loan.librarianId !== null) {
      throw new Error("Loan already has a librarian");
    }

    const librarian = data.librarians.find(
      (item) => item.id === librarianId
    );

    if (!librarian) {
      throw new Error("Librarian not found");
    }

    return librarian;
  };

  // Confirm Loan
  const confirmLoan = (loanId, librarianId) => {
    const loan = data.loans.find(
      (item) => item.id === loanId
    );

    if (!loan || loan.status !== LoanStatus.PENDING) {
      showToast("Pending loan not found");
      return;
    }

    const librarian = assignLibrarian(loan, librarianId);
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    setData((prev) => ({
      ...prev,
      loans: prev.loans.map((item) =>
        item.id === loanId
          ? {
              ...item,
              librarianId: librarian.id,
              status: LoanStatus.ACTIVE,
              dueDate: dueDate.toISOString(),
            }
          : item
      ),
      librarians: prev.librarians.map((item) =>
        item.id === librarian.id
          ? {
              ...item,
              loans: [...item.loans, loanId],
            }
          : item
      ),
      bookCopies: prev.bookCopies.map((copy) =>
        copy.id === loan.bookCopyId
          ? { ...copy, status: CopyStatus.BORROWED }
          : copy
      ),
    }));

    showToast("Loan confirmed successfully");
  };

  // Reject Loan
  const rejectLoan = (loanId, librarianId) => {
    const loan = data.loans.find(
      (item) => item.id === loanId
    );

    if (!loan || loan.status !== LoanStatus.PENDING) {
      showToast("Pending loan not found");
      return;
    }

    const librarian = assignLibrarian(loan, librarianId);

    setData((prev) => ({
      ...prev,
      loans: prev.loans.map((item) =>
        item.id === loanId
          ? {
              ...item,
              librarianId: librarian.id,
              status: LoanStatus.REJECTED,
            }
          : item
      ),
      librarians: prev.librarians.map((item) =>
        item.id === librarian.id
          ? {
              ...item,
              loans: [...item.loans, loanId],
            }
          : item
      ),
      bookCopies: prev.bookCopies.map((copy) =>
        copy.id === loan.bookCopyId
          ? { ...copy, status: CopyStatus.AVAILABLE }
          : copy
      ),
    }));

    showToast("Loan rejected");
  };

  // Return Loan
  const returnLoan = (loanId) => {
    const loan = data.loans.find(
      (item) => item.id === loanId
    );

    if (!loan || loan.status !== LoanStatus.ACTIVE) {
      showToast("Active loan not found");
      return;
    }

    setData((prev) => ({
      ...prev,
      loans: prev.loans.map((item) =>
        item.id === loanId
          ? {
              ...item,
              status: LoanStatus.RETURNED,
              returnDate: new Date().toISOString(),
            }
          : item
      ),
      bookCopies: prev.bookCopies.map((copy) =>
        copy.id === loan.bookCopyId
          ? { ...copy, status: CopyStatus.AVAILABLE }
          : copy
      ),
    }));

    showToast("Book returned successfully");
  };

  // Apply Fine
  const applyFine = (loanId, amount) => {
    const loan = data.loans.find(
      (item) => item.id === loanId
    );

    if (!loan) {
      showToast("Loan not found");
      return null;
    }

    if (loan.fineId !== null) {
      showToast("Fine already applied to this loan");
      return null;
    }

    const fineAmount = Number(amount);

    if (!Number.isFinite(fineAmount) || fineAmount <= 0) {
      showToast("Invalid fine amount");
      return null;
    }

    const fine = new Fine(
      Date.now(),
      fineAmount,
      loanId,
      loan.memberId
    );

    const member = data.members.find(
      (item) => item.id === loan.memberId
    );

    const currentFines = data.fines
      .filter((item) => item.memberId === loan.memberId)
      .reduce((total, item) => total + Number(item.amount), 0);

    const newTotal = currentFines + fineAmount;

    setData((prev) => ({
      ...prev,
      fines: [...prev.fines, fine],
      loans: prev.loans.map((item) =>
        item.id === loanId
          ? { ...item, fineId: fine.id }
          : item
      ),
      members: prev.members.map((item) =>
        item.id === loan.memberId &&
        item.status === MemberStatus.ACTIVE &&
        newTotal >= 15
          ? {
              ...item,
              status: MemberStatus.PENDING_SUSPENSION,
              totalFines: newTotal,
            }
          : item.id === loan.memberId
            ? { ...item, totalFines: newTotal }
            : item
      ),
    }));

    showToast(
      newTotal >= 15 && member?.status === MemberStatus.ACTIVE
        ? "Fine applied. Member pending suspension"
        : "Fine applied successfully"
    );

    return fine;
  };

  // Reset Demo
  const resetDemo = () => {
    const freshData = createDemoData();
    setData(freshData);
    showToast("Demo data has been reset");
  };

  const value = useMemo(
    () => ({
      ...data,
      toast,
      showToast,
      clearToast,
      setData,
      checkBookAvailability,
      requestLoan,
      confirmLoan,
      rejectLoan,
      returnLoan,
      applyFine,
      resetDemo,
    }),
    [data, toast]
  );

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);

  if (!context) {
    throw new Error(
      "useLibrary must be used inside LibraryProvider"
    );
  }

  return context;
}