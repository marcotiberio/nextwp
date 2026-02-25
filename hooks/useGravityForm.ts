"use client";

import { useState, useCallback, type FormEvent } from "react";

interface UseGravityFormOptions {
  formId: number;
  onSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

/**
 * Hook for submitting Gravity Forms via our API route.
 *
 * Usage:
 *   const { submit, status, error } = useGravityForm({ formId: 1 });
 *   <form onSubmit={submit}>...</form>
 */
export function useGravityForm({ formId, onSuccess, onError }: UseGravityFormOptions) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const submit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setStatus("loading");
      setError(null);

      const formData = new FormData(e.currentTarget);
      const values: Record<string, string> = {};
      formData.forEach((val, key) => {
        values[key] = val.toString();
      });

      try {
        const res = await fetch("/api/forms/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ formId, values }),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Submission failed");
        }

        setStatus("success");
        setSuccessMessage(data.message);
        onSuccess?.(data.message);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Something went wrong";
        setStatus("error");
        setError(msg);
        onError?.(msg);
      }
    },
    [formId, onSuccess, onError]
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
    setSuccessMessage(null);
  }, []);

  return { submit, status, error, successMessage, reset };
}
