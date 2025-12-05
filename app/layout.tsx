// app/layout.tsx
import type { ReactNode } from 'react';

export const metadata = {
  title: 'InterGen Skills',
  description: 'Skill-sharing and verification prototype',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const linkStyle = {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '0.95rem',
  };

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
          background: '#c6f6d5',
        }}
      >
        <header
          style={{
            background: '#00bcd4', // turquoise nav bar
            color: '#ffffff',
            padding: '0.75rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontWeight: 700 }}>InterGen Skills</div>

          <nav style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="/" style={linkStyle}>
              Home
            </a>
            <a href="/verification" style={linkStyle}>
              Verification
            </a>
            <a href="/admin/pending-verifications" style={linkStyle}>
              Admin – Pending
            </a>
            {/* Extra links to match wireframe (can add pages later) */}
            <a href="#" style={linkStyle}>
              Messages
            </a>
            <a href="#" style={linkStyle}>
              Help
            </a>
          </nav>
        </header>

        <main style={{ padding: '2rem' }}>{children}</main>
      </body>
    </html>
  );
}
