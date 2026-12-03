import { SITE_URL } from "@/lib/site";

export default function BreadcrumbSchema({ items }: {
  items: { name: string; path: string }[];
}) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: new URL(item.path, SITE_URL).href,
        })),
      }).replace(/</g, "\\u003c"),
    }} />
  );
}
