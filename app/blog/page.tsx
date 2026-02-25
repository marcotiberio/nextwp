import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { fetchWP } from "@/lib/wordpress/client";
import { GET_ALL_POSTS } from "@/lib/wordpress/queries/posts";
import type { WPPost } from "@/lib/wordpress/types";

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest posts",
};

export const revalidate = 60;

export default async function BlogPage() {
  let posts: WPPost[] = [];

  try {
    const data = await fetchWP<{ posts: { nodes: WPPost[] } }>(GET_ALL_POSTS, {
      first: 20,
    });
    posts = data.posts.nodes;
  } catch {
    // WP not connected
  }

  if (!posts.length) {
    return (
      <div className="container-default py-xl text-center">
        <h1 className="mb-sm">Blog</h1>
        <p className="text-gray-500">No posts found.</p>
      </div>
    );
  }

  return (
    <section className="container-default py-lg">
      <h1 className="mb-lg">Blog</h1>

      <div className="grid gap-md tablet:grid-cols-2 desktop:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded no-underline transition-shadow hover:shadow-lg"
          >
            {post.featuredImage?.node && (
              <div className="relative aspect-16/9 overflow-hidden">
                <Image
                  src={post.featuredImage.node.sourceUrl}
                  alt={post.featuredImage.node.altText || post.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 780px) 100vw, (max-width: 1180px) 50vw, 33vw"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col gap-xs p-sm">
              <time className="text-xs text-gray-500">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h2 className="text-xl font-bold text-black group-hover:text-blue">
                {post.title}
              </h2>
              <div
                className="line-clamp-3 text-sm text-gray-600"
                dangerouslySetInnerHTML={{ __html: post.excerpt }}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
