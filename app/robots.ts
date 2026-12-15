import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const bots = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
];

const disallow = ["/api/", "/thank-you"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: bots, allow: "/", disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
