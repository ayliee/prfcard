import type { ReactNode } from "react";

interface BentoContainerProps {
  children: ReactNode;
}

export function BentoContainer({ children }: BentoContainerProps) {
  return (
    <div className="bento">
      <div className="portfolio-stage">{children}</div>
    </div>
  );
}
