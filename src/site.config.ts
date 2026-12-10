/** Change the brand in one place. */
export const site = {
  name: "DeskKit",
  maker: "MyMacLab",
  /** The family DeskKit belongs to, linked from the header and footer. */
  family: { name: "MyMacLab", url: "https://mymaclab.com", by: "ChromaDiv" },
  // Live domain (override with NEXT_PUBLIC_SITE_URL): canonicals, sitemap, robots, JSON-LD and share images all use it.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tools.mymaclab.com",
  tagline: "Free online tools that run in your browser",
  description:
    "Free image, PDF, QR code and finance tools. No sign-up, no watermarks, and your files never leave your device.",
  /** Shown on the contact page and in legal text. */
  contactNote: "Use the contact form and we'll reply by email if you leave one.",
} as const;

export const absUrl = (path = "/") => new URL(path, site.url).toString();
