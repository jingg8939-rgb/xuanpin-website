"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { getAllProductsLocalized } from "@/data/products";

type LocalizedProducts = ReturnType<typeof getAllProductsLocalized>;

type CategoryId = "biodegradable" | "mineral" | "performance";

type ProductEntry = {
  slug: string;
  homeItem?: number;
};

const CATEGORY_CONFIG: {
  id: CategoryId;
  items: ProductEntry[];
}[] = [
  {
    id: "biodegradable",
    items: [
      { slug: "pbat-ab-masterbatch-system", homeItem: 0 },
      { slug: "pla-compound-masterbatch", homeItem: 1 },
      { slug: "pbat-biodegradable-masterbatch", homeItem: 2 },
      { slug: "bamboo-powder-masterbatch", homeItem: 3 },
    ],
  },
  {
    id: "mineral",
    items: [
      { slug: "caco3-masterbatch", homeItem: 0 },
      { slug: "barium-sulfate-masterbatch", homeItem: 1 },
      { slug: "talc-masterbatch", homeItem: 2 },
    ],
  },
  {
    id: "performance",
    items: [
      { slug: "defoamer-masterbatch", homeItem: 0 },
      { slug: "ppa-masterbatch", homeItem: 1 },
      { slug: "slip-anti-block-masterbatch", homeItem: 2 },
      { slug: "anti-static-masterbatch", homeItem: 3 },
      { slug: "antioxidant-masterbatch", homeItem: 4 },
      { slug: "matting-masterbatch", homeItem: 5 },
      { slug: "white-masterbatch", homeItem: 6 },
      { slug: "whitening-masterbatch", homeItem: 7 },
      { slug: "transparent-filler-masterbatch" },
      { slug: "photo-oxidation-masterbatch", homeItem: 8 },
    ],
  },
];

export default function ProductsClient({
  products,
  initialCategory,
}: {
  products: LocalizedProducts;
  locale: string;
  initialCategory?: string;
}) {
  const t = useTranslations("products");
  const home = useTranslations("home.products");
  const activeCategory = CATEGORY_CONFIG.some(({ id }) => id === initialCategory)
    ? initialCategory
    : "all";

  const productBySlug = new Map(products.map((product) => [product.slug, product]));
  const visibleCategories = CATEGORY_CONFIG.filter(
    ({ id }) => activeCategory === "all" || activeCategory === id,
  );

  return (
    <div className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {home("title")}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {home("subtitle")}
          </p>
        </div>

        {activeCategory !== "all" && (
          <div className="mb-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center text-[#C8102E] font-semibold hover:underline"
            >
              ← {t("categories.all")}
            </Link>
          </div>
        )}

        <div
          className={`grid grid-cols-1 gap-8 ${
            activeCategory === "all"
              ? "md:grid-cols-3"
              : "max-w-3xl mx-auto"
          }`}
        >
          {visibleCategories.map((category) => (
            <section
              id={category.id}
              key={category.id}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow scroll-mt-28"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-6 leading-snug">
                {home(`${category.id === "performance" ? "functional" : category.id}.title`)}
              </h2>
              <ul className="space-y-1">
                {category.items.map((entry) => {
                  const product = productBySlug.get(entry.slug);
                  if (!product) return null;

                  const productName =
                    entry.homeItem === undefined
                      ? product.name
                      : home(`${category.id === "performance" ? "functional" : category.id}.items.${entry.homeItem}`);

                  return (
                    <li key={entry.slug}>
                      <Link
                        href={`/products/${entry.slug}`}
                        className="flex items-start gap-2 rounded-md px-2 py-2 -mx-2 text-gray-600 hover:text-[#C8102E] hover:bg-gray-50 transition-colors"
                      >
                        <svg
                          className="w-4 h-4 mt-1 text-[#C8102E] shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="leading-6">{productName}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
