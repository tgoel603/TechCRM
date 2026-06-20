import React from 'react';
import './Services.css'; 

export default function Services() {
  return (
    <div style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '80vh', background: '#f8fafc' }}>
      <div style={{ maxWidth: '42rem', margin: '0 auto' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.06em', backgroundColor: 'rgba(37,99,235,0.05)', padding: '6px 14px', borderRadius: '9999px' }}>
          Platform Modules
        </span>
        <h1 style={{ fontSize: '42px', fontWeight: 950, color: '#0f172a', marginTop: '1.5rem', letterSpacing: '-0.02em' }}>
          Litigation Intelligence Suite
        </h1>
        <p style={{ color: '#64748b', marginTop: '1rem', fontWeight: 500, fontSize: '15px' }}>
          Asynchronous intake routing, automated matter lifecycles, and cryptographic document compilation.
        </p>
      </div>
    </div>
  );
}