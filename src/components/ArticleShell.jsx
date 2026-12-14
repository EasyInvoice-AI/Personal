'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, FileText, PenLine } from 'lucide-react';
import { essays } from '@/content/essays';
import { notes } from '@/content/notes';

// Every piece in reading order: essays, then notes (both newest first).
const pieces = [
  ...essays.map((e) => ({ href: e.href, title: e.title, kind: 'Essay' })),
  ...notes.map((n) => ({ href: `/writing/${n.slug}`, title: n.title, kind: 'Note' })),
];

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function SideList({ label, icon: Icon, items, current }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted mb-2"><Icon size={13} aria-hidden="true" />{label}</p>
      <ul className="border-l border-line">
        {items.map((p) => {
          const on = p.href === current;
          return (
            <li key={p.href}>
              <Link href={p.href} aria-current={on ? 'page' : undefined} className={`no-underline relative block -ml-px pl-3 py-1.5 text-[13.5px] leading-snug border-l-2 ${on ? 'border-line text-ink font-semibold' : 'border-transparent text-muted hover:text-ink'}`}>
                {on && <span className="absolute -left-[2px] top-0 w-[2px] bg-accent" style={{ height: 'calc(var(--read, 0) * 100%)' }} aria-hidden="true" />}
                <span className="line-clamp-2">{p.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ArticleShell({ children }) {
  const path = usePathname().replace(/\/$/, '');
  const bodyRef = useRef(null);
  const barRef = useRef(null);
  const sideRef = useRef(null);
  const [headings, setHeadings] = useState([]);
  const [active, setActive] = useState('');
  const [minutes, setMinutes] = useState(null);

  // Collect the piece's section headings and its reading time once it is on screen.
  useEffect(() => {
    const el = bodyRef.current;
    const hs = [...el.querySelectorAll('article h2')];
    hs.forEach((h) => { h.id ||= slugify(h.textContent); h.style.scrollMarginTop = '88px'; });
    setHeadings(hs.map((h) => ({ id: h.id, text: h.textContent })));
    const side = sideRef.current, cur = side?.querySelector('[aria-current]');
    if (cur && cur.offsetTop + cur.offsetHeight > side.clientHeight) side.scrollTop = cur.offsetTop - side.clientHeight / 2;
    setMinutes(Math.max(1, Math.round(el.querySelector('article').innerText.split(/\s+/).length / 230)));
  }, [path]);

  // Progress bar and active section, updated once per frame while scrolling.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const art = bodyRef.current.querySelector('article');
      const { top, height } = art.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)));
      barRef.current.style.transform = `scaleX(${done})`;
      bodyRef.current.style.setProperty('--read', done);
      let cur = '';
      for (const h of headings) if (document.getElementById(h.id)?.getBoundingClientRect().top < 140) cur = h.id;
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [headings]);

  const i = pieces.findIndex((p) => p.href === path);
  const next = pieces[(i + 1) % pieces.length];

  return (
    <div className="home min-h-screen bg-page text-body font-sans text-[17px] md:text-[18px] leading-[1.7] subpixel-antialiased">
      <div className="sticky top-0 z-40 bg-page/90 backdrop-blur border-b border-line">
        <nav aria-label="Main" className="max-w-[1180px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="no-underline font-[family-name:var(--font-script)] lowercase text-ink leading-none text-[30px] md:text-[34px]">yousuf imran</Link>
          <Link href="/writing" className="no-underline inline-flex items-center gap-1.5 text-[15px] text-body hover:text-ink"><ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />All writing</Link>
        </nav>
        <div className="absolute inset-x-0 top-full h-[3px] bg-line/60" aria-hidden="true">
          <div ref={barRef} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>

      <div ref={bodyRef} className="max-w-[1180px] mx-auto px-4 md:px-8 lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
        <aside className="hidden lg:block lg:order-last" aria-label="Writing sections">
          <div ref={sideRef} className="sticky top-[76px] max-h-[calc(100vh-96px)] overflow-y-auto py-12 pr-2 space-y-8">
            <div className="flex items-center gap-3">
              <span className="relative w-11 h-11 rounded-full overflow-hidden bg-ink flex-none">
                <Image src="/assets/redesign/yousuf-headshot-cutout.webp" alt="" fill sizes="44px" className="object-cover object-top" />
              </span>
              <span className="leading-tight">
                <b className="block text-[14px] text-ink">Yousuf Imran</b>
                <span className="inline-flex items-center gap-1 text-[12.5px] text-muted"><Clock size={12} aria-hidden="true" />{minutes ? `${minutes} min read` : ' '}</span>
              </span>
            </div>
            {headings.length > 0 && (
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted mb-2">In this piece</p>
                <ul className="border-l border-line">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className={`no-underline block -ml-px pl-3 py-1.5 text-[13.5px] leading-snug border-l-2 ${active === h.id ? 'border-ink text-ink font-semibold' : 'border-transparent text-muted hover:text-ink'}`}>{h.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <SideList label="Essays" icon={FileText} items={pieces.filter((p) => p.kind === 'Essay')} current={path} />
            <SideList label="Notes" icon={PenLine} items={pieces.filter((p) => p.kind === 'Note')} current={path} />
          </div>
        </aside>

        <div className="max-w-[700px] py-10 md:py-14 article">
          {/* Cover art lives at /assets/writing/<slug>.webp, one per piece. */}
          <div className="relative aspect-video rounded-[20px] overflow-hidden bg-night mb-10">
            <Image src={`/assets/writing/${path.split('/').pop()}.webp`} alt="" fill priority sizes="(max-width: 768px) 100vw, 700px" className="object-cover" />
          </div>
          {children}
          <div className="mt-14 flex justify-center" aria-hidden="true"><span className="w-2 h-2 rotate-45 bg-accent" /></div>

          <section className="mt-14 rounded-[20px] bg-ink text-on-ink p-6 md:p-7 flex items-center gap-5">
            <span className="relative w-16 h-16 rounded-full overflow-hidden bg-night flex-none ring-2 ring-on-ink/20">
              <Image src="/assets/redesign/yousuf-headshot-cutout.webp" alt="" fill sizes="64px" className="object-cover object-top" />
            </span>
            <div className="leading-snug">
              <p className="font-display font-semibold text-[20px] text-white">Yousuf Imran</p>
              <p className="text-[14px] mt-1">Founder, Mangosteen Studio. CEO and Chief Account Executive, DeadAccount.</p>
            </div>
          </section>

          {next && (
            <Link href={next.href} className="no-underline group mt-6 flex items-center justify-between gap-6 rounded-[20px] border border-line bg-panel p-6 hover:border-ink/40">
              <span>
                <span className="text-[13px] font-semibold text-accent">Next {next.kind.toLowerCase()}</span>
                <span className="block font-display font-semibold text-[20px] md:text-[22px] leading-[1.25] text-ink mt-1">{next.title}</span>
              </span>
              <ArrowRight size={22} className="flex-none text-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
