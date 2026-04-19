import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes } from '../utils/local-data.js';
import NoteItem from '../components/NoteItem.jsx';
import SearchBar from '../components/SearchBar.jsx';

function NotesListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchKeyword = searchParams.get('search') || '';

  const activeNotes = getActiveNotes();

  const filteredNotes = useMemo(() => {
    if (!searchKeyword.trim()) {
      return activeNotes;
    }
    return activeNotes.filter((note) =>
      note.title.toLowerCase().includes(searchKeyword.toLowerCase())
    );
  }, [searchKeyword, activeNotes]);

  const handleSearchChange = (keyword) => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Catatan Aktif</h2>
      </div>

      <SearchBar value={searchKeyword} onChange={handleSearchChange} />

      {filteredNotes.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-text">
            {searchKeyword ? 'Tidak ada catatan yang cocok' : 'Tidak ada catatan'}
          </p>
        </div>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              id={note.id}
              title={note.title}
              body={note.body}
              createdAt={note.createdAt}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesListPage;
