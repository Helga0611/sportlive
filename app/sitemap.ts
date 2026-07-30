import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/lich-thi-dau",
    "/bang-xep-hang",
    "/ket-qua",
    "/tin-tuc",
    "/nhan-dinh",
  ];
  return routes.map((r) => ({
    url: `${siteUrl}${r}`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "hourly" : "daily",
    priority: r === "" ? 1 : 0.8,
  }));
}
