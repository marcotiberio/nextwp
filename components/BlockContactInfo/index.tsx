import clsx from "clsx";
import type { BlockContactInfoData } from "@/lib/wordpress/types";
import { FormContact } from "@/components/FormContact";
import { getGravityForm } from "@/lib/wordpress/queries/forms";

export async function BlockContactInfo({
  heading,
  text,
  email,
  phone,
  address,
  formId,
  theme = "light",
}: BlockContactInfoData) {
  const isDark = theme === "dark";

  let formFields = null;
  if (formId) {
    try {
      const form = await getGravityForm(formId);
      formFields = form.fields;
    } catch {
      // Form not available — skip
    }
  }

  return (
    <section
      className={clsx("py-lg", isDark ? "bg-black text-white" : "bg-white")}
    >
      <div className="container-default">
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2">
          <div>
            {heading && <h2 className="mb-xs">{heading}</h2>}
            {text && (
              <div
                className={clsx(
                  "prose",
                  isDark && "prose-invert"
                )}
                dangerouslySetInnerHTML={{ __html: text }}
              />
            )}
            <div className="mt-sm space-y-xs">
              {email && (
                <p>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              )}
              {phone && (
                <p>
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </p>
              )}
              {address && (
                <p
                  className={clsx(
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}
                >
                  {address}
                </p>
              )}
            </div>
          </div>
          {formFields && formId && (
            <div>
              <FormContact formId={formId} fields={formFields} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
