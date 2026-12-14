'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// A horizontal card row with previous/next buttons, for mice without sideways scroll.
export default function ScrollRow({ title, label, children }) {
  const row = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    const update = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const go = (dir) => row.current.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' });
  const btn = 'w-10 h-10 rounded-full border border-ink/70 text-ink inline-flex items-center justify-center hover:bg-ink/5 disabled:opacity-30 disabled:cursor-default disabled:hover:bg-transparent';

  return (
    <>
      <div className="flex items-end justify-between gap-4 mt-12">
        {title}
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label={`Previous ${label}`}><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label={`Next ${label}`}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div ref={row} className="flex gap-4 mt-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:thin]">
        {children}
      </div>
    </>
  );
}
