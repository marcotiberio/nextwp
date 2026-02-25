import clsx from "clsx";
import type { BlockServicesData } from "@/lib/wordpress/types";

export function BlockServices({
  heading,
  subheading,
  services,
  theme = "light",
}: BlockServicesData) {
  const isDark = theme === "dark";

  return (
    <section
      className={clsx("py-lg", isDark ? "bg-black text-white" : "bg-white")}
    >
      <div className="container-default">
        {heading && (
          <div className="mb-md text-center">
            <h2>{heading}</h2>
            {subheading && (
              <p
                className={clsx(
                  "mt-xs text-lg",
                  isDark ? "text-gray-400" : "text-gray-500"
                )}
              >
                {subheading}
              </p>
            )}
          </div>
        )}
        <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2 desktop:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={i}
              className={clsx(
                "rounded-container p-sm",
                isDark ? "bg-gray-900" : "bg-gray-100"
              )}
            >
              {service.icon && (
                <div className="mb-xs text-2xl font-bold text-blue">
                  {service.icon}
                </div>
              )}
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p
                className={clsx(
                  "mt-2",
                  isDark ? "text-gray-400" : "text-gray-600"
                )}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
