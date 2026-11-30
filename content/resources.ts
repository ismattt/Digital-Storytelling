// Self-learning story resources shown on the Resources page.

export type Resource = {
  title: string;
  value: "Empathy" | "Resilience" | "Love" | "Teamwork";
  summary: string;
  lesson: string;
  url: string;
};

export const resources: Resource[] = [
  {
    title: "Bloom",
    value: "Empathy",
    summary:
      "An old man's flower stops blooming after he sends away the girl who visited it every day. Watering it and talking about himself doesn't help. When the girl shows him how to praise the flower and care for it, he starts to focus on its needs, and it blooms again.",
    lesson: "Kind words and thoughtful actions help others feel valued.",
    url: "https://sites.google.com/view/blooms1",
  },
  {
    title: "The Fix-It Man",
    value: "Resilience",
    summary:
      "After her mother dies, a young girl and her father learn to live as a family of two. She believes her dad can fix anything. Together they slowly rebuild their lives, and mending her broken teddy bear helps them begin to heal.",
    lesson: "Hope, love and support help us through hard times.",
    url: "https://sites.google.com/view/thefixitman/home",
  },
  {
    title: "Ella & Mrs Gooseberry",
    value: "Love",
    summary:
      "Ella discovers that Mrs Gooseberry has been lonely since losing her love. Ella gives her a kitten, which brings her happiness and company.",
    lesson: "Love and kindness can heal loneliness.",
    url: "https://sites.google.com/view/ella-and-mrs-gooseberry",
  },
  {
    title: "Sky Private Eye",
    value: "Teamwork",
    summary:
      "At the Prince's fancy-dress ball, the best-costume winner vanishes and leaves behind a sparkly slipper. Sky Private Eye and her dog Snuffle use detective gadgets and clever thinking to track down the winner.",
    lesson: "Working together and sharing ideas helps solve problems.",
    url: "https://sites.google.com/view/skyprivateeye/home",
  },
];
