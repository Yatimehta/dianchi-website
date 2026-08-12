'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

// List of administrator email addresses
const ADMIN_EMAILS = ['john.doe@dianchi.com', 'yati@dianchi.com'];

export default function AdminLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/account/login');
      } else if (!ADMIN_EMAILS.includes(user.email) && user.role !== 'admin') {
        // Not an administrator: redirect to home or user dashboard
        router.push('/account');
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="collection-page-main" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ letterSpacing: '0.1em', fontSize: '0.85rem' }}>Verifying admin authorization credentials...</p>
      </div>
    );
  }

  // Double check admin authorization before rendering
  const isAdmin = user && (ADMIN_EMAILS.includes(user.email) || user.role === 'admin');
  if (!isAdmin) return null;

  const links = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Products Catalog', path: '/admin/products' },
    { name: 'Subscribers', path: '/admin/subscribers' },
    { name: 'Support Inbox', path: '/admin/contacts' }
  ];

  return (
    <div className="collection-page-main" style={{ padding: '40px 32px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '260px 1fr', gap: '48px' }}>
        
        {/* Sidebar Nav */}
        <aside style={{ borderRight: '1px solid var(--border-color)', paddingRight: '32px', height: 'fit-content' }}>
          <div style={{ marginBottom: '32px' }}>
            <span className="collection-eyebrow" style={{ fontSize: '0.6rem' }}>ATELIER DIANCHI</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: '300', margin: '4px 0 0 0' }}>Admin Console</h2>
          </div>
          
          <nav>
            <ul style={{ listStyle: 'none' }}>
              {links.map((link) => {
                const active = pathname === link.path;
                return (
                  <li key={link.path} style={{ marginBottom: '16px' }}>
                    <Link
                      href={link.path}
                      style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        padding: '10px 14px',
                        backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                        color: active ? 'var(--bg-primary)' : 'var(--text-secondary)',
                        transition: 'all 0.25s',
                        borderRadius: '1px'
                      }}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Content Box */}
        <main style={{ minHeight: '60vh' }}>
          {children}
        </main>

      </div>
    </div>
  );
}
