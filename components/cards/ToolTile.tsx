import type { Tool } from "@/lib/types/portfolio";

interface ToolTileProps {
  tool: Tool;
}

export function ToolTile({ tool }: ToolTileProps) {
  return (
    <div
      className={`tool-tile ${tool.className}`}
      role="img"
      aria-label={tool.name}
      title={tool.name}
    >
      <img
        src={tool.logoSrc}
        alt=""
        aria-hidden="true"
        className={tool.logoClassName}
        draggable={false}
      />
    </div>
  );
}
