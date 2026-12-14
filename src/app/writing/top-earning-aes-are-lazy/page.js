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
              top earning AEs are lazy
            </h1>
            <div className="flex items-center gap-3 text-[14px] font-semibold text-accent">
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
