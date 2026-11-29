import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperience, experiences } from "@/lib/content";
import { personId, siteName, siteUrl } from "@/lib/site";
import ExperienceDetailClient from "./ExperienceDetailClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.slug }));
}

function summarize(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperience(slug);

  if (!experience) {
    return {
      title: "Experience Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/experience/${experience.slug}`;
  const description = summarize(experience.description || experience.text);
  const image = experience.image;

  return {
    title: experience.title,
    description,
    keywords: [experience.title, experience.category || "Experience"],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: `${experience.title} | ${siteName}`,
      description,
      siteName,
      ...(experience.date ? { publishedTime: experience.date } : {}),
      images: image ? [{ url: image, alt: experience.title }] : [{ url: "/og-image.jpg", width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${experience.title} | ${siteName}`,
      description,
      images: image ? [image] : ["/og-image.jpg"],
    },
  };
}

export default async function ExperienceDetail({ params }: PageProps) {
  const { slug } = await params;
  const experience = getExperience(slug);

  if (!experience) notFound();

  const url = `${siteUrl}/experience/${experience.slug}`;
  const image = experience.image;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: experience.title,
        description: experience.description,
        url,
        image: image ? [image] : undefined,
        keywords: experience.category || "Experience",
        genre: experience.category || "Experience",
        dateCreated: experience.date ?? undefined,
        author: { "@id": personId },
        creator: { "@id": personId },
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
            name: "Experience",
            item: `${siteUrl}/experience`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: experience.title,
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
      <ExperienceDetailClient experience={experience} />
    </>
  );
}
