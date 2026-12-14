import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Writing | Yousuf Imran',
  description: 'Essays on sales, AE careers and building, by Yousuf Imran.',
};

// Newest first. Titles as written in each essay; openings are each essay's first line.
const essays = [
  { href: '/writing/compute-is-the-new-oil', title: 'The Compute War for SaaS Sales', year: '2025',
    opening: '“We’ve locked in multi-region, long-term compute contracts so your business never stalls. Others are renting; we own.”' },
  { href: '/writing/top-earning-aes-are-lazy', title: 'Top earning AEs are lazy', year: '2024',
    opening: 'I was at dinner with a rep who made $850k last year.' },
  { href: '/writing/ae-career-path', title: "It's okay to be an AE your entire career", year: '2024',
    opening: 'Many of us chase higher titles, adding that “C” or “S” to our business cards as if it’s the only path to success.' },
  { href: '/writing/purpose', title: 'I used to want to be rich', year: '2024',
    opening: 'I used to want to be rich, go to parties, and be surrounded by people who thought I was interesting.' },
];

export default function Writing() {
  return (
    <div className="home bg-page text-body font-sans text-[16px] leading-[1.55] subpixel-antialiased min-h-screen">
      <div className="border-b border-line">
        <nav aria-label="Main" className="max-w-[1264px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="no-underline font-[family-name:var(--font-script)] lowercase text-ink leading-none text-[34px] md:text-[40px]">yousuf imran</Link>
          <Link href="/" className="no-underline inline-flex items-center gap-1.5 text-[15px] text-body hover:text-ink"><ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />Home</Link>
        </nav>
      </div>
      <main className="max-w-[760px] mx-auto px-4 md:px-8 pt-14 pb-24">
        <p className="text-[14px] font-semibold text-accent">Essays and notes</p>
        <h1 className="font-display font-semibold text-[40px] md:text-[52px] leading-[1.05] text-ink mt-2">Writing</h1>
        <p className="text-[17px] text-muted mt-3">What 20 years of quota taught me, one post at a time.</p>
        <ul className="mt-10 border-t border-line">
          {essays.map((e) => (
            <li key={e.href} className="border-b border-line">
              <Link href={e.href} className="no-underline group block py-7">
                <span className="text-[13px] font-semibold text-accent">{e.year}</span>
                <h2 className="font-display font-semibold text-[24px] md:text-[28px] leading-[1.2] text-ink mt-1 group-hover:underline underline-offset-4 decoration-1">{e.title}</h2>
                <p className="text-[16px] text-muted mt-2">{e.opening}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
