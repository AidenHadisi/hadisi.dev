import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error("The RSS feed requires an Astro site URL.");

  const posts = await getCollection("blog");

  return rss({
    title: "Aiden Hadisi",
    description: "Writing on software engineering and AI/ML.",
    site,
    items: posts
      .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
      .map(({ id, data }) => ({
        ...data,
        link: `/blog/${id}/`,
      })),
  });
};
