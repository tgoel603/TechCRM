import React from 'react';
/* 🔥 FIXED: Corrected path targeting its own stylesheet instead of ContactUs */
import './Resources.css'; 

export default function Resources() {
  return (
    <div style={{ padding: '6rem 2rem', textAlign: 'center', background: '#f8fafc' }}>
      <span style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>Knowledge Base</span>
      <h1 style={{ fontSize: '36px', fontWeight: 900, color: '#0f172a', marginTop: '10px' }}>Insights & Legal Logs</h1>
    </div>
  );
}