export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Physical AI & Human — AI-Native Book",
    description: "A premium digital book website on AI-Native Driven Development covering ROS 2, Digital Twins, NVIDIA Isaac, and Vision-Language-Action models. Built with Docusaurus and includes an AI chat assistant.",
    tags: ["Docusaurus", "Next.js", "TypeScript", "AI"],
    liveUrl: "https://ai-native-book-seven.vercel.app/",
    featured: true,
  },
  {
    title: "Day & Night Restaurant",
    description: "A fast food restaurant website for a local eatery in Gambat, Sindh featuring online ordering, full menu, loyalty rewards, and careers section built with Next.js.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://day-and-night-restaurent.vercel.app/",
    featured: true,
  },
  {
    title: "Market Place Ecommerce",
    description: "Hackathon e-commerce marketplace built with Next.js and Sanity CMS, featuring login system and payment integration.",
    tags: ["Next.js", "Sanity", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://qafix.vercel.app/",
    featured: true,
  },
  {
    title: "Blog Website",
    description: "Dynamic blog website with multiple posts and an interactive comment section for readers.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://dynamic-blog-website-five.vercel.app/",
    featured: false,
  },
];
