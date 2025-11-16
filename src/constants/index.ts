import { SocialLink } from "@/types";

const MENU_ITEMS = [
  {
    name: "Home",
    url: "/",
  },
  {
    name: "Watches",
    url: "/watches",
  },
  {
    name: "Jewelry",
    url: "/jewelry",
  },
  {
    name: "Electronics",
    url: "/electronics",
  },
];

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Facebook",
    url: "https://facebook.com",
    icon: "facebook",
  },

  {
    name: "Instagram",
    url: "https://instagram.com",
    icon: "instagram",
  },

  {
    name: "X",
    url: "https://x.com",
    icon: "x",
  },
  {
    name: "TikTok",
    url: "https://tiktok.com",
    icon: "tiktok",
  },
];

const COUNTRY_CURRENCIES = [
  { code: "us", name: "United States", currency: "USD" },
  { code: "gb", name: "Great Britain", currency: "GBP" },
  { code: "es", name: "Spain", currency: "EUR" },
  { code: "fr", name: "France", currency: "EUR" },
  { code: "de", name: "Germany", currency: "EUR" },
  { code: "it", name: "Italy", currency: "EUR" },
  { code: "jp", name: "Japan", currency: "JPY" },
];

export { MENU_ITEMS, SOCIAL_LINKS, COUNTRY_CURRENCIES };
