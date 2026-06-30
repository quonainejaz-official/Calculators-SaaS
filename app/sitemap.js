export default function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const normalized = siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  return [
    {
      url: `${normalized}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${normalized}/help`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}

