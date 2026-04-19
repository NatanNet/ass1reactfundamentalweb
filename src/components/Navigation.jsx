import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          Aplikasi Catatan
        </Link>
        <Link to="/archived" className="nav-archive">
          Arsip
        </Link>
      </div>
    </nav>
  );
}

export default Navigation;
