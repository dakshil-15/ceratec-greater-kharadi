import type { ReactNode } from "react";

export function MoreButton({
  controls,
  expanded,
  onExpand,
  children,
}: {
  controls: string;
  expanded: boolean;
  onExpand: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="more-btn"
      data-more={`#${controls}`}
      aria-controls={controls}
      aria-expanded={expanded}
      onClick={onExpand}
    >
      {children} <i>+</i>
    </button>
  );
}
