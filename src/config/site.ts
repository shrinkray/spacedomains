import ogImage from "@/assets/og-image.png";

export const siteConfig = {
  name: "SpaceDomains",
  description: "A fast, SEO-friendly site built with Astro and Tailwind.",
  url: "https://spacedomains.com",
  lang: "en",
  locale: "en_US",
  author: "Gregor",
  twitter: "",
  ogImage: ogImage,
  socialLinks: {
    twitter: "",
    github: "",
    discord: "",
  },
  navLinks: [
    { text: "Home", href: "/" },
    { text: "About", href: "/about" },
    { text: "Services", href: "/services" },
    { text: "Blog", href: "/blog" },
    { text: "Contact", href: "/contact" },
    { text: "Widgets", href: "/widgets" },
  ],
};
