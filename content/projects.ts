// Projects, as listed on the current Projects page.
// url: where "Explore more" goes. For now these point to the existing project pages.
// Leave url empty to hide the button.

export type Project = {
  title: string;
  grant: string;
  status: "Active" | "Finished";
  image?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Empowering Students with Holistic Growth Through Digital Storytelling in the English Language Classrooms",
    grant: "UGC - General Research Fund (GRF)",
    status: "Active",
    url: "https://digitalstorytellin4.wixsite.com/my-site-2/grf-project",
  },
  {
    title: "Enhancing Intercultural Communication And Well-Being Through Team-Based Digital Storytelling in an AI-Supported Learning Environment",
    grant: "TDG (CityU)",
    status: "Active",
    url: "", // TODO: the current site links this to a GRF page. Waiting for the correct link.
  },
  {
    title: "Digital storytelling in Positive and Life Education",
    grant: "EduHK - Central Reserve Allocation (CRAC) Fund",
    status: "Finished",
    image: "/images/project-crac.jpg",
    url: "", // TODO: the current site links this back to the home page. Waiting for a project page.
  },
  {
    title: "Enhancing Students' English Proficiency, Academic Achievement, Critical Thinking & English Learning Motivation Through Digital and Traditional Storytelling",
    grant: "HKSAR Govt - Quality Education Fund (QEF)",
    status: "Finished",
    image: "/images/project-qef.jpg",
    url: "https://digitalstorytellin4.wixsite.com/my-site-2/qef-project-1",
  },
];
