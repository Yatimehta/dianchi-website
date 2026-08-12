'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactWidget from '@/components/ContactWidget';
import Preloader from '@/components/Preloader';

export default function ClientLayout({ children }) {
  return (
    <>
      <Preloader />
      <Header />
      {children}
      <Footer />
      <ContactWidget />
    </>
  );
}
