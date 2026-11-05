import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";
import { siteConfig } from "@/lib/config/site";

export function ContactCard() {
  return (
    <section className="surface section-card contact-card">
      <h2 className="contact-title">Let’s collab!</h2>
      <p className="contact-description">
        Let’s turn your idea into reality with my design experience!
      </p>
      <a className="message-button" href={`mailto:${siteConfig.email}`}>
        Send a message now!
        <ArrowRightIcon />
      </a>
    </section>
  );
}
