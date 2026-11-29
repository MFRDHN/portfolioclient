import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLeadership, leadershipExperiences } from "@/lib/content";
import { personId, siteName, siteUrl } from "@/lib/site";
import LeadershipDetailClient from "./LeadershipDetailClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return leadershipExperiences.map((item) => ({ slug: item.slug }));
}

function summarize(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getLeadership(slug);

  if (!item) {
    return {
      title: "Leadership Experience Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/leadership/${item.slug}`;
  const description = summarize(item.summary || item.description);
  const image = item.image;

  return {
    title: item.title,
    description,
    keywords: [item.title, item.category, ...item.competencies],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: `${item.title} | ${siteName}`,
      description,
      siteName,
      images: image
        ? [{ url: image, alt: item.title }]
        : [{ url: "/og-image.jpg", width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} | ${siteName}`,
      description,
      images: image ? [image] : ["/og-image.jpg"],
    },
  };
}

export default async function LeadershipDetail({ params }: PageProps) {
  const { slug } = await params;
  const item = getLeadership(slug);

  if (!item) notFound();

  const url = `${siteUrl}/leadership/${item.slug}`;
  const image = item.image;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": url,
        url,
        name: item.title,
        description: item.description,
        image: image ? `${siteUrl}${image}` : `${siteUrl}/og-image.jpg`,
        creator: { "@id": personId },
        keywords: item.competencies.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Leadership & Organization",
            item: `${siteUrl}/#leadership`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: item.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LeadershipDetailClient item={item} />
    </>
  );
}
