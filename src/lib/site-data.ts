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
  badgeTone: "cyan" | "indigo" | "purple";
  description: string;
  beamColor: string;
};

export const products: Product[] = [
  {
    name: "VEIXON DECISIONS",
    badge: "Upcoming Product",
    badgeTone: "cyan",
    description:
      "An AI-powered business intelligence platform built for SMBs — turn scattered data into clear, confident decisions.",
    beamColor: "#22d3ee",
  },
  {
    name: "VEIXON CO-FOUNDER",
    badge: "Development",
    badgeTone: "indigo",
    description:
      "Your AI co-founder platform to build and scale ventures — ideation, execution, and growth, always on.",
    beamColor: "#6366f1",
  },
  {
    name: "DAYZERO FOUNDARY",
    badge: "Launching Soon",
    badgeTone: "purple",
    description:
      "A launchpad to turn ideas into products from day zero — go from concept to shipped, fast.",
    beamColor: "#a855f7",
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
      "Tailored software engineered around your business — scalable, secure, and built to last.",
    icon: Code2,
  },
  {
    title: "UI/UX Design",
    description:
      "Human-centered interfaces that feel effortless and convert, from research to pixel-perfect delivery.",
    icon: Palette,
  },
  {
    title: "Performance Optimization",
    description:
      "Make it fast everywhere — profiling, tuning, and core-web-vitals wins that users feel.",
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
      "Plug elite engineers and designers into your team to ship faster without the hiring overhead.",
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
};

export const team: TeamMember[] = [
  { name: "Abhinav Rishi", role: "Founder / CEO", image: "/team/Abhinav.png" },
  { name: "V S Sai Siddardh", role: "Co-founder / Director", image: "/team/siddardha.png" },
  { name: "Shlok Karn", role: "Co-founder / CTO", image: "/team/shlok.jpeg" },
  { name: "Suhas", role: "Team", image: "/team/suhas.png" },
  { name: "C. Taran Teja", role: "Team", image: "/team/taran.jpeg" },
  { name: "Shabnam Nisha", role: "Team", image: "/team/Shabnam.jpeg" },
  { name: "Sreeshith", role: "Team", image: "/team/sreeshith.png" },
  { name: "Shivani", role: "Team", image: "/team/shivani.jpeg" },
  { name: "Arjun J", role: "Team", image: "/team/ARJUN.png" },
  { name: "Navya", role: "Team", image: "/team/NAVYA.jpeg" },
];

export const contact = {
  phone: "9618587055",
  email: "abhinavrishisaka@gmail.com",
  location: "Hyderabad, Telangana, India",
};

export const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];
