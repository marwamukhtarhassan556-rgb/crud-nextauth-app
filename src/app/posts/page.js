'use client';
import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const { data: session } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!session) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>🚀 CRUD + NextAuth + Data Fetching</h1>
        
        <div style={{ maxWidth: '300px', margin: '2rem auto', textAlign: 'left' }}>
          <h3>Test Login</h3>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          <button 
            onClick={() => signIn('credentials', { email, password, callbackUrl: '/' })}
            style={btnStyle}
          >
            Sign In (Any email/password)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Welcome {session.user?.name || session.user?.email}!</h1>
        <button onClick={() => signOut()} style={{ ...btnStyle, background: '#ef4444' }}>Sign Out</button>
      </div>

      <h2>📌 Data Fetching Strategies</h2>
      <div style={gridStyle}>
        <Link href="/ssr"><div style={cardStyle}><h3>🖥️ SSR</h3><p>Server Side Rendering</p></div></Link>
        <Link href="/ssg"><div style={cardStyle}><h3>⚡ SSG</h3><p>Static Site Generation</p></div></Link>
        <Link href="/isr"><div style={cardStyle}><h3>🔄 ISR</h3><p>Incremental Static Regeneration</p></div></Link>
        <Link href="/csr"><div style={cardStyle}><h3>💻 CSR</h3><p>Client Side Rendering</p></div></Link>
      </div>

      <h2>📝 CRUD Operations</h2>
      <Link href="/posts">
        <div style={cardStyle}>
          <h3>📋 Manage Posts</h3>
          <p>Create, Read, Update, Delete posts</p>
        </div>
      </Link>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  marginBottom: '1rem',
  border: '1px solid #ddd',
  borderRadius: '5px',
  boxSizing: 'border-box'
};

const btnStyle = {
  padding: '0.5rem 1rem',
  background: '#0070f3',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  width: '100%'
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1rem',
  marginBottom: '2rem'
};

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '1rem',
  cursor: 'pointer',
  transition: '0.3s'
};