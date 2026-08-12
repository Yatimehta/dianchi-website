import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // Check if subscriber already exists in Firestore
    const subscribersRef = collection(db, 'newsletter_subscribers');
    const q = query(subscribersRef, where('email', '==', email.toLowerCase()));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      return NextResponse.json({ message: 'You are already subscribed!' }, { status: 200 });
    }

    // Save subscriber to Firestore
    await addDoc(subscribersRef, {
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString(),
      source: 'footer'
    });

    return NextResponse.json({ message: 'Thank you for subscribing!' }, { status: 201 });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json({ error: 'Failed to process subscription. Please try again.' }, { status: 500 });
  }
}
