'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function ArticlePage() {
  return (
    <div className="home min-h-screen bg-page text-body font-sans text-[17px] md:text-[18px] leading-[1.7] subpixel-antialiased">
      <div className="max-w-[720px] mx-auto px-4 md:px-8 py-10 md:py-16">
        
        <Link href="/writing" className="no-underline inline-flex items-center gap-1.5 mb-12 text-[15px] text-muted hover:text-ink">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" /> All writing
        </Link>

        <article>
          <header className="mb-16">
            <h1 className="font-display font-semibold text-[36px] md:text-[48px] leading-[1.08] text-ink mb-5">
              it's okay to be an AE your entire sales career
            </h1>
            <div className="flex items-center gap-3 text-[14px] font-semibold text-accent">
              <span>Essay</span>
              <span className="opacity-30">•</span>
              <span>2024</span>
            </div>
          </header>

          <div className="space-y-6">
            <p className="text-ink font-semibold">It might just be your best career move.</p>
            
            <p>Many of us chase higher titles, adding that "C" or "S" to our business cards as if it's the only path to success.</p>

            <p>But here's a perspective worth considering: being an Account Executive for your entire career is not only acceptable…it can be preferable.</p>

            <p>Let's be honest, none of us became AEs to struggle financially. High six figures is reasonable, and with exceptional performance, the coveted 7 figure income is achievable.</p>

            <p>If you're smart with your investments, you can potentially double or quadruple that wealth.</p>

            <p>Conservatively.</p>

            <p>What often goes unmentioned is that each step up the ladder brings more responsibility, more stress, and more mental burden that can prevent you from enjoying the hard earned money you make as an AE.</p>

            <p>As the saying goes: top sales people should earn more than their managers.</p>

            <p>Personally, I would be content finishing my career closing significant deals and making a real impact for my customers.</p>

            <p>There's profound value in mastering your craft rather than constantly reaching for the next title.</p>

            <p>So let's normalize this: Being an AE for as long as you damn well please isn't just okay…it's strategic.</p>
          </div>
        </article>

        <footer className="mt-20 pt-10 border-t border-line">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-[14px] text-muted">
              © 2026 Yousuf Imran
            </div>
            <div className="flex gap-6 text-[14px]">
              <Link href="/links" className="no-underline text-muted hover:text-ink">Links</Link>
              <a href="https://mangosteen.studio" target="_blank" rel="noopener noreferrer" className="no-underline text-muted hover:text-ink flex items-center gap-1">
                Studio <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
