'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';

export default function LoadingScreen() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const exitTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startLoader = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);

    setVisible(true);
    setFadingOut(false);

    timerRef.current = setTimeout(() => {
      setFadingOut(true);
      exitTimerRef.current = setTimeout(() => {
        setVisible(false);
        setFadingOut(false);
      }, 400);
    }, 2200);
  }, []);

  useEffect(() => {
    startLoader();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [pathname, startLoader]);

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (
        href &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        !href.startsWith('/#') &&
        !href.includes('#') &&
        href !== pathname
      ) {
        startLoader();
      }
    };
    document.addEventListener('click', handleDocumentClick, true);
    return () => document.removeEventListener('click', handleDocumentClick, true);
  }, [pathname, startLoader]);

  if (!visible) return null;

  return (
    <div
      className={`loading-screen-backdrop ${fadingOut ? 'fading-out' : ''}`}
      aria-hidden="true"
    >
      <div className="loading-logo-box">
        {/* Text only — no image */}
        <div
          style={{
            fontFamily: "var(--font-typewriter, 'Courier Prime', 'Courier New', monospace)",
            fontSize: 'clamp(2rem, 6vw, 3.6rem)',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#111111',
            lineHeight: 1.1,
            textAlign: 'center',
          }}
        >
          STUDIO{' '}
          <span style={{ color: '#941B1B' }}>
            D<span style={{ textTransform: 'lowercase' }}>e</span>.
          </span>
          PTH
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono, 'Space Mono', monospace)",
            fontSize: 'clamp(0.68rem, 1.4vw, 0.88rem)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#888888',
            marginTop: '1rem',
            textAlign: 'center',
          }}
        >
          Design for People + Transformative Habitats
        </div>
      </div>
    </div>
  );
}
