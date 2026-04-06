'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-[#323232] text-[#A3A3A3] font-mono text-[13px] md:text-[14px] leading-relaxed selection:bg-[#00ff00] selection:text-black">
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-24">
        
        <Link href="/" className="inline-flex items-center gap-2 mb-16 hover:text-[#E0E0E0] transition-colors uppercase tracking-widest text-[10px]">
          <ArrowLeft size={12} /> Back to home
        </Link>

        <article>
          <header className="mb-16">
            <h1 className="text-3xl md:text-4xl text-[#E0E0E0] font-serif leading-tight mb-4 lowercase tracking-tight">
              it's okay to be an AE your entire sales career
            </h1>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
              <span>Essay</span>
              <span className="opacity-30">•</span>
              <span>2024</span>
            </div>
          </header>

          <div className="space-y-6">
            <p className="text-[#E0E0E0] font-bold">It might just be your best career move.</p>
            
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

        <footer className="mt-24 pt-12 border-t border-[#4a4a4a]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-[10px] uppercase tracking-widest text-[#606060]">
              © 2026 Yousuf Imran
            </div>
            <div className="flex gap-6 uppercase tracking-widest text-[10px]">
              <Link href="/links" className="hover:text-[var(--color-brand-green)] transition-colors">Links</Link>
              <a href="https://mangosteen.studio" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-green)] transition-colors flex items-center gap-1">
                Studio <ArrowUpRight size={10} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
