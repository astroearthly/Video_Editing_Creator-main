/** Builds a mailto: link so the contact form works without any server or paid form service. */
export function buildMailtoLink(to: string, name: string, fromEmail: string, message: string) {
  const subject = `Project enquiry from ${name}`;
  const body = `${message}\n\n— ${name} (${fromEmail})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
