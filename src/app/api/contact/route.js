import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // Save contact submission to Firestore
    await addDoc(collection(db, 'contact_submissions'), {
      name,
      email: email.toLowerCase(),
      message,
      submittedAt: new Date().toISOString(),
      read: false
    });

    return NextResponse.json({ message: 'Message sent successfully. Our concierge will contact you shortly.' }, { status: 201 });
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
