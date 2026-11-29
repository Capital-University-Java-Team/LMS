import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import BookCatalogPage from "./pages/BookCatalogPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import MemberDashboardPage from "./pages/MemberDashboardPage";
import BorrowingHistoryPage from "./pages/BorrowingHistoryPage";
import ReturnBookPage from "./pages/ReturnBookPage";
import LibrarianDashboardPage from "./pages/LibrarianDashboardPage";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<BookCatalogPage />} />
          <Route path="/books/:bookId" element={<BookDetailsPage />} />
          <Route path="/member" element={<MemberDashboardPage />} />
          <Route path="/history" element={<BorrowingHistoryPage />} />
          <Route path="/return" element={<ReturnBookPage />} />
          <Route path="/librarian" element={<LibrarianDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Toast />
    </>
  );
}
