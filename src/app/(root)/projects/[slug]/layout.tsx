import { Metadata } from "next";
import { PROJECTS } from "../../_components/projects-data";

export const dynamicParams = false;

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | AH Engineering Services",
      description: "The project you're looking for could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `https://www.ahengineeringservices.com/projects/${project.slug}`;
  return {
    title: `${project.title} | AH Engineering Services`,
    description: project.shortDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      url: canonicalUrl,
      type: "article",
      images: project.images[0]
        ? [
            {
              url: project.images[0].url,
              width: 1200,
              height: 630,
              alt: project.images[0].alt,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: project.images[0] ? [project.images[0].url] : [],
    },
  };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
