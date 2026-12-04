import { createFileRoute } from "@tanstack/react-router";
import { CornerDownRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { SocialIcons } from "@/components/shared/SocialIcons";
import { FadeIn } from "@/components/shared/FadeIn";
import { buildMailtoLink } from "@/lib/mailto";

const title = `Contact — ${siteConfig.name}`;
const description = `Get in touch with ${siteConfig.name} about an edit, a commission or a collaboration.`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const fieldClass =
  "w-full border-0 border-b border-border-strong bg-transparent py-3 text-foreground placeholder:text-subtle-foreground transition-colors focus:border-primary focus:outline-none";

function ContactPage() {
  const { contact } = siteConfig;
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;
    window.location.href = buildMailtoLink(contact.email, name, email, message);
    setSent(true);
  };

  return (
    <div className="narrow-container pt-10 md:pt-16">
      <header>
        <h1 className="text-5xl font-bold uppercase leading-none tracking-tight text-foreground md:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mt-4 text-lg uppercase tracking-[0.12em] text-muted-foreground md:text-xl">{siteConfig.role}</p>
      </header>

      <FadeIn className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-10">
        <div className="space-y-12">
          <section>
            <h2 className="text-sm text-subtle-foreground">Let's talk</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="border-b border-border-strong pb-1 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {contact.email}
              </a>
              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="border-b border-border-strong pb-1 text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {contact.phone}
                </a>
              )}
            </div>
          </section>
          <section>
            <h2 className="text-sm text-subtle-foreground">Follow</h2>
            <SocialIcons includeEmail={false} className="-ml-2.5 mt-3 gap-2" />
          </section>
        </div>

        <div className="space-y-12">
          {contact.location && (
            <section>
              <h2 className="text-sm text-subtle-foreground">Based in</h2>
              <p className="mt-4 text-foreground">{contact.location}</p>
            </section>
          )}
          {contact.availability && (
            <section>
              <h2 className="text-sm text-subtle-foreground">Availability</h2>
              <p className="mt-4 text-foreground">{contact.availability}</p>
            </section>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-label="Contact form">
          <label className="block">
            <span className="sr-only">Name</span>
            <input name="name" required autoComplete="name" placeholder="Name" maxLength={100} className={fieldClass} />
          </label>
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
              maxLength={200}
              className={fieldClass}
            />
          </label>
          <label className="block">
            <span className="sr-only">Message</span>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Message"
              maxLength={4000}
              className={`${fieldClass} resize-none`}
            />
          </label>
          <button
            type="submit"
            className="group inline-flex w-fit items-center gap-2 border-b border-border-strong pb-1 text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <CornerDownRight className="size-4" aria-hidden="true" />
            Send message
          </button>
          <p className="text-xs text-subtle-foreground" aria-live="polite">
            {sent ? "Your email app should now be open with the message ready to send." : "Opens your email app with the message filled in."}
          </p>
        </form>
      </FadeIn>

      <div className="mt-24 flex justify-end">
        <SocialIcons />
      </div>
    </div>
  );
}
