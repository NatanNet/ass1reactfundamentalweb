import React from 'react';
import NoteForm from '../components/NoteForm.jsx';

function AddNotePage() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Buat Catatan Baru</h2>
      </div>
      <NoteForm />
    </div>
  );
}

export default AddNotePage;
