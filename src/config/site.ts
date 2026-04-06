import ogImage from "@/assets/og-image.png";
import type { NavLink } from "@/types/types";

export const siteConfig = {
  name: "SpaceDomains",
  description: "Looking for a human based domain name? We're here to help.",
  url: "https://spacedomains.com",
  lang: "en",
  locale: "en_US",
  author: "Shrinkray Interactive, LLC",
  twitter: "",
  ogImage: ogImage,
  socialLinks: {
    twitter: "",
    github: "",
    discord: "",
  },
  navLinks: [
    { text: "Home", href: "/" },
    { text: "Domain Services", href: "/services" },
    { text: "Contact Us for a Quote", href: "/contact" },
  ] as NavLink[],
};
