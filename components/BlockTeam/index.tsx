import Image from "next/image";
import type { BlockTeamData } from "@/lib/wordpress/types";

export function BlockTeam({ heading, members }: BlockTeamData) {
  return (
    <section className="py-lg">
      <div className="container-default">
        {heading && <h2 className="mb-md text-center">{heading}</h2>}
        <div className="grid grid-cols-1 gap-sm mobile:grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4">
          {members.map((member, i) => (
            <div key={i} className="text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-full">
                <Image
                  src={member.photo.sourceUrl}
                  alt={member.photo.altText || member.name}
                  fill
                  className="object-cover"
                  sizes="280px"
                />
              </div>
              <h3 className="mt-xs text-lg font-bold">{member.name}</h3>
              {member.role && (
                <p className="text-sm text-gray-500">{member.role}</p>
              )}
              {member.bio && (
                <p className="mt-2 text-sm text-gray-600">{member.bio}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
