'use client';

import { useEffect, useRef } from 'react';

const SOURCES = [
  '/assets/videos/Main1_pages.mp4',
  '/assets/videos/Main2_pages.mp4',
  '/assets/videos/Main3_pages.mp4',
  '/assets/videos/Main4_pages.mp4',
  '/assets/videos/Main5_pages.mp4',
];

const FADE_MS = 800;

export default function VideoSequencer() {
  const vidARef = useRef(null);
  const vidBRef = useRef(null);
  const stateRef = useRef({
    activeIndex: 0,
    frontIsA: true,
  });

  useEffect(() => {
    const a = vidARef.current;
    const b = vidBRef.current;
    if (!a || !b) return;

    function crossfadeTo(targetIdx) {
      const { frontIsA } = stateRef.current;
      const front = frontIsA ? a : b;
      const back  = frontIsA ? b : a;

      back.src = SOURCES[targetIdx];
      back.currentTime = 0;
      back.load();

      back.oncanplay = () => {
        back.play().catch(() => {});
        back.style.transition = `opacity ${FADE_MS}ms ease`;
        back.style.opacity = '1';
        front.style.transition = `opacity ${FADE_MS}ms ease`;
        front.style.opacity = '0';

        setTimeout(() => {
          front.pause();
          front.src = '';
          stateRef.current.activeIndex = targetIdx;
          stateRef.current.frontIsA = !frontIsA;

          // Preload the next clip silently
          const nextIdx = (targetIdx + 1) % SOURCES.length;
          const hidden = stateRef.current.frontIsA ? b : a;
          hidden.src = SOURCES[nextIdx];
          hidden.load();
        }, FADE_MS + 50);

        back.oncanplay = null;
      };
    }

    function handleEnded() {
      const nextIdx = (stateRef.current.activeIndex + 1) % SOURCES.length;
      crossfadeTo(nextIdx);
    }

    // Boot sequence
    a.src = SOURCES[0];
    a.style.opacity = '1';
    a.load();
    a.play().catch(() => {});

    // Preload second clip in the back player
    b.src = SOURCES[1];
    b.style.opacity = '0';
    b.load();

    a.addEventListener('ended', handleEnded);
    b.addEventListener('ended', handleEnded);

    return () => {
      a.removeEventListener('ended', handleEnded);
      b.removeEventListener('ended', handleEnded);
    };
  }, []);

  const videoStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 'auto',
    height: 'auto',
    minWidth: '100%',
    minHeight: '100%',
    transform: 'translate(-50%, -50%)',
    objectFit: 'cover',
    opacity: 0,
  };

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <video
        ref={vidARef}
        muted
        playsInline
        preload="auto"
        style={{ ...videoStyle, filter: 'grayscale(100%)' }}
      />
      <video
        ref={vidBRef}
        muted
        playsInline
        preload="auto"
        style={{ ...videoStyle, filter: 'grayscale(100%)' }}
      />
      {/* Readability overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(30,30,30,0.72) 0%, rgba(30,30,30,0.65) 30%, rgba(30,30,30,0.78) 60%, rgba(20,20,20,0.88) 100%)',
      }} />
    </div>
  );
}
