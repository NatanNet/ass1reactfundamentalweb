import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from '../utils/local-data.js';
import { formatDate } from '../utils/index.js';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = getNote(id);

  if (!note) {
    return (
      <div className="page-container">
        <div className="not-found">
          <h2>Catatan Tidak Ditemukan</h2>
          <p>Catatan dengan ID {id} tidak ditemukan.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Kembali ke Daftar Catatan
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Apakah kamu yakin ingin menghapus catatan ini?')) {
      deleteNote(id);
      navigate('/');
    }
  };

  const handleArchive = () => {
    if (note.archived) {
      unarchiveNote(id);
      alert('Catatan berhasil dipindahkan ke catatan aktif');
    } else {
      archiveNote(id);
      alert('Catatan berhasil diarsipkan');
    }
    navigate('/');
  };

  return (
    <div className="page-container">
      <div className="note-detail-header">
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Kembali
        </button>
      </div>

      <article className="note-detail">
        <div className="note-detail-title-section">
          <h1 className="note-detail-title">{note.title}</h1>
          <p className="note-detail-date">{formatDate(note.createdAt)}</p>
        </div>

        <div className="note-detail-body">
          <p>{note.body}</p>
        </div>

        <div className="note-detail-actions">
          <button
            className="btn btn-archive"
            onClick={handleArchive}
            title={note.archived ? 'Batalkan Arsip' : 'Arsipkan'}
          >
            {note.archived ? 'Batalkan Arsip' : 'Arsipkan'}
          </button>
          <button
            className="btn btn-delete"
            onClick={handleDelete}
            title="Hapus Catatan"
          >
            Hapus
          </button>
        </div>
      </article>
    </div>
  );
}

export default NoteDetailPage;
