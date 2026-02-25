"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import type { GravityFormField } from "@/lib/wordpress/types";

interface FormContactProps {
  formId: number;
  fields: GravityFormField[];
  submitLabel?: string;
  successMessage?: string;
}

export function FormContact({
  formId,
  fields,
  submitLabel = "Send",
  successMessage = "Thank you! Your message has been sent.",
}: FormContactProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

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
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded bg-blue/10 p-md text-center text-blue">
        {successMessage}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-sm">
      {fields.map((field) => (
        <div key={field.id} className="flex flex-col gap-1">
          <label htmlFor={`input_${field.id}`} className="text-sm font-medium">
            {field.label}
            {field.isRequired && <span className="text-orange"> *</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              id={`input_${field.id}`}
              name={`input_${field.id}`}
              required={field.isRequired}
              placeholder={field.placeholder}
              rows={5}
              className="rounded border border-gray-300 px-xs py-2 text-sm outline-none transition-colors focus:border-blue"
            />
          ) : field.type === "select" ? (
            <select
              id={`input_${field.id}`}
              name={`input_${field.id}`}
              required={field.isRequired}
              className="rounded border border-gray-300 px-xs py-2 text-sm outline-none transition-colors focus:border-blue"
            >
              <option value="">{field.placeholder || "Select..."}</option>
              {field.choices?.map((choice) => (
                <option key={choice.value} value={choice.value}>
                  {choice.text}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`input_${field.id}`}
              name={`input_${field.id}`}
              type={field.type === "email" ? "email" : "text"}
              required={field.isRequired}
              placeholder={field.placeholder}
              className="rounded border border-gray-300 px-xs py-2 text-sm outline-none transition-colors focus:border-blue"
            />
          )}

          {field.description && (
            <p className="text-xs text-gray-500">{field.description}</p>
          )}
        </div>
      ))}

      {status === "error" && (
        <p className="text-sm text-orange">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className={clsx(
          "self-start rounded-button bg-blue px-md py-xs text-sm font-medium text-white transition-colors hover:bg-blueDark",
          status === "loading" && "opacity-60"
        )}
      >
        {status === "loading" ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}
