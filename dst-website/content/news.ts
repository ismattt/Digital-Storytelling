// News and events. Newest first.

export type NewsItem = { title: string; source: string; date?: string; url: string };
export type EventItem = { title: string; date: string; time?: string; place?: string };

export const news: NewsItem[] = [
  {
    title: "CityUHK EN Workshop Explores GenAI-Powered Digital Storytelling for Holistic Student and Character Development",
    source: "CityUHK Department of English",
    url: "https://digitalstorytellin4.wixsite.com/my-site-3",
  },
  {
    title: "探索AIGC赋能青少年数字品格培育的区域实践路径",
    source: "WeChat",
    url: "https://mp.weixin.qq.com/s/3HqQT2_JtbjFZtbeR5Nutw",
  },
  {
    title: "GRF project on digital storytelling and holistic growth",
    source: "Dot Dot News",
    date: "Feb 2026",
    url: "https://www.dotdotnews.com/a/202602/25/AP699e6e22e4b0c32d4f69ba05.html",
  },
];

export const events: EventItem[] = [
  { title: "GRF Training Workshop (Hong Kong)", date: "27 Aug 2026", time: "2:00 – 4:30 PM", place: "Hong Kong" },
  { title: "GRF Training Workshop (Shenzhen)", date: "26 Aug 2026", time: "10:00 AM – 12:00 PM", place: "Shenzhen" },
  { title: "GRF Project: Digital Storytelling Briefing", date: "16 Jun 2026", time: "4:30 PM" },
];
