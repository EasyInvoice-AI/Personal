// Facts and links used on the homepage. Anything marked TODO(confirm) is
// unconfirmed: check it with Yousuf before launch, then delete the marker.

// DeadAccount is live (confirmed by Naimur, 2026-12-14).
export const nowCard = {
  title: "DeadAccount is live for AEs",
  // TODO(confirm): the free-scan link target.
  ctaLabel: "Take the territory scorecard",
  // Yousuf, 2026-12-13: funnel to the free scorecard (for AEs, sales managers, RevOps).
  ctaHref: "https://deadaccount.ai/scorecard",
  // TODO(confirm): deadaccount.ai said "5 accounts free" on 2026-12-09; confirm the offer.
  note: "Your first five accounts are free",
};

// TODO(confirm): every number in this strip.
export const proofStats = [
  { value: "20 yrs", label: "carrying a quota" },
  { value: "$100M+", label: "closed across AI, cloud and SaaS" },
  { value: "6 yrs", label: "selling Google Cloud" },
  { value: "4", label: "tools shipped for AEs" },
];

// TODO(confirm): current LinkedIn follower count.
export const linkedinFollowers = "13.4k followers";

// TODO(confirm): only keep this line if it's true.
export const authorshipLine = "Everything here is written by Yousuf. Not a staffer, not an AI.";

// TODO(confirm): is @mangosteenceo Yousuf's personal X account?
export const xUrl = "https://x.com/mangosteenceo";

// Tool URLs checked 2026-12-09: deadaccount.ai, greenfield.tools and
// crushquota.ai by page title; territory.news from its own repo (it blocks curl).
export const toolUrls = {
  deadAccount: "https://deadaccount.ai",
  territoryNews: "https://territory.news",
  greenfield: "https://greenfield.tools",
  crushQuota: "https://crushquota.ai",
  // Checked live 2026-12-13 by page title.
  bitcoinCanvas: "https://bitcoincanvas.app",
  rescriptJournal: "https://rescriptjournal.com",
  // Store links from each app's own website, checked live 2026-12-14; campaign tagged for this site.
  bitcoinCanvasIos: "https://apps.apple.com/app/id6770856842?pt=127474193&ct=yousufimran&mt=8",
  bitcoinCanvasAndroid: "https://play.google.com/store/apps/details?id=studio.mangosteen.bitcoincanvas&referrer=utm_source%3Dyousufimran.com",
  rescriptIos: "https://apps.apple.com/app/id6760118814?pt=127474193&ct=yousufimran&mt=8",
  rescriptAndroid: "https://play.google.com/store/apps/details?id=studio.mangosteen.rescriptjournal&referrer=utm_source%3Dyousufimran.com",
  // Teleprompter Camera for Video, by Mangosteen Studio, LLC (live, confirmed 2026-12-14).
  teleprompter: "https://apps.apple.com/us/app/teleprompter-camera-for-video/id6836208152",
};

export const links = {
  // Yousuf's booking page (from Naimur, 2026-12-14).
  booking: "https://calendar.app.google/Xi3QeLVmG7SUWWxr7",
  youtube: "https://www.youtube.com/@yousufimran",
  // Oli Ahad episode, found on @yousufimran 2026-12-10 (2:10:08).
  oliAhadEpisode: "https://www.youtube.com/watch?v=EKJFBnNpdt8",
  linkedin: "https://linkedin.com/in/yousufimran",
  tiktok: "https://tiktok.com/@yousuf_imran",
  studio: "https://mangosteen.studio",
  businessInsider:
    "https://www.businessinsider.com/google-employee-made-one-million-explains-why-left-big-tech2026-6",
};

// Other coverage of the Business Insider story: US first, then India (highest authority first), then Taiwan, Bangladesh last.
// URLs resolved from Google News; headlines are the publishers' own, dates are publish dates (checked 2026-12-14).
export const pressCoverage = [
  { outlet: "Entrepreneur", region: "US", date: "July 2026", url: "https://www.entrepreneur.com/business-news/google-paid-him-986000-in-a-single-year-heres-why-he-still-left",
    headline: "Google Paid Him $986,000 in a Single Year. Here's Why He Still Left: 'Life-Changing Money'" },
  { outlet: "The Times of India", region: "India", date: "June 2026", url: "https://timesofindia.indiatimes.com/world/us/meet-yousuf-imran-google-executive-who-walked-away-from-1-million-salary-over-fears-about-ai-and-job-security/articleshow/132073164.cms",
    headline: "Meet Yousuf Imran, Google executive who walked away from $1 million salary over fears about AI and job security" },
  { outlet: "NDTV", region: "India", date: "June 2026", url: "https://www.ndtv.com/offbeat/from-bangladesh-to-silicon-valley-techie-quits-rs-9-4-crore-google-job-to-launch-his-own-ai-start-up-11706171",
    headline: "Techie Quits Rs 9.4 Crore Google Job To Launch His Own AI Start-Up" },
  { outlet: "Hindustan Times", region: "India", date: "June 2026", url: "https://www.hindustantimes.com/trending/us/man-quits-google-after-making-nearly-1-million-in-a-year-says-i-felt-fomo-around-ai-boom-101782740812940.html",
    headline: "Man quits Google after making nearly $1 million in a year, says 'I felt FOMO around AI boom'" },
  { outlet: "Mint", region: "India", date: "June 2026", url: "https://www.livemint.com/news/trends/google-employee-earning-nearly-1-million-a-year-quits-says-i-felt-some-fomo-11782750463841.html",
    headline: "Google employee Yousuf Imran, earning nearly ₹9.4 crore resigns, says 'I felt some FOMO...'" },
  { outlet: "Moneycontrol", region: "India", date: "June 2026", url: "https://www.moneycontrol.com/news/trends/former-google-employee-quits-rs-9-3-crore-job-says-ai-is-giving-people-opportunities-13961733.html",
    headline: "Former Google employee quits Rs 9.3 crore job, says 'AI is giving people more opportunities'" },
  { outlet: "CNBC TV18", region: "India", date: "June 2026", url: "https://www.cnbctv18.com/technology/ex-google-employee-says-ai-boom-inspired-him-to-quit-9-3-crore-job-and-build-his-own-company-19934737.htm",
    headline: "Ex-Google employee says AI boom inspired him to quit ₹9.3 crore job and build his own company" },
  { outlet: "Firstpost", region: "India", date: "June 2026", url: "https://www.firstpost.com/explainers/why-yousuf-imran-a-41-year-old-techie-quit-a-rs-9-3-crore-google-job-14027779.html",
    headline: "Why Yousuf Imran, a 41-year-old techie, quit a Rs 9.3 crore Google job" },
  { outlet: "News18", region: "India", date: "June 2026", url: "https://www.news18.com/viral/ex-google-employee-quits-rs-9-3-crore-job-says-i-felt-fomo-around-ai-boom-ws-l-10181381.html",
    headline: "Ex-Google Employee Quits Rs 9.3 Crore Job, Says 'I Felt FOMO Around AI Boom'" },
  { outlet: "Liberty Times", region: "Taiwan", date: "June 2026", lang: "zh-Hant", url: "https://ec.ltn.com.tw/article/breakingnews/5487271",
    headline: "放棄年收3000萬Google工作不後悔 他親曝背後原因「更值錢」" },
  { outlet: "Daily Inqilab", region: "Bangladesh", date: "June 2026", lang: "bn", url: "https://dailyinqilab.com/international/news/910684",
    headline: "কেন গুগলের ১২ কোটি টাকার লোভনীয় চাকরি ছাড়লেন বাংলাদেশি বংশোদ্ভূত ইউসুফ ইমরান" },
];
