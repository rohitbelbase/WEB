'use client';

import { useState } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function VerificationPage() {
  const [userId, setUserId] = useState('');
  const [method, setMethod] = useState('ID_DOCUMENT');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [documentUrl, setDocumentUrl] = useState('');
  const [note, setNote] = useState('');

  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [current, setCurrent] = useState<any | null>(null);

  async function submitRequest(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/verification/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: Number(userId),
          method,
          phoneNumber: phoneNumber || null,
          documentUrl: documentUrl || null,
          note: note || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to submit');
      }

      setStatus('success');
      setMessage('Verification request submitted.');
      setCurrent(data.request);
    } catch (err: any) {
      setStatus('error');
      setMessage(err?.message || 'Failed to submit verification.');
    }
  }

  async function loadStatus() {
    if (!userId) {
      setStatus('error');
      setMessage('Enter your user ID first.');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch(`/api/verification/status?userId=${encodeURIComponent(userId)}`);
      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to load status');
      }

      setCurrent(data.lastRequest);
      setStatus('success');
      setMessage(`Current account status: ${data.status}`);
    } catch (err: any) {
      setStatus('error');
      setMessage(err?.message || 'Failed to load status.');
    }
  }

  return (
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
        Account Verification
      </h1>

      <section
        style={{
          border: '1px solid #ddd',
          borderRadius: 12,
          padding: '1.5rem',
          marginBottom: '2rem',
        }}
      >
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Submit verification request</h2>

        <label style={{ display: 'block', marginBottom: '0.75rem' }}>
          <span style={{ display: 'block', marginBottom: 4 }}>Your user ID</span>
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </label>

        <form onSubmit={submitRequest}>
          <label style={{ display: 'block', marginBottom: '0.75rem' }}>
            <span style={{ display: 'block', marginBottom: 4 }}>Verification method</span>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              style={{ width: '100%', padding: 8 }}
            >
              <option value="ID_DOCUMENT">Upload ID document</option>
              <option value="SMS">Confirm via SMS</option>
              <option value="OTHER">Other (explain in notes)</option>
            </select>
          </label>

          <label style={{ display: 'block', marginBottom: '0.75rem' }}>
            <span style={{ display: 'block', marginBottom: 4 }}>Mobile number</span>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              style={{ width: '100%', padding: 8 }}
              placeholder="+44..."
            />
          </label>

          <label style={{ display: 'block', marginBottom: '0.75rem' }}>
            <span style={{ display: 'block', marginBottom: 4 }}>
              Document link (Drive / OneDrive / etc.)
            </span>
            <input
              type="url"
              value={documentUrl}
              onChange={(e) => setDocumentUrl(e.target.value)}
              style={{ width: '100%', padding: 8 }}
              placeholder="https://..."
            />
          </label>

          <label style={{ display: 'block', marginBottom: '0.75rem' }}>
            <span style={{ display: 'block', marginBottom: 4 }}>Notes for the team</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              style={{ width: '100%', padding: 8, resize: 'vertical' }}
            />
          </label>

          <button
            type="submit"
            disabled={status === 'loading'}
            style={{
              marginTop: '0.5rem',
              padding: '0.6rem 1.2rem',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#111827',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            {status === 'loading' ? 'Submitting...' : 'Submit verification'}
          </button>
        </form>
      </section>

      <section
        style={{
          border: '1px solid #ddd',
          borderRadius: 12,
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Check your status</h2>
          <button
            onClick={loadStatus}
            disabled={!userId || status === 'loading'}
            style={{
              padding: '0.4rem 0.9rem',
              borderRadius: 8,
              border: '1px solid #111827',
              backgroundColor: 'white',
              cursor: 'pointer',
            }}
          >
            Refresh
          </button>
        </div>

        {message && (
          <p
            style={{
              marginBottom: '0.75rem',
              color: status === 'error' ? '#b91c1c' : '#065f46',
            }}
          >
            {message}
          </p>
        )}

        {current ? (
          <div
            style={{
              backgroundColor: '#f9fafb',
              borderRadius: 8,
              padding: '1rem',
              fontSize: '0.95rem',
            }}
          >
            <p>
              <strong>Status:</strong> {current.status}
            </p>
            <p>
              <strong>Method:</strong> {current.method}
            </p>
            <p>
              <strong>Submitted:</strong>{' '}
              {new Date(current.createdAt).toLocaleString()}
            </p>
            {current.note && (
              <p>
                <strong>Note:</strong> {current.note}
              </p>
            )}
          </div>
        ) : (
          <p style={{ color: '#6b7280' }}>No verification request loaded yet.</p>
        )}
      </section>
    </main>
  );
}
