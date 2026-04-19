import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data.js';

function NoteForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleBodyChange = (e) => {
    setBody(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim() && !body.trim()) {
      alert('Judul atau isi catatan tidak boleh kosong!');
      return;
    }

    addNote({
      title: title || '(untitled)',
      body: body || '',
    });

    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <div className="form-group">
        <input
          type="text"
          placeholder="Judul catatan..."
          value={title}
          onChange={handleTitleChange}
          className="form-input form-input-title"
          maxLength="50"
        />
        <span className="char-count">{title.length}/50</span>
      </div>

      <div className="form-group">
        <textarea
          placeholder="Tulis catatan mu di sini..."
          value={body}
          onChange={handleBodyChange}
          className="form-textarea"
          rows="15"
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          Simpan Catatan
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          Batal
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
