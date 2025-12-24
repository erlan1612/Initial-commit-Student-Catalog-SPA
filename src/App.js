import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';

function App() {
  return (
    <BrowserRouter>
      <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container">
            <Link className="navbar-brand" to="/">Student Catalog SPA</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Главная</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/student/:id" element={<StudentDetail />} />
        </Routes>
      </main>

      <footer className="bg-light text-center text-muted py-3 mt-4">
        <div className="container">
          Student Catalog SPA — demo проект для отображения списка студентов. &nbsp;© {new Date().getFullYear()}
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
