import type { FlexibleComponent } from "@/lib/wordpress/types";
import { HeroImage } from "@/components/HeroImage";
import { BlockWysiwyg } from "@/components/BlockWysiwyg";
import { BlockImageText } from "@/components/BlockImageText";
import { BlockAccordion } from "@/components/BlockAccordion";
import { BlockButtons } from "@/components/BlockButtons";
import { BlockSpacer } from "@/components/BlockSpacer";
import { BlockVideoHeader } from "@/components/BlockVideoHeader";
import { BlockProjectGrid } from "@/components/BlockProjectGrid";
import { BlockTeam } from "@/components/BlockTeam";
import { BlockServices } from "@/components/BlockServices";
import { BlockTestimonials } from "@/components/BlockTestimonials";
import { BlockContactInfo } from "@/components/BlockContactInfo";

/**
 * Component map — mirrors the Flynt component registration pattern.
 * Add new components here as you build them.
 *
 * The key is the ACF fieldGroupName, the value is the React component.
 */
const COMPONENT_MAP: Record<string, React.ComponentType<any>> = {
  page_Flexiblecontent_Components_HeroImage: HeroImage,
  page_Flexiblecontent_Components_BlockWysiwyg: BlockWysiwyg,
  page_Flexiblecontent_Components_BlockImageText: BlockImageText,
  page_Flexiblecontent_Components_BlockAccordion: BlockAccordion,
  page_Flexiblecontent_Components_BlockButtons: BlockButtons,
  page_Flexiblecontent_Components_BlockSpacer: BlockSpacer,
  page_Flexiblecontent_Components_BlockVideoHeader: BlockVideoHeader,
  page_Flexiblecontent_Components_BlockProjectGrid: BlockProjectGrid,
  page_Flexiblecontent_Components_BlockTeam: BlockTeam,
  page_Flexiblecontent_Components_BlockServices: BlockServices,
  page_Flexiblecontent_Components_BlockTestimonials: BlockTestimonials,
  page_Flexiblecontent_Components_BlockContactInfo: BlockContactInfo,
};

interface FlexibleContentProps {
  components: FlexibleComponent[];
}

export function FlexibleContent({ components }: FlexibleContentProps) {
  if (!components?.length) return null;

  return (
    <>
      {components.map((component, index) => {
        const Component = COMPONENT_MAP[component.fieldGroupName];

        if (!Component) {
          if (process.env.NODE_ENV === "development") {
            return (
              <div
                key={index}
                className="bg-orange text-white p-sm text-center"
              >
                Unknown component: <code>{component.fieldGroupName}</code>
              </div>
            );
          }
          return null;
        }

        return <Component key={index} {...component} />;
      })}
    </>
  );
}
