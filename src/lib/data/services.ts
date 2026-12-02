import {
  Globe,
  Layout,
  RefreshCw,
  Wrench,
  MapPin,
  Search,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Business Websites",
    description:
      "Multi-page websites for local businesses — built to look credible, load fast, and drive enquiries.",
    icon: Globe,
  },
  {
    title: "Landing Pages",
    description:
      "Single high-converting pages for ads, launches, and campaigns. Available as its own package on Pricing.",
    icon: Layout,
  },
  {
    title: "Website Redesigns",
    description:
      "Modernise an outdated site with clearer design, faster performance, and a better mobile experience.",
    icon: RefreshCw,
  },
  {
    title: "Website Maintenance",
    description:
      "Monthly care after launch — security updates, backups, and content edits so your site stays reliable.",
    icon: Wrench,
  },
  {
    title: "Google Business Profile Setup",
    description:
      "Get found locally with an optimised Google Business Profile that drives calls and foot traffic.",
    icon: MapPin,
  },
  {
    title: "SEO Foundations",
    description:
      "Included in every website package — clean structure, fast load times, and search-ready setup from day one.",
    icon: Search,
  },
];
