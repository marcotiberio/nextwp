import Image from "next/image";
import type { BlockProjectGridData } from "@/lib/wordpress/types";

export function BlockProjectGrid({
  heading,
  subheading,
  projects,
  columns = "3",
}: BlockProjectGridData) {
  const gridCols = columns === "2" ? "tablet:grid-cols-2" : "tablet:grid-cols-3";

  return (
    <section className="py-lg">
      <div className="container-default">
        {heading && (
          <div className="mb-md text-center">
            <h2>{heading}</h2>
            {subheading && (
              <p className="mt-xs text-lg text-gray-500">{subheading}</p>
            )}
          </div>
        )}
        <div className={`grid grid-cols-1 gap-sm ${gridCols}`}>
          {projects.map((project, i) => {
            const inner = (
              <>
                <div className="relative aspect-4/3 overflow-hidden rounded-image">
                  <Image
                    src={project.image.sourceUrl}
                    alt={project.image.altText || project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 780px) 100vw, 33vw"
                  />
                </div>
                <div className="mt-xs">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  {project.description && (
                    <p className="mt-2 text-gray-500">{project.description}</p>
                  )}
                  {project.tags && project.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.tags.map((t, j) => (
                        <span
                          key={j}
                          className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                        >
                          {t.tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </>
            );

            return project.url ? (
              <a
                key={i}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group no-underline text-black hover:text-black"
              >
                {inner}
              </a>
            ) : (
              <div key={i} className="group">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
