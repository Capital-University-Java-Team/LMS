 export const CopyStatus = {
  AVAILABLE: "AVAILABLE",
  RESERVED: "RESERVED",
  BORROWED: "BORROWED",
};

export const MemberStatus = {
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  PENDING_SUSPENSION: "PENDING_SUSPENSION",
};

export const LoanStatus = {
  PENDING: "PENDING",
  ACTIVE: "ACTIVE",
  REJECTED: "REJECTED",
  RETURNED: "RETURNED",
};

// Base User
export class User {
  constructor(id, name, email = "", role = "") {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
  }
}

// Member
export class Member extends User {
  constructor(id, name, email = "", status = MemberStatus.ACTIVE) {
    super(id, name, email, "MEMBER");
    this.status = status;
    this.loans = [];
    this.totalFines = 0;
  }
}

// Librarian
export class Librarian extends User {
  constructor(id, name, email = "") {
    super(id, name, email, "LIBRARIAN");
    this.loans = [];
  }

  addLoan(loan) {
    if (loan.librarianId && loan.librarianId !== this.id) {
      throw new Error("Loan already assigned to another librarian");
    }

    loan.librarianId = this.id;

    if (!this.loans.includes(loan.id)) {
      this.loans.push(loan.id);
    }
  }

  removeLoan(loan) {
    this.loans = this.loans.filter((id) => id !== loan.id);

    if (loan.librarianId === this.id) {
      loan.librarianId = null;
    }
  }
}

// Book
export class Book {
  constructor(id, title, author = "", isbn = "") {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.bookCopies = [];
  }

  addBookCopy(copy) {
    if (!this.bookCopies.includes(copy.id)) {
      this.bookCopies.push(copy.id);
    }

    copy.bookId = this.id;
  }

  removeBookCopy(copy) {
    this.bookCopies = this.bookCopies.filter(
      (id) => id !== copy.id
    );

    copy.bookId = null;
  }
}

// BookCopy
export class BookCopy {
  constructor(id, bookId = null, status = CopyStatus.AVAILABLE) {
    this.id = id;
    this.bookId = bookId;
    this.status = status;
  }
}

// Loan
export class Loan {
  constructor(
    id,
    memberId,
    bookId,
    bookCopyId,
    status = LoanStatus.PENDING
  ) {
    this.id = id;
    this.memberId = memberId;
    this.bookId = bookId;
    this.bookCopyId = bookCopyId;
    this.status = status;

    // No librarian while the loan is pending
    this.librarianId = null;

    this.requestDate = new Date().toISOString();
    this.dueDate = null;
    this.returnDate = null;
    this.fineId = null;
  }

  assignLibrarian(librarian) {
    if (this.librarianId && this.librarianId !== librarian.id) {
      throw new Error("Loan already has a librarian");
    }

    librarian.addLoan(this);
  }
}

// Fine
export class Fine {
  constructor(id, amount, loanId, memberId) {
    this.id = id;
    this.amount = Number(amount);
    this.loanId = loanId;
    this.memberId = memberId;
    this.createdAt = new Date().toISOString();
    this.paid = false;
  }
}