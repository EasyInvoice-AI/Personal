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
              top earning AEs are lazy
            </h1>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
              <span>Essay</span>
              <span className="opacity-30">•</span>
              <span>2024</span>
            </div>
          </header>

          <div className="space-y-8 whitespace-pre-wrap">
            <p>i was at dinner with a rep who made $850k last year</p>
            <p>i asked him... how many deals did you close?</p>
            <p>he said 6</p>
            <p>i almost choked</p>
            <p>6 deals? that's it?</p>
            <p>meanwhile i know reps doing 80 dials a day, sending 200 emails a week,<br/>grinding 60 hour weeks... barely hitting quota</p>
            <p>so i asked him... what's your secret?</p>
            <p>he laughed and said... "i talk to almost nobody"</p>
            <p>sounds backwards. it's not</p>
            <p>he told me a story that blew my mind</p>
            <p>a Fortune 100 company sent him an RFP</p>
            <p>he looked at it and said... nah.. they're using me to price match</p>
            <p>so he told them... unless i get discovery calls first, i'm not responding</p>
            <p>bro... that is ballsy</p>
            <p>most of us... myself included... would be glowing the second that hit our inbox</p>
            <p>a fortune 100??</p>
            <p>and you know what happened?</p>
            <p>he got the discovery calls</p>
            <p>i asked him... aren't you scared of leaving money on the table?</p>
            <p>he said something i'll never forget</p>
            <p>"i'm not leaving money on the table. i'm leaving traps on the table. bad deals aren't money. they're quicksand"</p>
            <p>that landed hard</p>
            <p>because i've been that rep drowning in activity. calendar packed. pipeline bloated. closing nothing</p>
            <p>so i started watching what these top performers actually do<br/>they say no... constantly</p>
            <p>no to bad fit prospects. no to "just curious" calls. no to anything that doesn't move the needle</p>
            <p>while everyone else is celebrating activity metrics... they're in 3 conversations. maybe 4</p>
            <p>but those 3 conversations are with the right people, at the right companies, at the right time</p>
            <p>every call is a real opportunity. every deal is ROI positive and winnable</p>
            <p>they're not outworking you</p>
            <p>they're out thinking you</p>
            <p>activity metrics are a trap. they reward motion, not progress</p>
            <p>being selective is a skill</p>
            <p>the best AEs i know have empty calendars and full bank accounts</p>
            <p>that's not a coincidence</p>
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
