// Self-Learning Resources, word for word from the current Resources page.

export type Resource = {
  title: string;
  value: string;
  summary: string;
  lesson: string;
  url: string;
  image?: string; // cover image, e.g. "/images/bloom.jpg"
};

export const resources: Resource[] = [
  {
    title: "Bloom",
    image: "/images/cover-bloom.jpg",
    value: "Empathy",
    summary:
      "An old man’s flower stops blooming after he sends away a little girl who visited it daily with kindness. Watering it and talking about himself does not help. When the girl encourages him to praise the flower and express his care, he begins focusing on its needs. The flower blooms again, bringing him joy and love.",
    lesson: "The story teaches empathy, showing how kind words and thoughtful actions help others feel valued and supported.",
    url: "https://sites.google.com/view/blooms1",
  },
  {
    title: "The Fix-It Man",
    image: "/images/cover-fix-it-man.jpg",
    value: "Resilience",
    summary:
      "After her mother’s death, a young girl and her father struggle to adjust to life as a family of two. Believing her father can fix anything, she finds comfort in his strength and love. Together, they support one another and slowly rebuild their lives. When they repair her broken teddy bear, they also begin to heal their broken hearts.",
    lesson: "The story teaches resilience, showing that difficult times can be overcome through hope, love, and mutual support.",
    url: "https://sites.google.com/view/thefixitman/home",
  },
  {
    title: "Ella & Mrs Gooseberry",
    image: "/images/cover-ella.jpg",
    value: "Love",
    summary:
      "Ella discovers that Mrs. Gooseberry feels lonely after losing her love. Wanting to help, Ella learns what love means and gives Mrs. Gooseberry a kitten. The thoughtful gift brings her happiness and companionship, showing Ella that kindness and love can brighten someone’s life.",
    lesson: "The story teaches that love, kindness, and companionship can heal loneliness and bring happiness to others.",
    url: "https://sites.google.com/view/ella-and-mrs-gooseberry",
  },
  {
    title: "SKY Private EYE",
    image: "/images/cover-sky-private-eye.jpg",
    value: "Teamwork",
    summary:
      "At the Prince’s fancy-dress ball, the winner of the best costume competition mysteriously disappears, leaving only a sparkly slipper behind. Sky Private Eye and her dog, Snuffle, investigate the clues, using detective gadgets and clever ideas to discover the mystery winner, Cinderella.",
    lesson: "The story teaches that teamwork, cooperation, and sharing ideas help solve problems and achieve success.",
    url: "https://sites.google.com/view/skyprivateeye/home",
  },
];
