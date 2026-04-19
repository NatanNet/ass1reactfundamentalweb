import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation.jsx';
import FloatingActionButton from './components/FloatingActionButton.jsx';
import NotesListPage from './pages/NotesListPage.jsx';
import AddNotePage from './pages/AddNotePage.jsx';
import NoteDetailPage from './pages/NoteDetailPage.jsx';
import ArchivedNotesPage from './pages/ArchivedNotesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <div className="app-container">
      <Navigation />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<NotesListPage />} />
          <Route path="/notes/new" element={<AddNotePage />} />
          <Route path="/notes/:id" element={<NoteDetailPage />} />
          <Route path="/archived" element={<ArchivedNotesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <FloatingActionButton />
    </div>
  );
}

export default App;
