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
            <h1 className="font-display font-semibold text-[36px] md:text-[52px] leading-[1.08] text-ink mb-6">
              Why Every SaaS Seller Must Understand that Compute is the New Oil
            </h1>
            <div className="flex flex-col gap-2 mb-8">
               <div className="text-ink font-semibold">Yousuf Imran</div>
               <div className="text-[14px] text-muted">Confessions of an AE. Strategic AI @ Google Cloud</div>
            </div>
            <div className="flex items-center gap-3 text-[14px] font-semibold text-accent">
              <span>Essay</span>
              <span className="opacity-30">•</span>
              <span>September 16, 2025</span>
            </div>
          </header>

          <div className="space-y-8">
            <p>
              For the last decade, the SaaS sales playbook has been honed to near perfection. We've been trained to sell solutions, not software. We emphasize ROI and business value, demo the sleek UI, highlight collaborative features, and position our product as the remedy for customer pain points.
            </p>

            <p>
              Before we even discuss features, we must acknowledge a new, volatile force rattling the foundation of our industry: the battle for compute. This isn't a typical supply chain snag. It's a strategic realignment where governments are actively weaponizing semiconductor access. Recent regulations, like the U.S. CHIPS Act and strict export controls, are fundamentally reshaping who can build and buy the advanced chips that power AI. This has kicked off a global arms race for chip manufacturing, turning compute power into a scarce, contested resource for the first time in history.
            </p>

            <p>
              The abstraction we've relied on—glossing over the infrastructure beneath our software—is no longer harmless. In fact, it's becoming a dangerous blind spot.
            </p>

            <section className="space-y-4">
              <h2 className="font-display font-semibold text-[26px] md:text-[30px] leading-[1.2] text-ink mt-12">The Blind Spot: Compute as the Hidden Commodity</h2>
              <p>
                The critical resource of the 21st century isn't just data. It's the specialized compute power required to process that data.
              </p>
              <p className="font-display text-[22px] leading-[1.4] text-ink italic border-l-2 border-accent pl-6 py-1">
                Compute is the new oil.
              </p>
              <p>
                This isn't hyperbole. The old wisdom that "data is the new oil" is now dangerously outdated. Data can be copied infinitely, generated synthetically by AI, and shared without depletion. But compute? Compute is genuinely scarce.
              </p>
              <p>
                The numbers are staggering. Demand for AI compute is growing 10x every six months. Companies face year-long waitlists for GPUs that cost $40,000 each. The shortage is so severe that these chips are being used as collateral for loans—something unheard of in tech hardware.
              </p>
              <p>
                This has created a winner-takes-all market. Google builds its TPUs. Amazon develops Trainium chips. Microsoft creates Maia processors. They're not doing this for fun. They're doing it for survival. Because without secured compute, you're locked out of the AI revolution entirely.
              </p>
              <p>
                And SaaS applications? They are the engines built to run on it.
              </p>
            </section>

            <section className="space-y-4">
              <p>
                If you're selling SaaS without understanding or articulating the role of compute, you're like a luxury car salesperson who can't explain the difference between a V6 and a V12. Customers may not ask about GPUs, TPUs, or data center energy efficiency today, but they're already feeling the effects of a global compute crunch:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Slower load times</li>
                <li>Downtime in peak periods</li>
                <li>Roadmaps slipping because "that new feature isn't ready yet"</li>
              </ul>
              <p>
                At its core, every SaaS contract is a futures contract on compute. Your company buys compute wholesale from Google Cloud, AWS, or Azure, builds a valuable application on top, and sells access to it. Which means that uptime, performance, and innovation—the three pillars every SaaS buyer cares about—are directly tethered to how you secure and manage compute.
              </p>
            </section>

            <section className="bg-panel p-6 md:p-8 rounded-[16px] border border-line my-12">
               <h3 className="text-[14px] font-semibold text-accent mb-4">Three Narratives to Sell in the Age of Compute</h3>
               
               <div className="space-y-8">
                 <div>
                   <h4 className="text-ink font-semibold mb-2">1. Reliability: Securing Digital Real Estate</h4>
                   <p className="italic mb-2">"We've locked in multi-region, long-term compute contracts so your business never stalls. Others are renting; we own."</p>
                   <p className="text-[15px] text-muted">Buyers need confidence that your company isn't one infrastructure hiccup away from downtime. Position compute as strategic digital real estate you've secured, ensuring their operations won't be disrupted.</p>
                 </div>

                 <div>
                   <h4 className="text-ink font-semibold mb-2">2. Performance: Selling the Fast Lane</h4>
                   <p className="italic mb-2">"Speed is a feature. We invest in premium compute so your team works at the speed of thought, not the speed of a loading spinner."</p>
                   <p className="text-[15px] text-muted">Every click and every loading bar translates to real productivity loss. By investing in compute-optimized infrastructure, you show customers they're not just buying features—they're buying time back for their teams.</p>
                 </div>

                 <div>
                   <h4 className="text-ink font-semibold mb-2">3. Future Proofing: Fueling Tomorrow's AI</h4>
                   <p className="italic mb-2">"We've secured the scarce compute required to power the AI features of tomorrow, not just the demos of today."</p>
                   <p className="text-[15px] text-muted">AI runs on rare, capital-intensive resources. Many SaaS vendors won't have the compute to move beyond pilot mode. By showing that you've already secured this fuel, you position yourself as a partner with a future, not just another vendor.</p>
                 </div>
               </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-display font-semibold text-[26px] md:text-[30px] leading-[1.2] text-ink mt-12">The Upsell: Selling the Private Compute Enclave</h2>
              <p>
                "Our standard platform is built on a world class, shared compute infrastructure. But your business isn't standard. For your mission critical workloads and AI ambitions, you can't just be in the fast lane; you need a private lane. We can offer you 'Dedicated Compute'."
              </p>
              <p>
                This isn't just a higher API limit or a gold-stamped SLA. This is a contractual guarantee for your own reserved, isolated cluster of compute resources. It means your performance is completely ring-fenced, safe from any neighbor effects or public peak usage. You get ultimate predictability, security, and the guaranteed capacity to run your most intensive processes whenever you need to. This is how you move from buying access to our software to owning your share of the infrastructure that powers it.
              </p>
              <p>
                This play directly increases deal size by creating a new, premium tier. You're not just selling the app; you're upselling them to a dedicated, private, and scarce resource (the compute itself), which justifies a significant price increase.
              </p>
              <p className="font-semibold text-ink">
                It’s the difference between a first class seat and chartering a private jet.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display font-semibold text-[26px] md:text-[30px] leading-[1.2] text-ink mt-12">The Urgency Play: Scarcity as Your Closing Catalyst</h2>
              <p>
                Here's the opportunity that's never existed before in SaaS sales: genuine, undeniable scarcity.
              </p>
              <p>
                You're not manufacturing urgency with arbitrary quarter-end discounts. You're not pushing false deadlines. The compute shortage is real, measurable, and getting worse.
              </p>
              <p>
                This transforms how you close deals:
              </p>
              <ul className="space-y-4 italic text-ink">
                <li className="border-l-2 border-line pl-4">"We have compute capacity reserved for 50 new enterprise customers this quarter. After that, we join the waitlist with everyone else."</li>
                <li className="border-l-2 border-line pl-4">"Our secured GPU allocation lets us onboard you in 2 weeks. Competitors relying on spot instances? They're quoting 3-6 months."</li>
                <li className="border-l-2 border-line pl-4">"Lock in your pricing now. When our next compute contract renews, costs will reflect the 40% increase in GPU prices."</li>
              </ul>
            </section>

            <section className="space-y-4 mt-12 border-t border-line pt-12">
              <h2 className="font-display font-semibold text-[26px] md:text-[30px] leading-[1.2] text-ink">The Seller's New Role</h2>
              <p>
                This shift reframes the role of the SaaS seller. You're not just selling access to an application anymore. You're the face of a global supply chain of compute.
              </p>
              <p>
                Your credibility will increasingly depend on your ability to articulate this reality:
              </p>
              <ul className="list-none space-y-2">
                <li><span className="text-ink font-semibold">Reliability</span> is a function of resilient compute.</li>
                <li><span className="text-ink font-semibold">User experience</span> is a function of allocated compute.</li>
                <li><span className="text-ink font-semibold">Innovation</span> is a function of secured compute.</li>
              </ul>
              <p>
                The companies that thrive in this new era will be those that treat compute like intellectual property—a core, defendable asset.
              </p>
              <p>
                When you master this narrative, you elevate yourself from feature pitcher to strategic partner. You can make promises that can drive real impact to their business too.
              </p>
              <p className="font-display text-[22px] leading-[1.4] text-ink py-4">
                And the strongest promise you can make to a customer? That you've got enough oil in the ground to power their future.
              </p>
            </section>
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
