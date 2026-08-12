'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function AccountPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/account/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="collection-page-main" style={{ textAlign: 'center', minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ letterSpacing: '0.1em', fontSize: '0.85rem' }}>Loading Account Profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="collection-page-main" style={{ padding: '64px 32px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header Summary */}
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '32px', marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span className="collection-eyebrow">MY ATELIER PROFILE</span>
            <h1 className="collection-title" style={{ margin: '8px 0 0 0', textTransform: 'capitalize' }}>Welcome, {user.displayName || 'Guest'}</h1>
          </div>
          <button
            onClick={() => signOut()}
            style={{
              padding: '12px 24px',
              border: '1px solid var(--text-primary)',
              fontSize: '0.7rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              cursor: 'pointer',
              transition: 'all 0.25s'
            }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--text-primary)'; e.target.style.color = 'var(--bg-primary)'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = ''; e.target.style.color = ''; }}
          >
            Sign Out
          </button>
        </div>

        {/* Dashboard Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '64px' }} className="account-grid">
          
          {/* Orders History Panel */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: '400', marginBottom: '24px', letterSpacing: '0.05em' }}>Order History</h3>
            
            <div style={{
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-secondary)',
              padding: '40px',
              textAlign: 'center',
              borderRadius: '1px'
            }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>You haven't placed any orders yet.</p>
              <a
                href="/"
                style={{
                  display: 'inline-block',
                  fontSize: '0.72rem',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  borderBottom: '1px solid var(--text-primary)',
                  paddingBottom: '4px',
                  color: 'var(--text-primary)'
                }}
              >
                Start Browsing Collections
              </a>
            </div>
          </div>

          {/* Account Details Panel */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: '400', marginBottom: '24px', letterSpacing: '0.05em' }}>Details</h3>
            
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              padding: '28px',
              fontSize: '0.85rem',
              borderRadius: '1px'
            }}>
              <div style={{ marginBottom: '16px' }}>
                <span style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.1em', marginBottom: '4px' }}>Account Name</span>
                <strong>{user.displayName}</strong>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <span style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.1em', marginBottom: '4px' }}>Registered Email</span>
                <span>{user.email}</span>
              </div>
              {user && (['admin@dianchi.com', 'dianchi@dianchi.com'].includes(user.email) || user.role === 'admin') && (
                <div style={{ marginBottom: '16px' }}>
                  <span style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--color-gold)', letterSpacing: '0.1em', marginBottom: '4px' }}>Administrative Access</span>
                  <Link
                    href="/admin"
                    style={{
                      display: 'inline-block',
                      marginTop: '4px',
                      padding: '8px 16px',
                      backgroundColor: 'var(--text-primary)',
                      color: 'var(--bg-primary)',
                      fontSize: '0.7rem',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      textDecoration: 'none'
                    }}
                  >
                    Enter Admin Console
                  </Link>
                </div>
              )}
              <div>
                <span style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.1em', marginBottom: '4px' }}>Member Since</span>
                <span>{user.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Recently'}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
