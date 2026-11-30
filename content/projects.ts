// Research projects. Each project gets its own page at /projects/<slug>.

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  grant: string;
  status: "Active" | "Finished";
  summary: string;
  rationale?: string[];
  aims?: string[];
  members?: { name: string; role: string }[];
  implementation?: string[];
  videos?: { title: string; youtubeId: string }[];
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "grf",
    title: "Empowering Students with Holistic Growth Through Digital Storytelling in the English Language Classrooms",
    shortTitle: "Holistic Growth Through Digital Storytelling",
    grant: "UGC General Research Fund (GRF)",
    status: "Active",
    summary:
      "Brings value education into English classrooms through digital storytelling, helping students develop and practise four core values in daily life: empathy, resilience, love and teamwork.",
    rationale: [
      "Responds to the need to build value-based education into the curriculum in a meaningful and sustainable way.",
      "Draws on Hong Kong's value education curriculum framework, which treats positive values, attitudes and behaviours as a key goal for schools.",
      "Builds on the lab's earlier projects and adds AI technologies to support both language and value education, in line with the goal of \"AI Education for All\".",
    ],
    aims: ["Empathy", "Resilience", "Love", "Teamwork"],
    members: [
      { name: "Prof. YU Baohua", role: "Principal Investigator / Project Coordinator" },
      { name: "Prof. Sylvia CHEN", role: "Co-Investigator" },
      { name: "Prof. CHIU Ming Ming", role: "Co-Investigator" },
      { name: "Prof. William HAYWARD", role: "Co-Investigator" },
      { name: "Prof. Christoph A. HAFNER", role: "Co-Investigator" },
      { name: "Prof. Andy GUO", role: "Co-Investigator" },
      { name: "Prof. LAI Chun", role: "Co-Investigator" },
      { name: "Prof. Ronnel Bornasal KING", role: "Co-Investigator" },
      { name: "Prof. Teresa KWONG", role: "Co-Investigator" },
    ],
    links: [
      { label: "News coverage (Dot Dot News, Feb 2026)", url: "https://www.dotdotnews.com/a/202602/25/AP699e6e22e4b0c32d4f69ba05.html" },
      { label: "Empathy teaching resources", url: "https://drive.google.com/drive/folders/1KRdaK-MJDsRVLcbPc0oBrh5Gig94tNDd?usp=drive_link" },
      { label: "Resilience teaching resources", url: "https://drive.google.com/drive/folders/1OmaQR8GvOuoht0LplQ8fPcwJxxPBjN4c?usp=drive_link" },
    ],
  },
  {
    slug: "tdg",
    title: "Enhancing Intercultural Communication and Well-Being Through Team-Based Digital Storytelling in an AI-Supported Learning Environment",
    shortTitle: "Intercultural Communication and Well-Being",
    grant: "Teaching Development Grant (TDG), CityU",
    status: "Active",
    summary:
      "Uses team-based digital storytelling, supported by AI tools, to strengthen students' intercultural communication and well-being.",
  },
  {
    slug: "crac",
    title: "Digital Storytelling in Positive and Life Education",
    shortTitle: "Positive and Life Education",
    grant: "EduHK Central Reserve Allocation (CRAC) Fund",
    status: "Finished",
    summary: "Explored how digital storytelling can support positive education and life education for young learners.",
  },
  {
    slug: "qef",
    title: "Enhancing Students' English Proficiency, Academic Achievement, Critical Thinking & English Learning Motivation Through Digital and Traditional Storytelling",
    shortTitle: "Digital and Traditional Storytelling",
    grant: "HKSAR Government Quality Education Fund (QEF)",
    status: "Finished",
    summary:
      "Supported students' growth in English proficiency, academic achievement, critical thinking and learning motivation, and compared the impact of digital and traditional storytelling on each.",
    aims: ["English Proficiency", "Academic Achievement", "Critical Thinking", "English Learning Motivation"],
    members: [
      { name: "Prof. YU Baohua", role: "Principal Investigator" },
      { name: "Mr. WU Sterling Shaffer", role: "Co-Principal Investigator" },
      { name: "Ms. CHAN Ka Yin", role: "Co-Principal Investigator" },
      { name: "Dr. MAK Wing Wah", role: "Co-Principal Investigator" },
    ],
    implementation: [
      "Training student teachers: Mr. Sterling Wu ran a workshop on choosing a suitable book and recording a read-aloud video, and students learned to use the video production room with LTTC staff.",
      "September to December 2019 at Jockey Club Primary School: eight storytelling sessions on Tuesday and Friday mornings.",
      "A digital storytelling group played storytelling videos in three classes, while a live storytelling group told stories in person in pairs in two classes.",
    ],
    videos: [
      { title: "Project sharing session 1", youtubeId: "T0q5v0qNPcg" },
      { title: "Project sharing session 2", youtubeId: "BLnaazWQnck" },
    ],
    links: [{ label: "Original QEF project website (EdUHK)", url: "https://www.eduhk.hk/ele_storytelling/index.php" }],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
