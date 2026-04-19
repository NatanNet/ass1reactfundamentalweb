import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function FloatingActionButton() {
  const location = useLocation();
  
  // Jangan tampilkan FAB di halaman add note
  if (location.pathname === '/notes/new') {
    return null;
  }

  return (
    <Link to="/notes/new" className="fab">
      +
    </Link>
  );
}

export default FloatingActionButton;
