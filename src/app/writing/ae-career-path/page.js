import ArticleShell from '@/components/ArticleShell';
import { essays } from '@/content/essays';
import { essayMetadata } from '@/lib/meta';

export const metadata = essayMetadata(essays, '/writing/ae-career-path');

export default function ArticlePage() {
  return (
    <ArticleShell>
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
    </ArticleShell>
  );
}
