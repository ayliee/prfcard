import { ToolTile } from "@/components/cards/ToolTile";
import { CardLabel } from "@/components/ui/CardLabel";
import { tools } from "@/lib/data/tools";

export function ToolsCard() {
  return (
    <section className="surface section-card tools-card">
      <CardLabel>Tools I use</CardLabel>
      <div className="tools-cluster">
        {tools.map((tool) => (
          <ToolTile key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
