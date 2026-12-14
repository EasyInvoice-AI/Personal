import Image from 'next/image';
import Link from 'next/link';
import ScrollRow from '@/components/ScrollRow';
import { Target, Clock, Mic, Captions, ArrowUpRight, DoorOpen, MapPin, Bot, PenLine, Youtube, Headphones, Linkedin } from 'lucide-react';
import { nowCard, proofStats, linkedinFollowers, authorshipLine, xUrl, toolUrls, links, pressCoverage } from '@/content/home';

const btn = 'inline-block rounded-[10px] px-6 py-3.5 font-semibold no-underline';
const btnPrimary = `${btn} btn-glow`;
const btnOutline = `${btn} btn-glow-outline`;
const cardLink = 'no-underline text-inherit';
const h2 = 'font-display font-semibold text-[34px] md:text-[44px] leading-[1.05] text-ink';
const lead = 'text-[17px] text-muted mt-2.5';
const kicker = 'text-[13px] font-semibold text-accent';
// 1264 = the mockup's 1200px content width plus 32px padding each side.
const section = 'max-w-[1264px] mx-auto px-4 md:px-8';
// Links that leave the site open in a new tab.
const newTab = (href) => (href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

// Tools shelf copy from Hasib's mockup update (2026-12-13).
// Store marks from Simple Icons (CC0).
const storeIcon = {
  'App Store': 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  'Google Play': 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z',
};

const appGroups = [
  { title: 'Free resources for sellers', cols: 'md:grid-cols-3', apps: [
    { name: 'Greenfield', href: toolUrls.greenfield, domain: 'greenfield.tools', tag: 'Free', logo: '/assets/redesign/logos/greenfield.webp', tile: true, tint: '#E8F2F1',
      blurb: 'AI skills for AEs: new-logo prospecting, meeting prep, executive briefings and account reviews.' },
    { name: 'Territory News', href: toolUrls.territoryNews, domain: 'territory.news', tag: 'Free', logo: '/assets/redesign/logos/territorynews.webp', tint: '#EBEFEC',
      blurb: 'The Google Alerts alternative for AEs. News on your accounts, filtered to sales signals, in one Monday briefing.' },
    { name: 'CrushQuota', href: toolUrls.crushQuota, domain: 'crushquota.ai', tag: 'Free, no login', logo: '/assets/redesign/logos/crushquota.webp', tint: '#E9F5EC',
      blurb: '520+ copy-paste AI prompts for research, cold email, discovery and negotiation.' },
  ] },
  { title: 'Our mobile studio', cols: 'md:grid-cols-3', apps: [
    { name: 'Bitcoin Canvas', href: toolUrls.bitcoinCanvas, stores: [['App Store', toolUrls.bitcoinCanvasIos], ['Google Play', toolUrls.bitcoinCanvasAndroid]], tag: 'Free on iPhone and Android', logo: '/assets/redesign/logos/bitcoincanvas.webp', tint: '#EDEAF5',
      blurb: 'What moved Bitcoin today, and why, explained by an AI guide named Penny.' },
    { name: 'Rescript Journal', href: toolUrls.rescriptJournal, stores: [['App Store', toolUrls.rescriptIos], ['Google Play', toolUrls.rescriptAndroid]], tag: 'Web and mobile', logo: '/assets/redesign/logos/rescript-cream.webp', tile: '#1C1A1F', tint: '#F4EEEA',
      blurb: 'A private journal for unsent letters, for breakups, grief and the goodbyes you never got to say.' },
    { name: 'Teleprompter', href: toolUrls.teleprompter, stores: [['App Store', toolUrls.teleprompter]], tag: 'Free on iPhone', logo: '/assets/redesign/teleprompter-icon.webp', tint: '#FBF4DE',
      blurb: 'An iPhone camera with your script scrolling right next to the lens, so you read while looking into the camera.' },
  ] },
];

const channels = [
  { id: 'writing', href: '/writing', tag: 'Essays and notes', icon: PenLine, name: 'Writing', blurb: 'What 20 years of quota taught me, one post at a time.', cta: 'Read →' },
  { href: links.youtube, tag: 'Long-form video', icon: Youtube, name: 'YouTube', blurb: 'Founder life, Bangladesh, AI and GTM, plus every launch.', cta: 'Watch →' },
  { href: links.oliAhadEpisode, tag: 'Guest appearances', icon: Headphones, name: 'Podcasts', blurb: 'Long conversations on AI, selling and building from Dhaka.', cta: 'Listen →' },
  { href: links.linkedin, tag: linkedinFollowers, icon: Linkedin, name: 'LinkedIn', blurb: 'Daily takes on AE life. Written by me, not an AI.', cta: 'Follow →' },
];

const topics = [
  ['Life as an AE, and why picking accounts beats closing harder', Target],
  ['Leaving big tech comp to build from scratch', DoorOpen],
  ['AI, startups and talent in Bangladesh', MapPin],
  ['GTM in the age of agents', Bot],
];

const footerCols = [
  { head: 'Read', items: [['Writing', '/writing'], ['Podcasts', '#watch'], ['Press', '#press'], ['Newsletter', '#subscribe']] },
  { head: 'Build', items: [['DeadAccount', toolUrls.deadAccount], ['Territory News', toolUrls.territoryNews], ['Mangosteen Studio', links.studio]] },
  { head: 'Follow', items: [['LinkedIn', links.linkedin], ['YouTube', links.youtube], ['X', xUrl], ['TikTok', links.tiktok]] },
];

// Wave lines from deadaccount.ai's stat plates (WavesBg), static.
function DaWaves({ className = '' }) {
  return (
    <svg viewBox="0 0 1600 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none text-da-cream opacity-[0.05] [mask-image:linear-gradient(90deg,transparent,black_35%,black_70%,transparent)] ${className}`}>
      <g fill="none" stroke="currentColor">
        <path strokeWidth="1.2" d="M0 60 Q40 30,80 60 T160 60 T240 60 T320 60 T400 60 T480 60 T560 60 T640 60 T720 60 T800 60 T880 60 T960 60 T1040 60 T1120 60 T1200 60 T1280 60 T1360 60 T1440 60 T1520 60 T1600 60" />
        <path strokeWidth="0.7" d="M0 90 Q50 65,100 90 T200 90 T300 90 T400 90 T500 90 T600 90 T700 90 T800 90 T900 90 T1000 90 T1100 90 T1200 90 T1300 90 T1400 90 T1500 90 T1600 90" />
        <path strokeWidth="0.4" d="M0 120 Q30 105,60 120 T120 120 T180 120 T240 120 T300 120 T360 120 T420 120 T480 120 T540 120 T600 120 T660 120 T720 120 T780 120 T840 120 T900 120 T960 120 T1020 120 T1080 120 T1140 120 T1200 120 T1260 120 T1320 120 T1380 120 T1440 120 T1500 120 T1560 120 T1620 120" />
      </g>
    </svg>
  );
}

const daKicker = 'text-[13px] font-semibold text-da-brass-light';
const daBtn = 'inline-block text-center rounded-[10px] bg-da-cream text-da-forest font-semibold px-5 py-3 no-underline hover:bg-white';

function Signature({ as: Tag = 'span', className = '' }) {
  return <Tag className={`font-[family-name:var(--font-script)] lowercase text-ink leading-none ${className}`}>yousuf imran</Tag>;
}

export default function Home() {
  return (
    <div className="home bg-page text-body font-sans text-[16px] leading-[1.55] subpixel-antialiased">
      {/* NAV */}
      <div className="border-b border-line">
        <nav aria-label="Main" className={`${section} pt-3.5 lg:py-[18px] grid grid-cols-[1fr_auto] lg:flex items-center gap-x-7`}>
          <a href="#top" className="no-underline lg:mr-auto" aria-label="Yousuf Imran, home"><Signature className="text-[32px] md:text-[40px]" /></a>
          <div className="col-span-2 row-start-2 lg:order-none -mx-4 px-4 md:mx-0 md:px-0 overflow-x-auto [scrollbar-width:none] flex items-center gap-x-6 lg:gap-x-7 whitespace-nowrap text-[15px] py-3 lg:py-0">
            {[['Writing', '/writing'], ['Watch and listen', '#watch'], ['Tools', '#tools'], ['About', '#about'], ['Press', '#press'], ['Speaking', '#speaking']].map(([label, href]) => (
              <a key={href} href={href} className="text-body no-underline hover:text-ink">{label}</a>
            ))}
          </div>
          <a href="#subscribe" className="btn-glow rounded-[10px] px-5 py-2.5 lg:py-[11px] text-[15px] font-semibold no-underline">Subscribe</a>
        </nav>
      </div>

      <main>
        {/* HERO */}
        <section id="top" className={`${section} pt-10 md:pt-16 lg:pt-[72px] pb-16 lg:pb-20 flex flex-col md:flex-row gap-10 lg:gap-14 items-center`}>
          <div className="w-full md:flex-1 min-w-0">
            <p className="text-[15px] font-semibold text-accent mb-[18px]">Seller. Founder. AE evangelist.</p>
            <h1 className="font-display font-bold text-[44px] md:text-[52px] lg:text-[68px] leading-[1.04] tracking-[-0.015em] text-ink">I build what I know.</h1>
            <p className="text-[17px] lg:text-[19px] text-muted mt-5 lg:mt-6 max-w-[520px]">20 years carrying a quota at <mark className="mark">Salesforce</mark> and <mark className="mark">Google Cloud</mark>. Now building the tools I wished I had, and writing down what I learn from the founder seat.</p>
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 mt-8 text-center">
              <Link href="/writing" className={btnPrimary}>Read the latest</Link>
              <a href={links.oliAhadEpisode} {...newTab(links.oliAhadEpisode)} className={btnOutline}>Watch the podcast</a>
            </div>
            <a href="#press" className="mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-2 text-[14px] text-muted underline underline-offset-4 decoration-muted hover:decoration-ink">
              As featured in
              {/* Business Insider 2023 wordmark, public domain, from Wikimedia Commons */}
              <Image src="/assets/redesign/business-insider-logo.svg" alt="Business Insider" width={1365} height={120} className="h-3 w-auto" />
            </a>
          </div>

          <div className="w-full md:flex-1 min-w-0 relative h-[360px] md:h-[460px] lg:h-[560px]">
            {/* Map of a territory: filled dots are live accounts, hollow dashed rings are dead ones */}
            <svg viewBox="0 0 560 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 w-full h-full rounded-[28px] bg-soft">
              <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="var(--color-line)" /></pattern></defs>
              <rect width="560" height="560" fill="url(#grid)" />
              <g fill="none" stroke="var(--color-muted)" strokeOpacity=".4" strokeWidth="2" strokeDasharray="6 8">
                <path d="M30 420 C120 380 150 300 240 290 S380 210 520 120" />
                <path d="M60 120 C140 160 180 120 260 160 S420 300 520 330" />
              </g>
              <g fill="var(--color-accent)"><circle cx="60" cy="120" r="9" /><circle cx="520" cy="120" r="9" /><circle cx="520" cy="330" r="9" /><circle cx="30" cy="420" r="9" /><circle cx="470" cy="470" r="9" /></g>
              <g fill="none" stroke="var(--color-muted)" strokeWidth="2" strokeDasharray="3 3"><circle cx="110" cy="250" r="9" /><circle cx="430" cy="60" r="9" /><circle cx="90" cy="510" r="9" /></g>
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-2 w-[min(344px,66%)] md:w-[min(344px,78%)] aspect-[344/430] rounded-[22px] bg-ink shadow-[14px_14px_0_var(--color-accent)] overflow-hidden">
              <Image src="/assets/redesign/yousuf-podcast.webp" alt="Yousuf Imran speaking on a podcast" fill priority sizes="344px" className="object-cover" />
            </div>
            {/* Titles confirmed by Naimur, 2026-12-14. */}
            <div className="absolute bg-panel border border-line rounded-lg px-2.5 py-1.5 text-[11px] leading-tight shadow-[0_8px_20px_-10px_color-mix(in_srgb,var(--color-ink)_35%,transparent)] left-[6%] top-[9%]"><span className="text-muted">CEO and Chief Account Executive</span><br /><b className="text-ink">DeadAccount</b></div>
            <div className="absolute bg-panel border border-line rounded-lg px-2.5 py-1.5 text-[11px] leading-tight shadow-[0_8px_20px_-10px_color-mix(in_srgb,var(--color-ink)_35%,transparent)] right-[5%] bottom-[10%]"><span className="text-muted">Founder</span><br /><b className="text-ink">Mangosteen Studio</b></div>
          </div>
        </section>

        {/* NOW */}
        <section className={section} aria-labelledby="now-title">
          <div className="da-plate relative overflow-hidden text-da-cream rounded-[24px] md:rounded-[28px] px-6 py-8 md:px-10 md:py-9 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <DaWaves />
            <div className="relative flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="w-10 h-10 rounded-xl bg-da-cream/10 ring-1 ring-da-cream/20 flex items-center justify-center flex-none"><Image src="/assets/redesign/deadaccount-skull-cream.png" alt="DeadAccount" width={165} height={160} className="w-6 h-auto" /></span>
                <span className={`${daKicker} sm:border-l sm:border-da-cream/30 sm:pl-4`}>My flagship product</span>
              </div>
              <h2 id="now-title" className="font-display font-semibold text-[30px] md:text-[38px] leading-[1.1] mt-3">{nowCard.title}</h2>
              <p className="text-[16px] md:text-[17px] text-da-on-forest mt-2.5 max-w-[600px]">Every territory I ever worked had dead accounts hiding in it. DeadAccount researches your whole book and sends a ranked game plan every Monday, with the reason behind each move.</p>
            </div>
            <div className="relative flex flex-col items-stretch md:items-center gap-2.5 flex-none">
              <a href={nowCard.ctaHref} {...newTab(nowCard.ctaHref)} className={daBtn}>{nowCard.ctaLabel}</a>
              <span className="text-[13px] text-da-on-forest text-center">{nowCard.note}</span>
            </div>
          </div>
        </section>

        {/* PRESS */}
        <section id="press" className={`${section} pt-24`}>
          <h2 className={h2}>Press feature</h2>
          <p className={lead}>Coverage of the jump from big tech to building.</p>
          <a href={links.businessInsider} {...newTab(links.businessInsider)} className={`${cardLink} mt-9 bg-panel border border-line rounded-[24px] md:rounded-[28px] overflow-hidden flex flex-col md:flex-row`}>
            <div className="md:w-[44%] flex-none min-w-0 md:min-h-[460px] bg-accent flex items-center justify-center px-6 py-10">
              <div className="w-[300px] max-w-full bg-paper text-newsprint px-4 pt-4 pb-5 -rotate-3 shadow-[18px_18px_0_var(--color-ink),0_24px_40px_-18px_color-mix(in_srgb,var(--color-newsprint)_50%,transparent)]" aria-hidden="true">
                <div className="flex justify-between gap-2 whitespace-nowrap text-[8px] sm:text-[9px] font-semibold tracking-[0.02em] border-b border-newsprint pb-1">
                  <span>Vol. 2026</span><span>As seen in Business Insider</span><span>Founder edition</span>
                </div>
                <p className="font-display font-bold text-[34px] leading-none tracking-[-0.03em] text-center pt-2 pb-1.5 border-b-[3px] border-double border-newsprint">The Feature</p>
                <p className="font-display font-bold text-[19px] leading-[1.12] tracking-[-0.02em] mt-2.5">He walked away from a near-$1M year at Google to build for AEs</p>
                <div className="relative h-[170px] mt-2.5 bg-paper-shade overflow-hidden border border-newsprint">
                  <div className="halftone absolute inset-0" />
                  <Image src="/assets/redesign/yousuf-headshot-cutout.webp" alt="" width={400} height={400} sizes="190px" className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[112%] w-auto max-w-none grayscale contrast-125" />
                </div>
                <p className="text-[8px] italic mt-1">Yousuf Imran, 20 years carrying a quota, now founder of Mangosteen Studio.</p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {[70, 55, 80].map((w) => (
                    <div key={w} className="flex flex-col gap-[3px]">
                      <span className="h-[3px] bg-paper-rule" /><span className="h-[3px] bg-paper-rule" /><span className="h-[3px] bg-paper-rule" /><span className="h-[3px] bg-paper-rule" style={{ width: `${w}%` }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0 p-6 md:p-10 lg:p-12 flex flex-col gap-4 justify-center">
              <Image src="/assets/redesign/business-insider-logo.svg" alt="Business Insider" width={1365} height={120} className="h-4 w-auto self-start" />
              <h3 className="font-display text-[23px] md:text-[26px] lg:text-[32px] font-semibold leading-[1.2] text-body">I left Google after making nearly $1M in a year. Fears about layoffs and missing out on the AI boom gave me the push.</h3>
              <p className="text-[15px] text-muted">By Jacob Zinkula · June 2026</p>
              <p className="text-[17px] text-muted">How a 20-year enterprise seller walked away from a near-$1M year at Google Cloud to start building AI tools for account executives.</p>
              <span className={`${btnPrimary} self-start mt-2`}>Read the story</span>
            </div>
          </a>
          <ScrollRow label="articles" title={<h3 className="font-display text-[24px] font-semibold text-ink">Also covered by</h3>}>
            {pressCoverage.map((c) => (
              <a key={c.url} href={c.url} {...newTab(c.url)} className={`${cardLink} flex-none w-[300px] md:w-[340px] snap-start bg-panel border border-line rounded-[18px] p-6 flex flex-col gap-3 hover:border-ink/30`}>
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display font-bold text-[20px] tracking-[-0.01em] text-ink">{c.outlet}</span>
                  <span className="text-[12px] font-semibold text-muted bg-soft rounded-full px-2.5 py-0.5">{c.region}</span>
                </span>
                <p lang={c.lang} className="text-[16px] leading-[1.45] text-body line-clamp-3">{c.headline}</p>
                <span className="mt-auto flex items-center justify-between text-[13px] text-muted">{c.date}<ArrowUpRight size={16} className="text-ink" aria-hidden="true" /></span>
              </a>
            ))}
          </ScrollRow>
          <div className="mt-5 bg-soft rounded-[20px] px-7 py-6 flex flex-wrap gap-4 items-center justify-between">
            <p className="text-[16px] text-body max-w-[640px]">Writing about AEs, leaving big tech, or AI and startups in Bangladesh? Yousuf is happy to talk.</p>
            <a href={links.booking} {...newTab(links.booking)} className={`${btnOutline} px-[22px] py-3`}>Press inquiries</a>
          </div>
        </section>

        {/* TOOLS */}
        <section id="tools" className={`${section} pt-24`}>
          <h2 className={h2}>Things I&apos;ve shipped</h2>
          <a href={nowCard.ctaHref} {...newTab(nowCard.ctaHref)} className={`${cardLink} da-plate relative overflow-hidden mt-9 text-da-cream rounded-[24px] p-6 md:p-8 flex flex-wrap gap-6 items-center justify-between group`}>
            <DaWaves />
            <div className="relative flex-[1_1_420px] min-w-0">
              <div className="flex items-center gap-4">
                <span className="w-14 h-14 rounded-2xl bg-da-cream/10 ring-1 ring-da-cream/20 flex items-center justify-center flex-none" aria-hidden="true"><Image src="/assets/redesign/deadaccount-skull-cream.png" alt="" width={165} height={160} className="w-8 h-auto" /></span>
                <div>
                  <span className={daKicker}>2026 · Flagship</span>
                  <h3 className="font-display text-[28px] md:text-[30px] font-semibold text-da-cream leading-tight">DeadAccount</h3>
                </div>
              </div>
              <p className="text-[16px] text-da-on-forest mt-3">Agentic account prioritization. Know which accounts are alive before you spend a week on them.</p>
            </div>
            <span className={`${daBtn} relative w-full sm:w-auto group-hover:bg-white`}>{nowCard.ctaLabel}</span>
          </a>
          {appGroups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-[18px] font-semibold text-ink mt-10">{g.title}</h3>
              <div className={`grid grid-cols-1 ${g.cols} gap-5 mt-4`}>
                {g.apps.map((t) => (
                  // The title link stretches over the whole card; store buttons sit above it.
                  <div key={t.name} style={{ backgroundColor: t.tint }} className="relative border border-transparent rounded-[20px] p-[26px] flex flex-col gap-2.5 hover:border-ink">
                    <Image src={t.logo} alt="" width={44} height={44} style={typeof t.tile === 'string' ? { background: t.tile } : undefined} className={`rounded-xl ${t.tile ? 'ring-1 ring-black/5' : ''} ${t.tile === true ? 'bg-white p-1.5' : ''}`} />
                    <span className={kicker}>{t.tag}</span>
                    <h4 className="font-display text-[22px] font-semibold text-ink"><a href={t.href} {...newTab(t.href)} className="no-underline text-inherit after:absolute after:inset-0 after:rounded-[20px]">{t.name}</a></h4>
                    <p className="text-[15px] text-muted">{t.blurb}</p>
                    {t.stores ? (
                      <div className="mt-auto pt-1 flex flex-wrap gap-2 relative z-10">
                        {t.stores.map(([label, url]) => (
                          <a key={label} href={url} {...newTab(url)} aria-label={`${t.name} on ${label}`} title={label} className="no-underline border border-ink/70 text-ink inline-flex items-center justify-center w-9 h-9 rounded-[10px] hover:border-ink hover:bg-ink/5"><svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d={storeIcon[label]} /></svg></a>
                        ))}
                      </div>
                    ) : (
                      <span className="mt-auto inline-flex items-center gap-1 text-[14px] font-semibold text-ink">{t.domain}<ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" /></span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* READ WATCH LISTEN + LATEST */}
        <section id="watch" className="bg-soft mt-24 py-[88px] px-4 md:px-8">
          <div className="max-w-[1200px] mx-auto">
            <h2 className={h2}>Read, watch, listen</h2>
            <p className={lead}>Sales judgment for AEs and honest notes from the founder seat. Free, everywhere.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-9">
              {channels.map((c) => (
                <a key={c.name} id={c.id} href={c.href} {...newTab(c.href)} className={`${cardLink} bg-panel rounded-[18px] p-6 flex flex-col gap-2 scroll-mt-6`}>
                  <span className="w-11 h-11 rounded-xl bg-ink text-page flex items-center justify-center mb-2" aria-hidden="true"><c.icon size={20} strokeWidth={1.75} /></span>
                  <span className={kicker}>{c.tag}</span>
                  <h3 className="font-display text-[22px] font-semibold text-ink">{c.name}</h3>
                  <p className="text-[14px] text-muted">{c.blurb}</p>
                  <span className="mt-auto pt-1 font-semibold text-[14px] text-ink">{c.cta}</span>
                </a>
              ))}
            </div>

            <h3 className="font-display text-[26px] font-semibold text-ink mt-14">Latest</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
              <a href={links.oliAhadEpisode} {...newTab(links.oliAhadEpisode)} className={`${cardLink} md:col-span-2 lg:col-span-1 bg-panel rounded-[18px] overflow-hidden flex flex-col md:flex-row lg:flex-col md:items-center lg:items-stretch`}>
                <div className="aspect-video md:w-1/2 lg:w-full flex-none bg-ink relative flex items-center justify-center">
                  <Image src="/assets/redesign/oli-ahad-episode.webp" alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" />
                  <svg className="relative" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--color-accent)" /><path d="M26 21l18 11-18 11z" fill="var(--color-panel)" /></svg>
                  <span className="absolute right-3 bottom-2.5 bg-black/75 text-white text-[12px] px-2 py-0.5 rounded-md">2:10:08</span>
                </div>
                <div className="px-[22px] pt-5 pb-6 flex flex-col gap-2.5 flex-1 self-stretch">
                  <span className={kicker}>Podcast · with Oli Ahad</span>
                  <h3 className={`font-display text-[21px] font-semibold text-ink leading-[1.2]`}>The truth about AI in Bangladesh</h3>
                  <p className="text-[15px] text-muted">What&apos;s real and what&apos;s fluff in Bangladeshi AI, with one of its first founders.</p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-muted mt-auto">Nov 2026 ·<Mic size={14} strokeWidth={2} aria-hidden="true" /><span className="sr-only">Audio:</span>Bangla, English ·<Captions size={14} strokeWidth={2} aria-hidden="true" /><span className="sr-only">Subtitles:</span>English</span>
                </div>
              </a>
              <Link href="/writing/the-more-i-fail-as-a-founder-the-more-i-realize-how" className={`${cardLink} bg-panel rounded-[18px] overflow-hidden flex flex-col`}>
                <div className="aspect-video flex-none relative bg-ink overflow-hidden" aria-hidden="true"><Image src="/assets/redesign/latest-note.webp" alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" /></div>
                <div className="px-[22px] pt-5 pb-6 flex flex-col gap-2.5 flex-1">
                <span className={kicker}>Note · founder life</span>
                <h3 className={`font-display text-[21px] font-semibold text-ink leading-[1.2]`}>I can&apos;t make feeling certain a requirement for doing the work</h3>
                <p className="text-[15px] text-muted">On planning mode, uncertainty and shipping before you feel ready.</p>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-muted mt-auto">Dec 2026 ·<Clock size={14} strokeWidth={2} aria-hidden="true" />2 min<span className="sr-only"> read</span></span>
                </div>
              </Link>
              <Link href="/writing/top-earning-aes-are-lazy" className={`${cardLink} bg-panel rounded-[18px] overflow-hidden flex flex-col`}>
                <div className="aspect-video flex-none relative bg-ink overflow-hidden" aria-hidden="true"><Image src="/assets/redesign/latest-essay.webp" alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-bottom" /></div>
                <div className="px-[22px] pt-5 pb-6 flex flex-col gap-2.5 flex-1">
                <span className={kicker}>Essay · selling</span>
                <h3 className={`font-display text-[21px] font-semibold text-ink leading-[1.2]`}>Top earning AEs are lazy</h3>
                <p className="text-[15px] text-muted">The best reps close fewer deals. They&apos;re just better at picking where to spend their time.</p>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-muted mt-auto">Essay ·<Clock size={14} strokeWidth={2} aria-hidden="true" />3 min<span className="sr-only"> read</span></span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className={`${section} py-[72px]`} aria-label="Career highlights">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t-2 border-ink pt-8">
            {proofStats.map((s) => (
              <div key={s.value}>
                <p className="font-display text-[44px] md:text-[52px] font-semibold text-accent leading-none">{s.value}</p>
                <p className="text-[15px] text-muted mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className={`${section} pb-20 grid lg:grid-cols-[5fr_6fr] gap-8 lg:gap-14 items-center`}>
          <figure className="min-w-0 w-full max-w-[560px] lg:max-w-none">
            <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden">
              <Image src="/assets/redesign/dhaka-team-warm.webp" alt="The Mangosteen Studio team working together in Dhaka" fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover object-[20%_80%]" />
            </div>
            <figcaption className="text-[14px] text-muted mt-2.5">Late night build session with the team in Dhaka · lighting enhanced with AI</figcaption>
          </figure>
          <div className="min-w-0 flex flex-col gap-4 text-[17px] text-body">
            <h2 className="font-display font-semibold text-[30px] md:text-[38px] leading-[1.1] text-ink mb-1">A seller who decided to build</h2>
            <p>I spent two decades in enterprise sales, carrying quota at Salesforce and then six years at Google Cloud. Greenfield territories, seven-figure expansions, boardroom closes and every brutal Q4 in between.</p>
            <p>In April 2026 I walked away from a nearly million-dollar year to build the tools I always wished I had. Business Insider told that story. This site is the rest of it.</p>
            <p>I&apos;m not a VC-backed founder with a pitch deck and a timeline. I&apos;m a seller building from San Francisco and Dhaka with a small team at Mangosteen Studio, and I don&apos;t know yet if I&apos;ll make it. I&apos;ll write it all down either way.</p>
          </div>
        </section>

        {/* SPEAKING */}
        <section id="speaking" className={section}>
          <div className="bg-panel border border-line rounded-[24px] md:rounded-[28px] p-6 md:p-10 lg:p-12 flex flex-wrap gap-10">
            <div className="flex-[1_1_380px] min-w-0">
              <p className="inline-block bg-soft text-ink text-[14px] font-semibold px-3.5 py-1.5 rounded-full mb-[18px]">In Dhaka for most of December</p>
              <h2 className="font-display font-semibold text-[34px] md:text-[40px] leading-[1.05] text-ink">Speaking and podcasts</h2>
              <p className="text-[17px] text-muted mt-3.5">I love long conversations. If your show, team or event wants an honest take from someone who sold for 20 years and is now building, let&apos;s talk.</p>
              <a href={links.booking} {...newTab(links.booking)} className={`${btnPrimary} mt-6`}>Book a conversation</a>
              <p className="text-[14px] text-muted mt-[18px]">I also take on a few advisory clients for GTM strategy and AE coaching.</p>
            </div>
            <div className="flex-[1_1_380px] min-w-0 flex flex-col gap-3">
              <p className="text-[14px] font-semibold text-muted">Topics</p>
              <ul className="flex flex-col gap-3">
                {topics.map(([t, Icon]) => (
                  <li key={t} className="flex gap-3 items-center px-[18px] py-4 bg-page rounded-[14px]">
                    <span className="w-8 h-8 rounded-lg bg-soft text-ink flex items-center justify-center flex-none" aria-hidden="true"><Icon size={17} strokeWidth={2} /></span>
                    <span className="text-[16px] font-medium">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SUBSCRIBE (UI only, not connected to any email service yet) */}
        <section id="subscribe" className={`${section} py-24`}>
          <div className="bg-accent text-white rounded-[28px] px-6 md:px-12 py-16 flex flex-col items-center text-center gap-3.5">
            <h2 className="font-display font-semibold text-[36px] md:text-[48px] leading-[1.05]">One honest note a week</h2>
            <p className="text-[18px] text-white max-w-[540px]">Sales judgment and founder notes, straight to your inbox. No spam, no AI-written filler.</p>
            {/* A div, not a form: with no handler, Enter would put the email in the URL. */}
            <div role="group" aria-label="Subscribe by email" className="flex flex-wrap gap-2.5 mt-3.5 justify-center w-full max-w-[520px]">
              <label htmlFor="subscribe-email" className="sr-only">Email address</label>
              <input id="subscribe-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className="flex-[1_1_260px] min-w-0 text-[16px] px-5 py-[15px] rounded-[10px] bg-panel text-body placeholder:text-muted" />
              <button type="button" className="bg-page text-ink text-[16px] font-semibold px-[26px] py-[15px] rounded-[10px] cursor-pointer hover:bg-white">Subscribe</button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-line">
        <div className={`${section} pt-10 pb-14 flex flex-wrap gap-8 justify-between`}>
          <div className="flex flex-col gap-2 max-w-[380px]">
            <Signature className="text-[36px]" />
            <p className="text-[15px] text-muted">{authorshipLine}</p>
          </div>
          <div className="flex flex-wrap gap-12 text-[15px]">
            {footerCols.map((col) => (
              <div key={col.head} className="flex flex-col gap-2">
                <b className="text-ink">{col.head}</b>
                {col.items.map(([label, href]) => (
                  <a key={label} href={href} {...newTab(href)} className="text-muted no-underline hover:text-ink">{label}</a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className={`${section} pb-8 text-[13px] text-muted`}>© 2026 Yousuf Imran</p>
      </footer>
    </div>
  );
}
