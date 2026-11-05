import { ServicePill } from "@/components/cards/ServicePill";
import { CardLabel } from "@/components/ui/CardLabel";
import { services } from "@/lib/data/services";

export function ServicesCard() {
  return (
    <section className="surface section-card services-card">
      <CardLabel>Services</CardLabel>
      <div className="service-cloud">
        {services.map((service) => (
          <ServicePill
            key={service.label}
            label={service.label}
            className={service.className}
          />
        ))}
      </div>
    </section>
  );
}
