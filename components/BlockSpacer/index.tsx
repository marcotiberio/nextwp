import clsx from "clsx";
import type { BlockSpacerData } from "@/lib/wordpress/types";

type BlockSpacerProps = BlockSpacerData;

const SIZE_MAP: Record<string, string> = {
  xs: "py-xs",
  sm: "py-sm",
  md: "py-md",
  lg: "py-lg",
  xl: "py-xl",
  xxl: "py-xxl",
};

export function BlockSpacer({ size = "md" }: BlockSpacerProps) {
  return <div className={clsx(SIZE_MAP[size])} aria-hidden="true" />;
}
