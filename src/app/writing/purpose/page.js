import ArticleShell from '@/components/ArticleShell';
import { essays } from '@/content/essays';
import { essayMetadata } from '@/lib/meta';

export const metadata = essayMetadata(essays, '/writing/purpose');

export default function ArticlePage() {
  return (
    <ArticleShell>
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
    </ArticleShell>
  );
}
