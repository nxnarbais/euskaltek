import {languages,routes as localized} from "../catalog";
import { posts } from "../archive";
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const routes = [
    ...languages.flatMap(lang=>localized.map(route=>(lang==='fr'?'':lang+'/')+route)),
    "blog/",
    ...posts.map((p) => "blog/" + p.slug + "/"),
  ];
  const entries = routes.map((route) => {
    const url = new URL(import.meta.env.BASE_URL + route, site);
    return "<url><loc>" + url.href + "</loc></url>";
  });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      entries.join("\n") +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
