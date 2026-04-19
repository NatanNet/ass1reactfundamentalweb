import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="page-container">
      <div className="not-found-page">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Halaman Tidak Ditemukan</h2>
        <p className="not-found-text">
          Maaf, halaman yang Anda cari tidak tersedia.
        </p>
        <Link to="/" className="btn btn-primary">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
