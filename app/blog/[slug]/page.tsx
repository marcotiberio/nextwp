import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { fetchWP } from "@/lib/wordpress/client";
import {
  GET_POST_BY_SLUG,
  GET_ALL_POST_SLUGS,
} from "@/lib/wordpress/queries/posts";
import type { WPPost } from "@/lib/wordpress/types";

export const revalidate = 60;

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const data = await fetchWP<{ posts: { nodes: { slug: string }[] } }>(
      GET_ALL_POST_SLUGS
    );
    return data.posts.nodes.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const data = await fetchWP<{ post: WPPost }>(GET_POST_BY_SLUG, { slug });
    const post = data.post;
    if (!post) return {};

    return {
      title: post.seo?.title || post.title,
      description: post.seo?.metaDesc || post.excerpt,
      openGraph: post.seo?.opengraphImage
        ? { images: [post.seo.opengraphImage.sourceUrl] }
        : post.featuredImage
          ? { images: [post.featuredImage.node.sourceUrl] }
          : undefined,
    };
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  let post: WPPost | null = null;
  try {
    const data = await fetchWP<{ post: WPPost }>(GET_POST_BY_SLUG, { slug });
    post = data.post;
  } catch {
    notFound();
  }

  if (!post) notFound();

  return (
    <article className="py-lg">
      {/* Hero */}
      {post.featuredImage?.node && (
        <div className="relative mb-lg aspect-16/6 w-full overflow-hidden">
          <Image
            src={post.featuredImage.node.sourceUrl}
            alt={post.featuredImage.node.altText || post.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      )}

      <div className="container-default">
        {/* Meta */}
        <div className="mb-md flex flex-wrap items-center gap-xs text-sm text-gray-500">
          <time>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          {post.categories?.nodes.map((cat) => (
            <span
              key={cat.slug}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs"
            >
              {cat.name}
            </span>
          ))}
        </div>

        <h1 className="mb-md">{post.title}</h1>

        {/* Content */}
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
}
