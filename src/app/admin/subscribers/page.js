'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSubscribers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'newsletter_subscribers'));
      const list = [];
      querySnapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() });
      });
      // Sort by date descending
      list.sort((a, b) => new Date(b.subscribedAt) - new Date(a.subscribedAt));
      setSubscribers(list);
    } catch (err) {
      console.error('Error loading subscribers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleRemoveSubscriber = async (id) => {
    if (!confirm('Are you sure you want to remove this subscriber email address?')) return;
    try {
      await deleteDoc(doc(db, 'newsletter_subscribers', id));
      setSubscribers(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      console.error('Error removing subscriber:', err);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <span className="collection-eyebrow">AUDIENCE LISTS</span>
        <h1 className="collection-title" style={{ margin: '8px 0 0 0' }}>Newsletter Subscribers</h1>
      </div>

      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        padding: '32px',
        borderRadius: '1px'
      }}>
        {loading ? (
          <p style={{ fontSize: '0.85rem' }}>Loading active subscriber lists...</p>
        ) : subscribers.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center', padding: '24px' }}>
            No newsletter subscribers found.
          </p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.05em' }}>Email Address</th>
                <th style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.05em' }}>Date Subscribed</th>
                <th style={{ padding: '12px', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.05em' }}>Source</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((sub) => (
                <tr key={sub.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '16px 12px', fontWeight: '500' }}>{sub.email}</td>
                  <td style={{ padding: '16px 12px', color: 'var(--text-secondary)' }}>
                    {sub.subscribedAt ? new Date(sub.subscribedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Unknown'}
                  </td>
                  <td style={{ padding: '16px 12px', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
                    {sub.source || 'footer'}
                  </td>
                  <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                    <button
                      onClick={() => handleRemoveSubscriber(sub.id)}
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        color: '#ff6b6b',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
