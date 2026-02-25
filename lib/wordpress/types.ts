// ---------------------------------------------------------------------------
// WordPress / WPGraphQL types
// ---------------------------------------------------------------------------

export interface WPImage {
  sourceUrl: string;
  altText: string;
  mediaDetails: {
    width: number;
    height: number;
  };
}

export interface WPPage {
  id: string;
  slug: string;
  title: string;
  content: string;
  uri: string;
  seo?: WPSeo;
  flexibleContent?: {
    components: FlexibleComponent[];
  };
}

export interface WPPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  uri: string;
  seo?: WPSeo;
  featuredImage?: {
    node: WPImage;
  };
  categories?: {
    nodes: { name: string; slug: string }[];
  };
  flexibleContent?: {
    components: FlexibleComponent[];
  };
}

export interface WPMenuItem {
  id: string;
  label: string;
  url: string;
  path: string;
  target: string | null;
  childItems?: {
    nodes: WPMenuItem[];
  };
}

export interface WPMenu {
  menuItems: {
    nodes: WPMenuItem[];
  };
}

export interface WPSeo {
  title: string;
  metaDesc: string;
  opengraphImage?: {
    sourceUrl: string;
  };
}

// ---------------------------------------------------------------------------
// ACF Flexible Content — one type per component
// ---------------------------------------------------------------------------

export type FlexibleComponent =
  | HeroImageData
  | BlockWysiwygData
  | BlockImageTextData
  | BlockAccordionData
  | BlockButtonsData
  | BlockSpacerData
  | BlockVideoHeaderData;

export interface HeroImageData {
  fieldGroupName: "page_Flexiblecontent_Components_HeroImage";
  heading: string;
  subheading?: string;
  image: WPImage;
  theme?: "light" | "dark";
}

export interface BlockWysiwygData {
  fieldGroupName: "page_Flexiblecontent_Components_BlockWysiwyg";
  content: string;
  theme?: "light" | "dark";
}

export interface BlockImageTextData {
  fieldGroupName: "page_Flexiblecontent_Components_BlockImageText";
  heading: string;
  text: string;
  image: WPImage;
  imagePosition: "left" | "right";
  theme?: "light" | "dark";
}

export interface BlockAccordionData {
  fieldGroupName: "page_Flexiblecontent_Components_BlockAccordion";
  heading?: string;
  items: { title: string; content: string }[];
  theme?: "light" | "dark";
}

export interface BlockButtonsData {
  fieldGroupName: "page_Flexiblecontent_Components_BlockButtons";
  buttons: { label: string; url: string; style: "primary" | "secondary" }[];
  alignment?: "left" | "center" | "right";
}

export interface BlockSpacerData {
  fieldGroupName: "page_Flexiblecontent_Components_BlockSpacer";
  size: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
}

export interface BlockVideoHeaderData {
  fieldGroupName: "page_Flexiblecontent_Components_BlockVideoHeader";
  heading: string;
  videoUrl: string;
  posterImage?: WPImage;
  theme?: "light" | "dark";
}

// ---------------------------------------------------------------------------
// Gravity Forms
// ---------------------------------------------------------------------------

export interface GravityFormField {
  id: number;
  type: string;
  label: string;
  isRequired: boolean;
  placeholder?: string;
  choices?: { text: string; value: string }[];
  description?: string;
}

export interface GravityForm {
  id: number;
  title: string;
  description: string;
  fields: GravityFormField[];
  button: { text: string };
  confirmations: { message: string }[];
}
