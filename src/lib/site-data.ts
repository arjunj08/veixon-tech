import {
  Code2,
  Palette,
  Gauge,
  Boxes,
  Users,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";

export type Product = {
  name: string;
  badge: string;
  description: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    name: "VEIXON DECISIONS",
    badge: "Upcoming Product",
    description: "AI business intelligence for SMBs.",
  },
  {
    name: "VEIXON CO-FOUNDER",
    badge: "Development",
    description: "AI co-founder to build and scale ventures.",
    featured: true,
  },
  {
    name: "DAYZERO FOUNDARY",
    badge: "Launching Soon",
    description: "Launchpad to turn ideas into products from day zero.",
  },
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Custom Development",
    description:
      "Tailored software engineered around your business — scalable, secure, built to last.",
    icon: Code2,
  },
  {
    title: "UI/UX Design",
    description:
      "Human-centered interfaces that feel effortless, from research to pixel-perfect delivery.",
    icon: Palette,
  },
  {
    title: "Performance Optimization",
    description:
      "Make it fast everywhere — profiling, tuning, and core-web-vitals wins users feel.",
    icon: Gauge,
  },
  {
    title: "System Integration",
    description:
      "Connect your tools and data into one seamless, reliable system that just works.",
    icon: Boxes,
  },
  {
    title: "Team Augmentation",
    description:
      "Plug elite engineers and designers into your team to ship faster, without the hiring overhead.",
    icon: Users,
  },
  {
    title: "Consulting",
    description:
      "Strategic technology guidance to de-risk decisions and accelerate your roadmap.",
    icon: Lightbulb,
  },
];

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  linkedin?: string;
  email?: string;
};

export const founders: TeamMember[] = [
  {
    name: "Abhinav Rishi",
    role: "Founder, CEO",
    image: "/team/Abhinav.png",
    linkedin: "https://www.linkedin.com/in/abhinavrishisaka/",
    email: "abhinavrishisaka@gmail.com",
  },
  {
    name: "V S Sai Siddardh",
    role: "Co-founder, Director",
    image: "/team/siddardha.png",
    linkedin: "https://www.linkedin.com/in/sai-siddhardh-vanguri-271a183ab/",
  },
  {
    name: "Shlok Karn",
    role: "Co-founder, CTO",
    image: "/team/shlok.jpeg",
    linkedin: "https://www.linkedin.com/in/shlok-karn-809993360/",
  },
];

export const team: TeamMember[] = [
  {
    name: "Suhas",
    role: "Team",
    image: "/team/suhas.png",
    linkedin: "https://www.linkedin.com/in/bhagavathula-venkata-suhas-2b5129333/",
  },
  {
    name: "Shabnam Nisha",
    role: "Team",
    image: "/team/Shabnam.jpeg",
    linkedin: "https://www.linkedin.com/in/shabnam-nisha-76259a241/",
  },
  {
    name: "Sreeshith",
    role: "Team",
    image: "/team/sreeshith.png",
    linkedin: "https://www.linkedin.com/in/sreeshith-t-780235326/",
  },
  {
    name: "C. Taran Teja",
    role: "Team",
    image: "/team/taran.jpeg",
    linkedin: "https://www.linkedin.com/in/taranteja-chandragiri-5155ba335/",
  },
  {
    name: "Shivani",
    role: "Team",
    image: "/team/shivani.jpeg",
    linkedin: "https://www.linkedin.com/in/shivani-mamidala-47996632a/",
  },
  {
    name: "Arjun J",
    role: "Team",
    image: "/team/ARJUN.png",
    linkedin: "https://www.linkedin.com/in/arjunj08/",
  },
  { name: "Navya", role: "Team", image: "/team/NAVYA.jpeg" },
];

export const contact = {
  phone: "9618587055",
  email: "abhinavrishisaka@gmail.com",
  location: "Hyderabad, Telangana, India",
  companyLinkedin: "https://www.linkedin.com/company/veixon-tech/",
};

export const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Founders", href: "#founders" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];
