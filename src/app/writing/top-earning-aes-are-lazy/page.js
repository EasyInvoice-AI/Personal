import ArticleShell from '@/components/ArticleShell';
import { essays } from '@/content/essays';
import { essayMetadata } from '@/lib/meta';

export const metadata = essayMetadata(essays, '/writing/top-earning-aes-are-lazy');

export default function ArticlePage() {
  return (
    <ArticleShell>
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
    </ArticleShell>
  );
}
