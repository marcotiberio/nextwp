import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchWP } from "@/lib/wordpress/client";
import { GET_PAGE_BY_SLUG, GET_ALL_PAGES } from "@/lib/wordpress/queries/pages";
import { FlexibleContent } from "@/components/FlexibleContent";
import type { WPPage } from "@/lib/wordpress/types";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const data = await fetchWP<{ pages: { nodes: { slug: string }[] } }>(
      GET_ALL_PAGES
    );
    return data.pages.nodes.map((page) => ({ slug: page.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const data = await fetchWP<{ page: WPPage }>(GET_PAGE_BY_SLUG, {
      slug: `/${slug}/`,
    });
    const page = data.page;
    if (!page) return {};

    return {
      title: page.seo?.title || page.title,
      description: page.seo?.metaDesc || "",
      openGraph: page.seo?.opengraphImage
        ? { images: [page.seo.opengraphImage.sourceUrl] }
        : undefined,
    };
  } catch {
    return {};
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  let page: WPPage | null = null;
  try {
    const data = await fetchWP<{ page: WPPage }>(GET_PAGE_BY_SLUG, {
      slug: `/${slug}/`,
    });
    page = data.page;
  } catch {
    notFound();
  }

  if (!page) notFound();

  return (
    <>
      {page.flexibleContent?.components ? (
        <FlexibleContent components={page.flexibleContent.components} />
      ) : (
        <article className="container-default py-lg">
          <h1 className="mb-md">{page.title}</h1>
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </article>
      )}
    </>
  );
}
