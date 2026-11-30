// Team members. To add a person, copy one block and change the details.
// photo: put the image in /public/team/ and write e.g. "/team/yu-baohua.jpg". Leave empty to show initials.

export type Person = {
  name: string;
  title: string; // academic title or role
  role: string; // role in the lab or project
  group: "director" | "members" | "investigators";
  focus?: string[]; // research focus tags
  bio?: string;
  profileUrl?: string;
  photo?: string;
};

export const team: Person[] = [
  {
    name: "Prof. YU Baohua",
    title: "Associate Professor, Department of English, CityU",
    role: "Lab Director · Principal Investigator",
    group: "director",
    focus: ["Digital storytelling", "Language education", "Value education", "Intercultural communication"],
    bio: "Prof. Yu leads the Digital Storytelling Lab and oversees its research projects. She has been recognised among Stanford University's World's Top 2% Scientists, and her teaching has received the Caring Teacher Commendation and Excellent FE Supervisor awards.",
    profileUrl: "", // TODO: add CityU Scholars link
  },
  {
    name: "Dr. WANG Wanqing (Sienna)",
    title: "Title to confirm",
    role: "Lab Member",
    group: "members",
    focus: ["Digital storytelling", "Pre-service teacher education"],
  },
  {
    name: "YANG Xia (Anna)",
    title: "Title to confirm",
    role: "Lab Member",
    group: "members",
  },
  { name: "Prof. Sylvia CHEN", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. CHIU Ming Ming", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. William HAYWARD", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. Christoph A. HAFNER", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. Andy GUO", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. LAI Chun", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. Ronnel Bornasal KING", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
  { name: "Prof. Teresa KWONG", title: "", role: "Co-Investigator, GRF Project", group: "investigators" },
];

// Milestones shown on the About page timeline (oldest first).
export const milestones = [
  { date: "Sep–Dec 2019", title: "QEF storytelling project in schools", text: "Eight storytelling sessions at Jockey Club Primary School comparing digital and live storytelling." },
  { date: "Completed", title: "Digital Storytelling in Positive and Life Education", text: "EduHK Central Reserve Allocation (CRAC) Fund project. Date to confirm." },
  { date: "2024", title: "Springer chapter on pre-service teachers", text: "\"Transforming English pre-service teachers through a digital adventure\" (Yu & Wang)." },
  { date: "2025", title: "Article in System", text: "Digital storytelling for language learning, digital skills and collaboration among pre-service teachers." },
  { date: "Feb 2026", title: "GRF project featured in the news", text: "Dot Dot News covers the GRF project on digital storytelling and holistic growth." },
  { date: "Jun 2026", title: "GRF project briefing", text: "Digital storytelling briefing for partner schools." },
  { date: "Aug 2026", title: "GRF training workshops", text: "Teacher training workshops in Shenzhen (26 Aug) and Hong Kong (27 Aug)." },
  { date: "Next", title: "New website and research AI assistant", text: "A faster, ad-free site with an AI assistant grounded in the lab's own research." },
];
