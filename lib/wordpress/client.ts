import { GraphQLClient } from "graphql-request";

const endpoint = process.env.WP_GRAPHQL_URL || "http://localhost/graphql";

export const wpClient = new GraphQLClient(endpoint, {
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Execute a GraphQL query against WordPress.
 * Throws on network/GraphQL errors — let Next.js error boundaries handle them.
 */
export async function fetchWP<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  return wpClient.request<T>(query, variables);
}
