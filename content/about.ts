// Research, outputs, teaching and knowledge transfer from the current About us page.
// Links come from the team's list. Lines marked CHECK use the same link as another item
// and should be confirmed with the team.

export type LinkItem = { label: string; url: string };

export const research = [
  {
    title: "International Students' Communication, Acculturation and Adaptation",
    links: [
      { label: "CGHE Seminar 1", url: "https://www.researchcghe.org/events/international-education-in-hong-kong-paradoxes-in-intercultural-communication-adaptation-and-acculturation-strategies/" },
      { label: "CGHE Video 1", url: "https://www.youtube.com/watch?v=VaYe2CqWWq0" },
      { label: "CGHE Seminar 2", url: "https://www.researchcghe.org/events/pull-factors-in-choosing-a-higher-education-study-abroad-destination-after-the-massive-global-immobility-a-re-examination-from-chinese-perspectives/" },
      { label: "CGHE Video 2", url: "https://youtu.be/YKomXmrrokQ" },
    ],
  },
  {
    title: "World's Top 2% Scientists, Stanford University",
    links: [
      { label: "Building a Smart Future for Sustainability - Research and Innovation Newsletter", url: "https://issuu.com/orkt/docs/research_and_impact_newsletter_issue_11_issuu/4?fr=xKAE9_zU1NQ" },
    ],
  },
];

export type Output = {
  year: number;
  authors: string;
  title: string;
  source: string;
  type: "Journal article" | "Book chapter";
  url?: string;
  image?: string;
};

export const outputs: Output[] = [
  {
    year: 2026,
    authors: "Yu & Zeng",
    title: "A systematic review of digital storytelling in English language learning and teaching",
    source: "Educational Studies, 1–28",
    type: "Journal article",
    url: "https://www.tandfonline.com/doi/full/10.1080/03055698.2026.2648654",
    image: "/images/pub-educational-studies-2026.jpg",
  },
  {
    year: 2025,
    authors: "Yu & Wang",
    title: "Using digital storytelling to promote language learning, digital skills and digital collaboration among English pre-service teachers",
    source: "System, 129, 103577",
    type: "Journal article",
    url: "https://doi.org/10.1016/j.system.2024.103577",
    image: "/images/pub-system-2025.jpg",
  },
  {
    year: 2025,
    authors: "Yu",
    title: "Pedagogical Insights from Multimodal Digital Story Production in English as Second Language Teaching",
    source: "In Re-envisioning English-medium Instruction in K-12 Schools (Springer Nature)",
    type: "Book chapter",
    image: "/images/book-reenvisioning-emi.jpg",
  },
  {
    year: 2024,
    authors: "Yu & Wang",
    title: "Transforming English pre-service teachers through a digital adventure",
    source: "In Technology and English Language Teaching in a Changing World (Springer)",
    type: "Book chapter",
    image: "/images/book-technology-elt.jpg",
  },
];

const cghe1 = "https://www.researchcghe.org/events/international-education-in-hong-kong-paradoxes-in-intercultural-communication-adaptation-and-acculturation-strategies/";

export const teaching: { title: string; links: LinkItem[] }[] = [
  { title: "Caring Teacher Commendation Scheme", links: [{ label: "Award Information", url: cghe1 }] }, // CHECK link
  {
    title: "Excellent FE Supervisor",
    links: [
      { label: "Sharing", url: cghe1 }, // CHECK link
      { label: "Newsletter", url: cghe1 }, // CHECK link
    ],
  },
  { title: "Technology-Enhanced Language Learning and Teaching", links: [{ label: "A Community of Practice (CoP) Project", url: cghe1 }] }, // CHECK link
];

export const knowledgeTransfer: { title: string; links: LinkItem[] }[] = [
  {
    title: "Digital English stories 'can be telling in schools'",
    links: [{ label: "The Standard", url: "https://www.thestandard.com.hk/news/article/58845/Digital-English-stories-can-be-telling-in-schools" }],
  },
  {
    title: "Hong Kong Lingnan University study finds digital storytelling enhances positive attitudes and values of primary students",
    links: [
      { label: "Dot Dot News English", url: "https://english.dotdotnews.com/a/202312/17/AP657e7538e4b07371379b28d1.html" },
      { label: "Asia Research News", url: "https://www.asiaresearchnews.com/content/hong-kong-lingnan-university-study-finds-digital-storytelling-enhances-positive-attitudes" },
      { label: "Lingnan University", url: "https://www.ln.edu.hk/cht/news/press-releases/20231217/lingnan-university-study-finds-digital-storytelling-enhances-positive-attitudes-and-values-of-primary-students" },
    ],
  },
  {
    title: "港嶺大研究發現課程中引數位說故事助提升學生正面態度",
    links: [
      { label: "Hong Kong China News Agency", url: "https://www.ln.edu.hk/cht/news/press-releases/20231217/lingnan-university-study-finds-digital-storytelling-enhances-positive-attitudes-and-values-of-primary-students" },
    ],
  },
  {
    title: "嶺大研究：課程引入數位說故事有助培養學生正向價值觀",
    links: [
      { label: "大公文匯", url: "https://www.tkww.hk/a/202312/17/AP657e91c1e4b05c88581327e4.html" },
      { label: "點新聞", url: "https://www.tkww.hk/a/202312/17/AP657e91c1e4b05c88581327e4.html" },
    ],
  },
  {
    title: "嶺大揭數位說故事 提升學生英語水平",
    links: [{ label: "Line Today", url: "https://today.line.me/hk_sunset.html" }], // CHECK: general Line page, not the article
  },
  {
    title: "嶺大創數位故事法 助學童樹立正面價值觀",
    links: [{ label: "Wen Wei Po Facebook", url: "https://today.line.me/hk_sunset.html" }], // CHECK: same as Line Today
  },
];
