import React from 'react';
import './App.css';

export default function S3GraphPage() {
  return (
    <div className="modal-overlay" style={{zIndex: 1000}}>
      <div className="modal-content" style={{maxWidth: 500}}>
        <h2>File Flow: S3 → Athena → Mulesoft API</h2>
        <svg width="400" height="160" viewBox="0 0 400 160">
          {/* S3 */}
          <rect x="20" y="60" width="80" height="40" rx="10" fill="#f7b32b" />
          <text x="60" y="85" textAnchor="middle" fontSize="16" fill="#222">S3</text>
          {/* Arrow to Athena */}
          <polygon points="100,80 130,80 120,70" fill="#fff" />
          {/* Athena */}
          <rect x="130" y="60" width="100" height="40" rx="10" fill="#1f8ecd" />
          <text x="180" y="85" textAnchor="middle" fontSize="16" fill="#fff">Athena</text>
          {/* Arrow to Mulesoft */}
          <polygon points="230,80 260,80 250,70" fill="#fff" />
          {/* Mulesoft API */}
          <rect x="260" y="60" width="120" height="40" rx="10" fill="#3ab795" />
          <text x="320" y="85" textAnchor="middle" fontSize="16" fill="#fff">Mulesoft API</text>
          {/* File icon */}
          <rect x="35" y="40" width="20" height="20" rx="3" fill="#fff" stroke="#888" />
          <text x="45" y="55" fontSize="12" fill="#888">File</text>
        </svg>
        <p style={{marginTop: '1rem', color: '#222'}}>A file is dropped in S3, queried by Athena, and consumed by the Mulesoft API.</p>
        <a href="/" className="modal-close" style={{display: 'inline-block'}}>Close</a>
      </div>
    </div>
  );
}
