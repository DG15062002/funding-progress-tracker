'use client'; 
import React, { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
const Sidebar: React.FC = () => {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
    });

    router.push('/');
  };

  return (
    <div style={{
      width: '250px',
      backgroundColor: '#f4f4f4',
      padding: '20px',
      height: '100vh',
      boxSizing: 'border-box',
      borderRight: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between', 
    }}>
      <div
        ref={scrollContainerRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li>
            <Link href="/">
              <span style={{ color: 'black', fontWeight: 'bold' }}>Home</span>
            </Link>
          </li>
        </ul>
      </div>
      <button
        onClick={handleLogout}
        style={{
          padding: '10px 15px',
          backgroundColor: '#ff4d4f',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          alignSelf: 'center', 
          marginTop: 'auto',
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
