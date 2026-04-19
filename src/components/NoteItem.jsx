import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/index.js';

function NoteItem({ id, title, body, createdAt }) {
  return (
    <article className="note-item">
      <Link to={`/notes/${id}`} className="note-link">
        <h3 className="note-item-title">{title}</h3>
        <p className="note-item-date">{formatDate(createdAt)}</p>
        <p className="note-item-body">{body.substring(0, 100)}...</p>
      </Link>
    </article>
  );
}

export default NoteItem;
