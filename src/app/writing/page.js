import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, FileText, PenLine } from 'lucide-react';
import { notes } from '@/content/notes';
import { essays } from '@/content/essays';
import { pageMetadata } from '@/lib/meta';

export const metadata = pageMetadata({
  title: 'Writing',
  description: 'Essays and notes on sales, AE careers and building, by Yousuf Imran.',
  path: '/writing',
  type: 'website',
});


const cover = (href) => `/assets/writing/${href.split('/').pop()}.webp`;
const month = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const [featured, ...rest] = essays;

function SectionHead({ icon: Icon, title, sub }) {
  return (
    <div className="mt-20 mb-7 flex items-end justify-between gap-4 border-b border-line pb-4">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-ink text-page flex items-center justify-center" aria-hidden="true"><Icon size={18} strokeWidth={1.75} /></span>
        <div>
          <h2 className="font-display font-semibold text-[28px] md:text-[32px] leading-none text-ink">{title}</h2>
          <p className="text-[15px] text-muted mt-1.5">{sub}</p>
        </div>
      </div>
    </div>
  );
}

function Card({ href, kicker, title, text }) {
  return (
    <Link href={href} className="no-underline group flex flex-col rounded-[20px] overflow-hidden bg-panel border border-line hover:border-ink/30">
      <div className="relative aspect-video bg-night overflow-hidden">
        <Image src={cover(href)} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <div className="p-5 flex flex-col gap-1.5 flex-1">
        <span className="text-[13px] font-semibold text-accent">{kicker}</span>
        <h3 className="font-display font-semibold text-[20px] leading-[1.25] text-ink group-hover:underline underline-offset-4 decoration-1">{title}</h3>
        {text && <p className="text-[15px] text-muted line-clamp-2">{text}</p>}
      </div>
    </Link>
  );
}

export default function Writing() {
  return (
    <div className="home bg-page text-body font-sans text-[16px] leading-[1.55] subpixel-antialiased min-h-screen">
      <div className="border-b border-line">
        <nav aria-label="Main" className="max-w-[1264px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="no-underline font-[family-name:var(--font-script)] lowercase text-ink leading-none text-[34px] md:text-[40px]">yousuf imran</Link>
          <Link href="/" className="no-underline inline-flex items-center gap-1.5 text-[15px] text-body hover:text-ink"><ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />Home</Link>
        </nav>
      </div>
      <main className="max-w-[1200px] mx-auto px-4 md:px-8 pt-14 pb-24">
        <p className="text-[14px] font-semibold text-accent">Essays and notes</p>
        <h1 className="font-display font-semibold text-[44px] md:text-[60px] leading-[1.02] text-ink mt-2">Writing</h1>
        <p className="text-[18px] text-muted mt-3 max-w-[560px]">What 20 years of quota taught me, one post at a time.</p>

        {/* Featured: the newest essay */}
        <Link href={featured.href} className="no-underline group mt-12 grid md:grid-cols-[1.25fr_1fr] rounded-[24px] overflow-hidden bg-panel border border-line hover:border-ink/30">
          <div className="relative aspect-video md:aspect-auto md:min-h-[340px] bg-night">
            <Image src={cover(featured.href)} alt="" fill priority sizes="(max-width: 768px) 100vw, 660px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <div className="p-7 md:p-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent"><FileText size={14} aria-hidden="true" />Latest essay · {featured.year}</span>
            <h2 className="font-display font-semibold text-[28px] md:text-[36px] leading-[1.12] text-ink mt-3 group-hover:underline underline-offset-4 decoration-1">{featured.title}</h2>
            <p className="text-[16px] text-muted mt-3">{featured.opening}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[15px] text-ink">Read the essay <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </div>
        </Link>

        <SectionHead icon={FileText} title="Essays" sub="Longer pieces on selling and the AE life." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((e) => <Card key={e.href} href={e.href} kicker={e.year} title={e.title} text={e.opening} />)}
        </div>

        <SectionHead icon={PenLine} title="Notes" sub="Shorter pieces, first shared on LinkedIn." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {notes.map((n) => <Card key={n.slug} href={`/writing/${n.slug}`} kicker={month(n.date)} title={n.title} />)}
        </div>
      </main>
    </div>
  );
}
