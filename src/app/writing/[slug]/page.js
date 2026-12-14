import ArticleShell from '@/components/ArticleShell';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { notes } from '@/content/notes';
import { pageMetadata } from '@/lib/meta';

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};
  return pageMetadata({ title: note.title, description: note.text.split('\n')[0].slice(0, 160), path: `/writing/${slug}` });
}

const fmt = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Note({ params }) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();
  // Blank lines split paragraphs; single line breaks stay as written.
  const paras = note.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <ArticleShell>
        <article>
          <header className="mb-10">
            <div className="flex items-center gap-3 text-[14px] font-semibold text-accent mb-4">
              <span>Note</span><span className="opacity-30">•</span><span>{fmt(note.date)}</span>
            </div>
            <h1 className="font-display font-semibold text-[32px] md:text-[44px] leading-[1.12] text-ink">{note.title}</h1>
          </header>
          <div className="space-y-5">
            {paras.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
          </div>
        </article>
        <p className="mt-12 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-[14px] text-muted">
          <span>Originally shared on LinkedIn</span>
          <a href={note.linkedin} target="_blank" rel="noopener noreferrer" className="no-underline inline-flex items-center gap-1 font-semibold text-ink hover:underline underline-offset-4">
            Join the discussion <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </p>
    </ArticleShell>
  );
}
