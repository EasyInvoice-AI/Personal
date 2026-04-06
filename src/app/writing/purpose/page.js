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
              i used to want to be rich
            </h1>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
              <span>Essay</span>
              <span className="opacity-30">•</span>
              <span>2024</span>
            </div>
          </header>

          <div className="space-y-8">
            <p>i used to want to be rich, go to parties, and be surrounded by people who thought i was interesting</p>
            <p>that was literally my purpose</p>
            <p>i'm not ashamed of it. it was honest. and for a while, it worked</p>
            <p>but more is a drug. and i kept needing a higher dose</p>
            <p>last year my son came into the room during the super bowl and sat on my lap and blocked the whole screen.</p>
            <p>i didn't move him</p>
            <p>that was it. that was the whole thing</p>
            <p>every desire i'd been chasing for years just... quieted. like someone turned the volume down on a noise i didn't know was constant</p>
            <p>being a father is the smallest possible congregation. but it's the only one where i feel like i belong.</p>
            <p>so i left google</p>
            <p>i left to build something i can do while he's still asleep. something he can interrupt. something he'll one day understand was for him. something where i dont have to choose over him</p>
            <p>he's not going to remember my quota attainment. he's going to remember if i was there.</p>
            <p className="text-[#E0E0E0] font-bold italic">i'm working on being there</p>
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
