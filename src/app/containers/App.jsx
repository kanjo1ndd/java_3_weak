import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import BooksPage from "../../pages/books/index"; 
import BookDetailPage from "../../pages/books/[id]";
import BookCreatePage from "../../pages/books/new";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/books" />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/new" element={<BookCreatePage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;