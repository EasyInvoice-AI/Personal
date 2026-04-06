'use client';

import Link from 'next/link';
import { ArrowUpRight, Youtube, Mail, Linkedin, Twitter, Globe, Music2 } from 'lucide-react';

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-[#323232] text-[#A3A3A3] font-mono text-[13px] leading-relaxed selection:bg-[#00ff00] selection:text-black flex flex-col items-center">
      <div className="w-full max-w-md px-6 py-12 md:py-20 flex flex-col items-center">
        
        {/* AVATAR */}
        <div className="relative mb-8 w-24 h-24 rounded-full overflow-hidden border border-[#4a4a4a] bg-[#3a3a3a]">
          <img 
            src="/avatar_links_sketch.png" 
            alt="Yousuf Imran" 
            className="w-full h-full object-cover grayscale opacity-90"
          />
        </div>

        <h1 className="text-xl text-[#E0E0E0] font-serif mb-2 tracking-tight">Yousuf Imran</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] mb-12 text-[#606060]">Founder, Mangosteen Studio</p>

        {/* NEWSLETTER PREVIEW */}
        <div className="w-full mb-12 p-6 border border-[#4a4a4a] bg-[#3a3a3a]/50 rounded-xl">
           <h2 className="text-xs text-[#E0E0E0] uppercase tracking-widest mb-4 flex items-center gap-2">
             <Mail size={12} className="text-[var(--color-brand-green)]" /> 
             Confessions of an AE
           </h2>
           <p className="text-[11px] mb-6 opacity-70">The honest reality of carrying quota and building products. Join 2k+ readers.</p>
           <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
             <input 
               type="email" 
               placeholder="email@example.com"
               className="flex-1 bg-[#323232] border border-[#4a4a4a] rounded px-3 py-2 text-[11px] focus:outline-none focus:border-[var(--color-brand-green)] transition-colors"
             />
             <button className="bg-[#4a4a4a] hover:bg-[#5a5a5a] text-[#E0E0E0] px-4 py-2 rounded text-[11px] transition-colors font-bold">
               Join
             </button>
           </form>
        </div>

        {/* LINKS */}
        <div className="w-full space-y-4">
          <a 
            href="https://tiktok.com/@yousuf_imran" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full p-4 border border-[#4a4a4a] bg-[#3a3a3a] hover:bg-[#454545] transition-all rounded-lg group"
          >
            <div className="flex items-center gap-3">
              <Music2 size={16} />
              <span className="text-[#E0E0E0]">TikTok</span>
            </div>
            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a 
            href="https://x.com/mangosteenceo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full p-4 border border-[#4a4a4a] bg-[#3a3a3a] hover:bg-[#454545] transition-all rounded-lg group"
          >
            <div className="flex items-center gap-3">
              <Twitter size={16} />
              <span className="text-[#E0E0E0]">X / Twitter</span>
            </div>
            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a 
            href="https://linkedin.com/in/yousufimran" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full p-4 border border-[#4a4a4a] bg-[#3a3a3a] hover:bg-[#454545] transition-all rounded-lg group"
          >
            <div className="flex items-center gap-3">
              <Linkedin size={16} />
              <span className="text-[#E0E0E0]">LinkedIn</span>
            </div>
            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a 
            href="https://youtube.com/@ConfessionsOfAnAE" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full p-4 border border-[#4a4a4a] bg-[#3a3a3a] hover:bg-[#454545] transition-all rounded-lg group"
          >
            <div className="flex items-center gap-3">
              <Youtube size={16} />
              <span className="text-[#E0E0E0]">YouTube</span>
            </div>
            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a 
            href="https://mangosteen.studio" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full p-4 border border-[#4a4a4a] bg-[#3a3a3a] hover:bg-[#454545] transition-all rounded-lg group"
          >
            <div className="flex items-center gap-3">
              <Globe size={16} />
              <span className="text-[#E0E0E0]">Mangosteen Studio</span>
            </div>
            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* WRITING QUICK LINKS */}
        <div className="w-full mt-12">
          <h3 className="text-[10px] uppercase tracking-[0.2em] mb-4 text-[#606060] text-center italic">Recent Writing</h3>
          <div className="space-y-3">
            <Link href="/writing/compute-is-the-new-oil" className="block p-4 border border-dashed border-[#4a4a4a] hover:border-[#E0E0E0] transition-colors rounded-lg">
              <p className="text-[#E0E0E0] text-xs">Why Every SaaS Seller Must Understand that Compute is the New Oil</p>
            </Link>
            <Link href="/writing/purpose" className="block p-4 border border-dashed border-[#4a4a4a] hover:border-[#E0E0E0] transition-colors rounded-lg">
              <p className="text-[#E0E0E0] text-xs">i used to want to be rich</p>
            </Link>
            <Link href="/writing/ae-career-path" className="block p-4 border border-dashed border-[#4a4a4a] hover:border-[#E0E0E0] transition-colors rounded-lg">
              <p className="text-[#E0E0E0] text-xs">it's okay to be an AE your entire career</p>
            </Link>
            <Link href="/writing/top-earning-aes-are-lazy" className="block p-4 border border-dashed border-[#4a4a4a] hover:border-[#E0E0E0] transition-colors rounded-lg">
              <p className="text-[#E0E0E0] text-xs">top earning AEs are lazy</p>
            </Link>
          </div>
        </div>

        <footer className="mt-20">
          <Link href="/" className="text-[10px] uppercase tracking-widest text-[#606060] hover:text-[#E0E0E0] transition-colors">
            yousufimran.com
          </Link>
        </footer>
      </div>
    </div>
  );
}
