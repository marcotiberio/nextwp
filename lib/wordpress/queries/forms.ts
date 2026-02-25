/**
 * Gravity Forms integration via REST API.
 *
 * WordPress plugins required:
 *   - Gravity Forms (with REST API v2 enabled)
 *
 * The GF REST API lives at /wp-json/gf/v2/
 * Authentication uses consumer key / secret (API credentials in GF settings).
 */

import type { GravityForm } from "../types";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL || "http://localhost";
const GF_KEY = process.env.GF_CONSUMER_KEY || "";
const GF_SECRET = process.env.GF_CONSUMER_SECRET || "";

function gfHeaders(): HeadersInit {
  const credentials = Buffer.from(`${GF_KEY}:${GF_SECRET}`).toString("base64");
  return {
    Authorization: `Basic ${credentials}`,
    "Content-Type": "application/json",
  };
}

/** Fetch a single Gravity Form by ID (server-side only). */
export async function getGravityForm(formId: number): Promise<GravityForm> {
  const res = await fetch(`${WP_URL}/wp-json/gf/v2/forms/${formId}`, {
    headers: gfHeaders(),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch Gravity Form #${formId}: ${res.status}`);
  }

  return res.json();
}

/** Submit a Gravity Form entry (called from our API route). */
export async function submitGravityForm(
  formId: number,
  fieldValues: Record<string, string>
): Promise<{ is_valid: boolean; confirmation_message?: string }> {
  const res = await fetch(
    `${WP_URL}/wp-json/gf/v2/forms/${formId}/submissions`,
    {
      method: "POST",
      headers: gfHeaders(),
      body: JSON.stringify({ input_values: fieldValues }),
    }
  );

  if (!res.ok) {
    throw new Error(`Form submission failed: ${res.status}`);
  }

  return res.json();
}
