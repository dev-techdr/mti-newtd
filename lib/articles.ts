import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import matter from "gray-matter";

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string;
  updated: string;
  category: string;
  reviewer: string;
  registration: string;
  content: string;
};

export function articleFaqs(content: string) {
  const match = content.match(/^## FAQs\r?\n([\s\S]*)$/m);
  if (!match) return [];
  const section = match[1].split(/^## /m)[0];
  return section
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [questionLine, ...rest] = block.split("\n");
      const answer = rest
        .join(" ")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return { question: questionLine.trim(), answer };
    })
    .filter((item) => item.question && item.answer);
}

const dir = path.join(process.cwd(), "content/blog");

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("max");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? ""),
        metaTitle: String(data.metaTitle ?? ""),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
        updated: String(data.updated ?? data.date ?? ""),
        category: String(data.category ?? "Guides"),
        reviewer: String(data.reviewer ?? ""),
        registration: String(data.registration ?? ""),
        content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticle(slug: string) {
  const articles = await getArticles();
  return articles.find((article) => article.slug === slug);
}
