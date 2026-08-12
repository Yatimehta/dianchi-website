'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, deleteDoc, updateDoc } from 'firebase/firestore';

export default function AdminContactsPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'contact_submissions'));
      const list = [];
      querySnapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() });
      });
      // Sort by date descending
      list.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
      setMessages(list);
    } catch (err) {
      console.error('Error loading contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Toggle read/unread status
  const handleToggleRead = async (msg) => {
    const docRef = doc(db, 'contact_submissions', msg.id);
    const newReadStatus = !msg.read;
    try {
      await updateDoc(docRef, { read: newReadStatus });
      setMessages(prev =>
        prev.map(m => (m.id === msg.id ? { ...m, read: newReadStatus } : m))
      );
    } catch (err) {
      console.error('Error updating read status:', err);
    }
  };

  // Delete message
  const handleDeleteMessage = async (id) => {
    if (!confirm('Are you sure you want to delete this message record?')) return;
    try {
      await deleteDoc(doc(db, 'contact_submissions', id));
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <span className="collection-eyebrow">CONCIERGE MESSAGES</span>
        <h1 className="collection-title" style={{ margin: '8px 0 0 0' }}>Support Inbox</h1>
      </div>

      {loading ? (
        <p style={{ fontSize: '0.85rem' }}>Loading concierge message records...</p>
      ) : messages.length === 0 ? (
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          padding: '48px',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.85rem'
        }}>
          No contact messages found in the database.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: `1px solid ${msg.read ? 'var(--border-color)' : 'var(--color-gold)'}`,
                padding: '24px',
                borderRadius: '1px',
                position: 'relative',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.01)'
              }}
            >
              {/* Date Stamp */}
              <span style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                fontSize: '0.72rem',
                color: 'var(--text-secondary)'
              }}>
                {msg.submittedAt ? new Date(msg.submittedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : 'Unknown Date'}
              </span>

              {/* Sender Details */}
              <div style={{ marginBottom: '16px' }}>
                <span className="collection-eyebrow" style={{ fontSize: '0.6rem', marginBottom: '4px' }}>
                  {msg.read ? 'READ MESSAGE' : 'NEW INQUIRY'}
                </span>
                <h3 style={{ fontSize: '1rem', fontWeight: '500', margin: '4px 0 2px 0' }}>{msg.name}</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{msg.email}</span>
              </div>

              {/* Message Copy */}
              <div style={{
                padding: '16px',
                backgroundColor: 'var(--bg-primary)',
                fontSize: '0.85rem',
                lineHeight: '1.6',
                color: 'var(--text-primary)',
                marginBottom: '20px',
                borderLeft: '2px solid var(--color-gold)'
              }}>
                {msg.message}
              </div>

              {/* Actions row */}
              <div style={{ display: 'flex', gap: '16px' }}>
                <button
                  onClick={() => handleToggleRead(msg)}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '8px 16px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    cursor: 'pointer'
                  }}
                >
                  {msg.read ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button
                  onClick={() => handleDeleteMessage(msg.id)}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#ff6b6b',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
