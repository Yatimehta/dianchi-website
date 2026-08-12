'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    subscribers: 0,
    contacts: 0,
    unreadContacts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        // Fetch products count
        const productsSnap = await getDocs(collection(db, 'products'));
        
        // Fetch newsletter subscribers count
        const subscribersSnap = await getDocs(collection(db, 'newsletter_subscribers'));
        
        // Fetch contact submissions count
        const contactsSnap = await getDocs(collection(db, 'contact_submissions'));
        let unread = 0;
        contactsSnap.forEach((doc) => {
          if (doc.data().read === false) {
            unread++;
          }
        });

        setStats({
          products: productsSnap.size,
          subscribers: subscribersSnap.size,
          contacts: contactsSnap.size,
          unreadContacts: unread
        });
      } catch (err) {
        console.error('Error fetching statistics for admin dashboard:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '60px 0', letterSpacing: '0.1em', fontSize: '0.85rem' }}>
        Loading statistics summary metrics...
      </div>
    );
  }

  const statCards = [
    { name: 'Total Products', value: stats.products, eyebrow: 'CATALOG' },
    { name: 'Newsletter Subscribers', value: stats.subscribers, eyebrow: 'AUDIENCE' },
    { name: 'Support Tickets', value: stats.contacts, eyebrow: 'CONCIERGE' },
    { name: 'Unread Queries', value: stats.unreadContacts, eyebrow: 'INBOX', highlight: stats.unreadContacts > 0 }
  ];

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <span className="collection-eyebrow">CONSOLE SUMMARY</span>
        <h1 className="collection-title" style={{ margin: '8px 0 0 0' }}>Dashboard Overview</h1>
      </div>

      {/* Grid Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
        {statCards.map((card, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: `1px solid ${card.highlight ? 'var(--color-gold)' : 'var(--border-color)'}`,
              padding: '32px 24px',
              borderRadius: '1px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.01)'
            }}
          >
            <span style={{ display: 'block', fontSize: '0.6rem', fontWeight: '600', letterSpacing: '0.1em', color: card.highlight ? 'var(--color-gold)' : 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>
              {card.eyebrow}
            </span>
            <h3 style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {card.name}
            </h3>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: '300', color: 'var(--text-primary)' }}>
              {card.value}
            </span>
          </div>
        ))}
      </div>

      {/* Quick Guide */}
      <div style={{ marginTop: '48px', padding: '32px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: '400', marginBottom: '12px' }}>Atelier Console Help</h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6' }}>
          Welcome to the Dianchi Fine Jewelry admin control panel. Use the sidebar menu options to manage product catalog inventories, browse verified newsletter signups, or read inbox entries sent from the floating contact concierge forms.
        </p>
      </div>
    </div>
  );
}
