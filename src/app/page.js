'use client';

import Link from 'next/link';
import { ArrowUpRight, Linkedin, Twitter, Music2, Youtube } from 'lucide-react';
import VideoSequencer from '@/components/VideoSequencer';
import AdvisoryForm from '@/components/AdvisoryForm';

export default function Home() {

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* SEQUENTIAL VIDEO BACKGROUND */}
      <VideoSequencer />

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 font-mono text-[15px] md:text-[16px] leading-relaxed text-[#A3A3A3]">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-32 uppercase tracking-widest text-xs text-[#E0E0E0]">
          <h1 className="font-[family-name:var(--font-script)] text-6xl md:text-[90px] lowercase tracking-tight -mb-4 text-white bg-transparent p-0 relative z-10 leading-[0.85]" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.5)' }}>Yousuf Imran</h1>
          <nav className="flex gap-6 mt-12 md:mt-0 items-center">
            <Link href="#about" className="hover:text-[var(--color-brand-green)] transition-colors">About</Link>
            <Link href="#tools" className="hover:text-[var(--color-brand-green)] transition-colors">Tools</Link>
            <Link href="#writing" className="hover:text-[var(--color-brand-green)] transition-colors">Writing</Link>
            <Link href="#studio" className="hover:text-[var(--color-brand-green)] transition-colors">Mangosteen Studio</Link>
            <Link href="#advisory" className="hover:text-[var(--color-brand-green)] transition-colors flex items-center gap-1">
              Advising <ArrowUpRight size={12} strokeWidth={1.5} />
            </Link>
          </nav>
        </header>

        {/* HERO */}
        <section className="mb-32">
          <div className="flex flex-col-reverse md:flex-row justify-between items-start md:items-center gap-12 mb-16">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs mb-12 text-[#E0E0E0] uppercase tracking-widest">
                <div className="w-2 h-2 rounded-full bg-[var(--color-brand-green)] shadow-[0_0_8px_var(--color-brand-green-glow)]"></div>
                Building in public <span className="opacity-50 mx-1">•</span> Open to advising
              </div>
              
              <h2 className="text-5xl md:text-7xl lg:text-[96px] text-white leading-[0.95] font-serif tracking-tight mb-12" style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}>
                I build what I know.
              </h2>
              
              <p className="text-xl md:text-2xl text-[#A3A3A3] italic leading-relaxed max-w-xl mb-12">
                20 years selling technology. Now building the tools I wish I had.
              </p>

              {/* PROFESSIONAL ROLES MOVED TO LEFT */}
              <div className="flex flex-col gap-6 text-[11px] md:text-[12px] uppercase tracking-[0.25em] text-[#E0E0E0] mb-12">
                 <div className="flex items-center gap-3 bg-yellow-400/10 w-fit px-3 py-1 rounded-sm border-l border-yellow-400/40">
                   <div className="w-1.5 h-1.5 bg-[var(--color-brand-green)] rounded-full"></div>
                   Founder of Mangosteen Studio
                 </div>
                 <div className="flex items-center gap-3 bg-yellow-400/10 w-fit px-3 py-1 rounded-sm border-l border-yellow-400/40">
                   <div className="w-1.5 h-1.5 bg-[#606060] rounded-full"></div>
                   A.E. Evangelist
                 </div>
              </div>
              
              <a 
                href="mailto:yousuf@mangosteen.studio" 
                className="inline-block border border-[#4a4a4a] rounded-full px-12 py-5 text-[#E0E0E0] hover:bg-[#3a3a3a] transition-all hover:scale-105 active:scale-95 font-bold uppercase tracking-[0.2em] text-[12px] bg-[#3a3a3a]/20 backdrop-blur-sm"
              >
                Email Me
              </a>
            </div>
            
            <div className="relative shrink-0">
              <div className="absolute -inset-6 border border-dashed border-[#4a4a4a]/30 rounded-lg pointer-events-none -z-10"></div>
              <img 
                src="/avatar_links_sketch.png" 
                alt="Yousuf Imran" 
                className="w-56 h-56 md:w-96 md:h-96 object-cover grayscale opacity-90 border border-[#4a4a4a] bg-[#3a3a3a]/50 shadow-[30px_30px_0px_rgba(0,0,0,0.3)]"
              />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="mb-32" id="about">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">About</h3>
            <div className="h-[1px] flex-1 bg-[#4a4a4a]/30"></div>
          </div>
          <div className="max-w-3xl space-y-8 text-[#C8C8C8] text-lg md:text-xl leading-relaxed">
            <p>
              I spent two decades in enterprise sales — carrying quota at <strong className="text-[#E0E0E0] font-normal">Google Cloud</strong> and <strong className="text-[#E0E0E0] font-normal">Salesforce</strong>, closing over <strong className="text-[#E0E0E0] font-normal">$100M</strong> in deals across AI, cloud, and SaaS. I've lived every stage of the GTM motion from the inside: greenfield territories, seven-figure expansions, boardroom closes, and every brutal Q4 in between.
            </p>
            <p>
              In 2026 I walked away from a million-dollar year to build something I couldn't stop thinking about.
            </p>
            <p>
              I'm not a VC-backed founder with a pitch deck and a timeline. I'm a seller who got tired of waiting for someone else to build the tools that actually help AEs do their jobs — and decided to build them myself.
            </p>
            <p>
              That's <strong className="text-[#E0E0E0] font-normal">Mangosteen Studio</strong>. And this is the journal of how it's going.
            </p>
          </div>
        </section>

        {/* THE STUDIO */}
        <section className="mb-32" id="studio">
           <div className="flex items-center gap-4 mb-8">
             <h3 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">The Studio</h3>
             <div className="h-[1px] flex-1 bg-[#4a4a4a]/30"></div>
           </div>
           <div className="card-border p-8 md:p-12 bg-[#1a1a1a]/85 backdrop-blur-md relative group border-[#555555] shadow-xl">
             <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-6">
               <div>
                 <h4 className="text-xl md:text-2xl text-[#E0E0E0] font-bold">Mangosteen Studio</h4>
                 <p className="text-[10px] text-[#A3A3A3] uppercase tracking-widest mt-2">{`AI product lab for GTM teams and beyond`}</p>
               </div>
               <a href="https://mangosteen.studio" target="_blank" rel="noopener noreferrer" className="text-[10px] md:text-xs border border-[#4a4a4a] rounded px-4 py-2 flex items-center gap-2 hover:bg-[#323232] transition-colors text-[#A3A3A3] bg-[#323232]/30">
                 visit studio <ArrowUpRight size={12} strokeWidth={1.5} />
               </a>
             </div>
             <p className="max-w-3xl text-lg leading-relaxed text-[#C8C8C8]">
               We build at the intersection of go-to-market intelligence, prosumer productivity, and consumer mobile. The philosophy is simple: build what you know, ship it free, grow it into something real. Distribution first. Always.
             </p>
           </div>
        </section>

        {/* FREE TOOLS */}
        <section className="mb-32" id="tools">
           <div className="flex items-center gap-4 mb-8">
             <h3 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">Free Tools</h3>
             <div className="h-[1px] flex-1 bg-[#4a4a4a]/30"></div>
           </div>
           <div className="mb-8 max-w-3xl">
             <p className="text-xl md:text-2xl text-[#E0E0E0] leading-relaxed mb-4">
               Free tools for account executives.
             </p>
             <p className="text-[#B8B8B8] leading-relaxed">
               A few of the products we put into the world early, before the rest of the platform catches up.
             </p>
           </div>
           <div className="grid gap-6 md:grid-cols-3">
             {[
               {
                 name: 'Territory News',
                 url: 'https://territory.news',
                 domain: 'territory.news',
                 label: 'Signals',
                 description: 'A stronger alternative to Google Alerts for AEs. Better signals, smarter timing, cleaner account monitoring.'
               },
               {
                 name: 'Crush Quota',
                 url: 'https://crushquota.ai',
                 domain: 'crushquota.ai',
                 label: 'Prospecting',
                 description: 'A free AE workflow for finding angles, sharpening outreach, and getting to a stronger first message faster.'
               },
               {
                 name: 'Greenfield',
                 url: 'https://greenfield.tools',
                 domain: 'greenfield.tools',
                 label: 'New Logo',
                 description: 'A systematic way to break open greenfield accounts and build a point of view before you ask for the meeting.'
               }
             ].map((tool) => (
               <a
                 key={tool.name}
                 href={tool.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group card-border bg-[#161616]/85 p-6 md:p-7 backdrop-blur-md transition-all hover:border-[#6a6a6a] hover:bg-[#202020]/90 hover:-translate-y-1"
               >
                 <div className="flex items-center justify-between gap-4 mb-6">
                   <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-brand-green)]">
                     {tool.label}
                   </span>
                   <span className="text-[11px] uppercase tracking-widest text-[#7A7A7A] group-hover:text-[#A3A3A3] transition-colors">
                     live
                   </span>
                 </div>
                 <h4 className="text-[#F0F0F0] text-xl font-medium mb-3 group-hover:text-white transition-colors">
                   {tool.name}
                 </h4>
                 <p className="text-[#B8B8B8] leading-relaxed mb-6">
                   {tool.description}
                 </p>
                 <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#8A8A8A]">
                   <span>{tool.domain}</span>
                   <span className="flex items-center gap-2 group-hover:text-[var(--color-brand-green)] transition-colors">
                     visit <ArrowUpRight size={12} strokeWidth={1.25} />
                   </span>
                 </div>
               </a>
             ))}
           </div>
        </section>

        {/* WRITING */}
        <section className="mb-32" id="writing">
           <div className="flex items-center gap-4 mb-8">
             <h3 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">Writing</h3>
             <div className="h-[1px] flex-1 bg-[#4a4a4a]/30"></div>
           </div>
           <div className="flex flex-col border-t border-[#4a4a4a] mb-32">
             {/* [Existing article links preserved...] */}
             <Link href="/writing/compute-is-the-new-oil" className="flex justify-between items-center border-b border-[#4a4a4a] py-8 group">
               <span className="text-[#F0F0F0] group-hover:text-[var(--color-brand-green)] transition-colors text-lg md:text-xl font-medium">The Compute War for SaaS Sales</span>
               <span className="text-[11px] text-[#A3A3A3] tracking-widest flex items-center gap-2 whitespace-nowrap">2025 <ArrowUpRight size={12} strokeWidth={1} /></span>
             </Link>
             <Link href="/writing/purpose" className="flex justify-between items-center border-b border-[#4a4a4a] py-8 group">
               <span className="text-[#F0F0F0] group-hover:text-[var(--color-brand-green)] transition-colors text-lg md:text-xl font-medium">i used to want to be rich</span>
               <span className="text-[11px] text-[#A3A3A3] tracking-widest flex items-center gap-2 whitespace-nowrap">2024 <ArrowUpRight size={12} strokeWidth={1} /></span>
             </Link>
             <Link href="/writing/ae-career-path" className="flex justify-between items-center border-b border-[#4a4a4a] py-8 group">
               <span className="text-[#F0F0F0] group-hover:text-[var(--color-brand-green)] transition-colors text-lg md:text-xl font-medium">it's okay to be an AE your entire career</span>
               <span className="text-[11px] text-[#A3A3A3] tracking-widest flex items-center gap-2 whitespace-nowrap">2024 <ArrowUpRight size={12} strokeWidth={1} /></span>
             </Link>
             <Link href="/writing/top-earning-aes-are-lazy" className="flex justify-between items-center border-b border-[#4a4a4a] py-8 group">
               <span className="text-[#F0F0F0] group-hover:text-[var(--color-brand-green)] transition-colors text-lg md:text-xl font-medium">top earning AEs are lazy</span>
               <span className="text-[11px] text-[#A3A3A3] tracking-widest flex items-center gap-2 whitespace-nowrap">2024 <ArrowUpRight size={12} strokeWidth={1} /></span>
             </Link>
           </div>
        </section>

        {/* ADVISORY */}
        <section className="mb-32" id="advisory">
           <div className="flex items-center gap-4 mb-8">
             <h3 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">Advising</h3>
             <div className="h-[1px] flex-1 bg-[#4a4a4a]/30"></div>
           </div>
           
           <div className="grid md:grid-cols-2 gap-16">
             <div>
               <p className="text-xl md:text-2xl text-[#E0E0E0] leading-relaxed mb-8">
                 Selective startup advisory & AE performance coaching.
               </p>
               <p className="text-[#C0C0C0] mb-8 leading-relaxed">
                 In addition to my role at Mangosteen Studio, I work with startups on an advisory basis, helping them form their go-to-market strategy. I also work with high-performing AEs on a very limited basis to level up their game.
               </p>
               <div className="space-y-4">
                 <div className="flex items-center gap-3 text-[12px] uppercase tracking-widest text-[#A3A3A3]">
                   <span className="w-1 h-1 bg-[#4a4a4a] rounded-full"></span>
                   GTM Strategy Formation
                 </div>
                 <div className="flex items-center gap-3 text-[12px] uppercase tracking-widest text-[#A3A3A3]">
                   <span className="w-1 h-1 bg-[#4a4a4a] rounded-full"></span>
                   AE Performance Coaching
                 </div>
                 <div className="flex items-center gap-3 text-[12px] uppercase tracking-widest text-[#A3A3A3]">
                   <span className="w-1 h-1 bg-[#4a4a4a] rounded-full"></span>
                   Fractional GTM Intelligence
                 </div>
               </div>
             </div>
             
             <div className="bg-[#1a1a1a]/85 border border-[#5a5a5a] p-8 rounded-lg backdrop-blur-md shadow-xl">
               <AdvisoryForm />
             </div>
           </div>
        </section>

        {/* FIND ME */}
        <section className="mb-32">
           <div className="flex items-center gap-4 mb-8">
             <h3 className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">Find Me</h3>
             <div className="h-[1px] flex-1 bg-[#4a4a4a]/30"></div>
           </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "LinkedIn", handle: "/in/yousufimran", url: "https://linkedin.com/in/yousufimran", icon: <Linkedin size={22} />, color: "#0077b5" },
                { name: "X", handle: "@mangosteenceo", url: "https://x.com/mangosteenceo", icon: <Twitter size={22} />, color: "#E0E0E0" },
                { name: "TikTok", handle: "@yousuf_imran", url: "https://tiktok.com/@yousuf_imran", icon: <Music2 size={22} />, color: "#ff0050" },
                { name: "YouTube", handle: "@ConfessionsOfAnAE", url: "https://youtube.com/@ConfessionsOfAnAE", icon: <Youtube size={22} />, color: "#ff0000" }
              ].map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="border border-[#555555] p-8 rounded-xl bg-[#141414]/80 backdrop-blur-md hover:bg-[#252525]/90 hover:scale-[1.03] hover:border-[#707070] transition-all group">
                  <div className="mb-5" style={{ color: social.color }}>{social.icon}</div>
                  <div className="text-[14px] uppercase tracking-widest text-[#A3A3A3] mb-2 group-hover:text-[#E0E0E0] transition-colors font-bold">
                    {social.name}
                  </div>
                  <div className="text-[#E0E0E0] text-[13px] group-hover:text-[var(--color-brand-green)] transition-colors">
                    {social.handle}
                  </div>
                </a>
              ))}
           </div>
        </section>
                {/* FOOTER */}
        <footer className="pt-8 pb-12 flex flex-col md:flex-row justify-between items-center text-[11px] md:text-xs tracking-widest uppercase text-[#606060]">
          <div className="mb-4 md:mb-0">© 2026 Yousuf Imran · mangosteen.studio</div>
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/yousufimran" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-green)] transition-colors">LinkedIn</a>
            <a href="https://x.com/mangosteenceo" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-green)] transition-colors">X</a>
            <a href="https://yousufimran.com/links" className="hover:text-[var(--color-brand-green)] transition-colors">Links</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
