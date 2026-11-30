// Publications, recognition and media coverage.
// Later this file can be replaced by a Google Sheet so the team can add rows without code.

export type Publication = {
  year: number;
  authors: string;
  title: string;
  venue: string;
  type: "Journal article" | "Book chapter";
  url?: string; // DOI or link
};

export const publications: Publication[] = [
  {
    year: 2026,
    authors: "Yu, B., & Zeng",
    title: "A systematic review of digital storytelling in English language learning and teaching",
    venue: "Educational Studies",
    type: "Journal article",
  },
  {
    year: 2025,
    authors: "Yu, B., & Wang, W.",
    title: "Using digital storytelling to promote language learning, digital skills and digital collaboration among English pre-service teachers",
    venue: "System",
    type: "Journal article",
  },
  {
    year: 2025,
    authors: "Yu, B.",
    title: "Pedagogical insights from multimodal digital story production in English as second language teaching",
    venue: "Springer",
    type: "Book chapter",
  },
  {
    year: 2024,
    authors: "Yu, B., & Wang, W.",
    title: "Transforming English pre-service teachers through a digital adventure",
    venue: "Springer",
    type: "Book chapter",
  },
];

export const recognition = [
  { title: "World's Top 2% Scientists, Stanford University", text: "Featured in the research newsletter \"Building a Smart Future for Sustainability\"." },
  { title: "Caring Teacher Commendation Scheme", text: "Recognition for teaching." },
  { title: "Excellent FE Supervisor", text: "Recognition for supervising student teachers." },
  { title: "Technology-Enhanced Language Learning and Teaching", text: "Community of Practice (CoP) project." },
];

export const research = [
  {
    title: "International students' communication, acculturation and adaptation",
    items: [
      "CGHE seminar: International Education in Hong Kong: Paradoxes in Intercultural Communication, Adaptation and Acculturation Strategies",
      "CGHE seminar: Pull Factors in Choosing a Higher Education Study Abroad Destination After the Massive Global Immobility",
    ],
  },
];

export const media = [
  { outlet: "The Standard", title: "Digital English stories \"can be telling in schools\"", lang: "EN" },
  { outlet: "Dot Dot News, Asia Research News, Lingnan University", title: "Study on digital storytelling and primary students' positive attitudes and values", lang: "EN" },
  { outlet: "Hong Kong China News Agency, 大公文匯, 點新聞, Line Today, Wen Wei Po", title: "Chinese-language coverage of the lab's digital storytelling research", lang: "中文" },
];
