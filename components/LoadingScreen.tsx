'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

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
        {/* Logo only — no text */}
        <Image
          src="/logo/studio_depth_logo.svg"
          alt="Studio De.PTH"
          width={320}
          height={226}
          priority
          style={{
            width: '320px',
            height: 'auto',
            maxWidth: '75vw',
          }}
        />
      </div>
    </div>
  );
}
