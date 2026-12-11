import { SITE_URL } from "@/lib/site";

// BreadcrumbList schema matching the visual <Breadcrumb> on inner pages.
export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.name,
        item: `${SITE_URL}${item.url}`,
      })),
    ],
  };
}

// Q&As rendered by <FaqArea /> — keep in sync with the component copy.
export const FAQ_ITEMS = [
  {
    q: "What types of vehicles do you service?",
    a: "We service all types of vehicles including cars, trucks, and diesel vehicles. Our experienced mechanics handle everything from routine maintenance to complex engine repairs for both personal and commercial vehicles.",
  },
  {
    q: "How long does a typical repair take?",
    a: "Repair times vary depending on the service needed. Routine maintenance like oil changes typically take 30-60 minutes, while more complex repairs may take a few hours to a full day. We always provide accurate time estimates and keep you informed throughout the process.",
  },
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Walk-ins are always welcome. For urgent problems we do our best to get you in the same day — booking ahead guarantees your spot and shortens the wait. Call or request a quote online and we will confirm a time right away.",
  },
];

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
