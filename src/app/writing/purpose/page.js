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
              i used to want to be rich
            </h1>
            <div className="flex items-center gap-3 text-[14px] font-semibold text-accent">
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
            <p className="text-ink font-semibold italic">i'm working on being there</p>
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
