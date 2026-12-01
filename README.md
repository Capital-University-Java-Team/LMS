# Library Management System (LMS)

A React-based Library Management System built with Vite, React Router, and `localStorage` persistence for organizing books, managing members, and tracking borrowing, returns, and overdue fines.

---

## 📁 Project Structure

```text
library-system-react/
├── index.html                        # Entry HTML with #root and /src/main.jsx
├── package.json                      # Dependencies (react, react-dom, react-router-dom) & Vite scripts
├── vite.config.js                    # Vite config with React plugin and dependency deduplication
├── .gitignore                        # Ignored folders (node_modules, dist, .vite, etc.)
└── src/
    ├── main.jsx                      # App entry point (BrowserRouter + LibraryProvider + global.css)
    ├── App.jsx                       # Route definitions and layout wrapper
    ├── styles/
    │   └── global.css                # Shared CSS variables, layout, cards, tables, and badges
    ├── components/
    │   ├── Navbar.jsx                # Top navigation bar, role switcher, and demo reset
    │   ├── StatusBadge.jsx           # Color-coded status pills for enums/states
    │   └── Toast.jsx                 # Action feedback notification banner
    ├── models/
    │   ├── enums.js                  # CopyStatus, MemberStatus, LoanStatus
    │   └── domain.js                 # User, Member, Librarian, Book, BookCopy, Loan, Fine
    ├── context/
    │   └── LibraryContext.jsx        # Shared state, localStorage sync, and use-case actions
    └── pages/
        ├── HomePage.jsx              # / — Overview stats, quick links, and featured books
        ├── BookCatalogPage.jsx       # /catalog — Search, filter, availability check, and loan request
        ├── BookDetailsPage.jsx       # /books/:bookId — Book metadata, copy list, and loan request
        ├── MemberDashboardPage.jsx   # /member — Member profile, status, and active/pending loans
        ├── BorrowingHistoryPage.jsx  # /history — Complete loan log, handling librarian, and fines
        ├── ReturnBookPage.jsx        # /return — Return active loans and calculate overdue fines
        └── LibrarianDashboardPage.jsx# /librarian — Manage loans, members, and catalog books
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18 or higher) and **npm** installed (`node -v` and `npm -v`)

### 1. Clone & Install Dependencies (First Time Only)
```bash
git clone <REPO_URL>
cd library-system-react
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open the local URL shown in your terminal (usually `http://localhost:5173`) to view and test the app.

---

## Team Development Workflow

Please follow this workflow for every Jira issue you are assigned. **Do not push directly to `main`.**

### 1. Create a New Branch for Your Task
Always make sure your local `main` branch is up to date before creating a feature branch:
```bash
git checkout main
git pull origin main
git checkout -b feature/<task-name>
```
*Examples:*
- `git checkout -b feature/domain-context`
- `git checkout -b feature/book-catalog`
- `git checkout -b feature/librarian-dashboard`

### 2. Implement Your Task
- Work only in the files assigned in your Jira issue (inside `src/models/`, `src/context/`, `src/components/`, or `src/pages/`).
- Use the shared classes in `src/styles/global.css` (`.card`, `.btn`, `.table-wrap`, `.grid`, `.page-header`) and `StatusBadge` so all pages look consistent.
- Follow all acceptance criteria, enum states, and class/use-case rules specified in your Jira issue.

### 3. Verify Locally Before Pushing
Test your changes in the browser (`npm run dev`) and verify there are no broken imports or build errors:
```bash
npm run build
```

> **Note:** Make sure `npm run build` completes with zero errors and all user flows for your page work cleanly before opening a Pull Request.

### 4. Commit & Push Your Branch
```bash
git status
git add <files-you-modified>
git commit -m "feat(<scope>): <short description>"
git push -u origin feature/<task-name>
```
*Example:*
```bash
git add src/pages/BookCatalogPage.jsx
git commit -m "feat(catalog): implement book search, filtering, and loan requests"
git push -u origin feature/book-catalog
```

### 5. Open a Pull Request (PR)
1. Go to the repository on GitHub and click **Compare & pull request**.
2. Set **base:** `main` ← **compare:** `feature/<task-name>`.
3. Reference your Jira/GitHub issue in the PR description (e.g., `Closes #3`) and list what you tested.
4. Request review and wait for approval before merging.

### 6. Sync After Your PR is Merged
Once your branch is merged into `main`, switch back to `main` and clean up your old local branch:
```bash
git checkout main
git pull origin main
git branch -d feature/<task-name>
```

*(If another teammate's PR is merged while you are still working on your branch, update your branch with `git merge main`.)*
