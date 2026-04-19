import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getArchivedNotes, unarchiveNote, deleteNote } from '../utils/local-data.js';
import NoteItem from '../components/NoteItem.jsx';

function ArchivedNotesPage() {
  const navigate = useNavigate();
  const archivedNotes = getArchivedNotes();

  const handleUnarchive = (id) => {
    unarchiveNote(id);
    window.location.reload();
  };

  const handleDelete = (id) => {
    if (window.confirm('Apakah kamu yakin ingin menghapus catatan ini?')) {
      deleteNote(id);
      window.location.reload();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Catatan Terarsip</h2>
      </div>

      {archivedNotes.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-text">Arsip kosong</p>
        </div>
      ) : (
        <>
          <div className="notes-grid">
            {archivedNotes.map((note) => (
              <div key={note.id} className="note-item-with-actions">
                <NoteItem
                  id={note.id}
                  title={note.title}
                  body={note.body}
                  createdAt={note.createdAt}/>
                <div className="note-item-actions">
                  <button
                    className="btn btn-archive"
                    onClick={() => handleUnarchive(note.id)}
                    title="Batalkan Arsip"
                  >
                    Unarsip
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(note.id)}
                    title="Hapus Catatan"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ArchivedNotesPage;
