import { createFileRoute } from "@tanstack/react-router";
import { CornerDownRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { SocialIcons } from "@/components/shared/SocialIcons";
import { FadeIn } from "@/components/shared/FadeIn";
const WEB3FORMS_ACCESS_KEY = "61b166f3-7d2a-41f6-810c-5674602db841";
type SubmitStatus = "idle" | "submitting" | "sent" | "error";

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
  "w-full border-0 border-b border-border-strong bg-transparent py-3 text-center text-foreground placeholder:text-subtle-foreground transition-colors focus:border-primary focus:outline-none sm:text-left";

function ContactPage() {
  const { contact } = siteConfig;
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          message,
          subject: `New portfolio message from ${name}`,
        }),
      });

      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="narrow-container pt-10 md:pt-16">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl font-bold uppercase tracking-[0.16em] text-foreground md:text-3xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground md:text-sm">
          {siteConfig.role}
        </p>
      </header>

      <FadeIn className="mt-12 grid gap-10 text-center sm:mt-16 sm:grid-cols-2 sm:gap-x-10 sm:text-left md:mt-24 md:grid-cols-3">
        <div className="space-y-10 md:space-y-12">
          <section>
            <h2 className="text-sm text-subtle-foreground">Let's talk</h2>
            <div className="mt-4 flex flex-col items-center gap-3 sm:items-start">
              <a
                href={`mailto:${contact.email}`}
                className="cursor-pointer break-all border-b border-border-strong pb-1 text-foreground transition-colors duration-300 ease-out hover:border-muted-foreground hover:text-muted-foreground"
              >
                {contact.email}
              </a>
            </div>
          </section>
          <section>
            <h2 className="text-sm text-subtle-foreground">Follow</h2>
            <SocialIcons
              includeEmail={false}
              className="mt-3 justify-center gap-2 sm:-ml-2.5 sm:justify-start"
            />
          </section>
        </div>

        <div className="space-y-10 md:space-y-12">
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

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 sm:col-start-2 sm:row-span-2 sm:row-start-1 md:col-start-3 md:row-span-1"
          aria-label="Contact form"
        >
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
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group inline-flex w-fit cursor-pointer items-center gap-2 self-center border-b border-border-strong pb-1 text-foreground transition-colors duration-300 ease-out hover:border-muted-foreground hover:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 sm:self-start"
          >
            <CornerDownRight className="size-4" aria-hidden="true" />
            {status === "submitting" ? "Sending..." : "Send message"}
          </button>
          <p className="text-center text-xs text-subtle-foreground sm:text-left" aria-live="polite">
            {status === "sent" && "Message sent. I'll get back to you soon."}
            {status === "error" && "Couldn't send right now. Please try emailing directly."}
          </p>
        </form>
      </FadeIn>

      <div className="mt-16 flex justify-center pb-10 sm:justify-end md:mt-24 md:pb-0">
        <SocialIcons />
      </div>
    </div>
  );
}