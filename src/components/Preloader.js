'use client';

import { useState, useEffect, useRef } from 'react';

export default function Preloader() {
  const [phase, setPhase] = useState('checking'); // 'checking' | 'showing' | 'hiding' | 'done'
  const timerRef = useRef(null);

  useEffect(() => {
    const DURATION = 4000;
    const STORAGE_KEY = 'shopify_preloader_seen';

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      alreadySeen = false;
    }

    if (alreadySeen) {
      setPhase('done');
      return;
    }

    // Show preloader
    setPhase('showing');
    document.body.classList.add('preloader-active');

    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (e) {}

    // Hide after duration
    timerRef.current = setTimeout(() => {
      setPhase('hiding');
      document.body.classList.remove('preloader-active');

      // Remove from DOM after CSS transition completes
      setTimeout(() => {
        setPhase('done');
      }, 700);
    }, DURATION);

    // Safety fallback: always hide after DURATION + 2s even if something goes wrong
    const safetyTimer = setTimeout(() => {
      document.body.classList.remove('preloader-active');
      setPhase('done');
    }, DURATION + 2000);

    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(safetyTimer);
      document.body.classList.remove('preloader-active');
    };
  }, []);

  if (phase === 'done' || phase === 'checking') return null;

  return (
    <div className={`preloader${phase === 'hiding' ? ' is-hidden' : ''}`} role="status" aria-label="Loading">
      <div className="preloader__video preloader__video--desktop">
        <video playsInline autoPlay muted loop preload="auto">
          <source src="/images/loader-desktop.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="preloader__video preloader__video--mobile">
        <video playsInline autoPlay muted loop preload="auto">
          <source src="/images/loader-mobile.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
