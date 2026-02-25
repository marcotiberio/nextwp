import { fetchWP } from "@/lib/wordpress/client";
import { GET_FRONTPAGE } from "@/lib/wordpress/queries/pages";
import { FlexibleContent } from "@/components/FlexibleContent";
import type { WPPage } from "@/lib/wordpress/types";

export const revalidate = 60; // ISR: revalidate every 60 seconds

export default async function HomePage() {
  let page: WPPage | null = null;

  try {
    const data = await fetchWP<{ page: WPPage }>(GET_FRONTPAGE);
    page = data.page;
  } catch {
    // WP not connected — show placeholder
  }

  if (!page) {
    return (
      <div className="container-default py-xl text-center">
        <h1 className="mb-sm">Next WP Boilerplate</h1>
        <p className="text-gray-500">
          Connect your WordPress instance by setting{" "}
          <code className="rounded bg-gray-100 px-2 py-1">WP_GRAPHQL_URL</code>{" "}
          in <code className="rounded bg-gray-100 px-2 py-1">.env.local</code>.
        </p>
      </div>
    );
  }

  return (
    <>
      {page.flexibleContent?.components && (
        <FlexibleContent components={page.flexibleContent.components} />
      )}
    </>
  );
}
