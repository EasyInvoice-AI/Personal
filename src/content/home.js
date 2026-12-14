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
