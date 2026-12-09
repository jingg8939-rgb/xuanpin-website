import { MetadataRoute } from "next";
import { products } from "@/data/products";

const BASE_URL = "https://www.xuanpinglobal.com";
const LOCALES = ["en", "zh"] as const;

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

const STATIC_PAGES: { path: string; priority: number; changeFrequency: ChangeFrequency }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" },
  { path: "/quality-lab", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/news", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
];

function localizedEntries(
  path: string,
  priority: number,
  changeFrequency: ChangeFrequency,
  lastModified: Date
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries([
    ...LOCALES.map((locale) => [locale, `${BASE_URL}/${locale}${path}`]),
    ["x-default", `${BASE_URL}/en${path}`],
  ]);

  return LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}${path}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries = STATIC_PAGES.flatMap((page) =>
    localizedEntries(page.path, page.priority, page.changeFrequency, lastModified)
  );

  const productEntries = products.flatMap((product) =>
    localizedEntries(`/products/${product.slug}`, 0.8, "monthly", lastModified)
  );

  return [...staticEntries, ...productEntries];
}
