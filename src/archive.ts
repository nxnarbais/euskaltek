import type { MarkdownInstance } from "astro";

type Post = MarkdownInstance<{
  title: string;
  subtitle: string;
  date: string;
  cover: string;
  author: string;
}>;
const modules = import.meta.glob<Post>("./posts/*.md", { eager: true });
export const posts = Object.entries(modules)
  .map(([file, post]) => ({
    slug: file.split("/").pop()!.replace(/\.md$/, ""),
    ...post.frontmatter,
    Content: post.Content,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const longDate = (date: string) =>
  new Date(date + "T12:00:00Z").toLocaleDateString("fr-FR", {
    dateStyle: "long",
    timeZone: "Europe/Paris",
  });
