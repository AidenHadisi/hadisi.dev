---
title: Why Astro for hadisi.dev
description: How Astro turns Markdown into pages and an RSS feed for this site.
pubDate: 2026-12-14
---

Astro builds the pages on hadisi.dev into HTML. Posts and projects live in Markdown files, and their metadata supplies the titles and descriptions shown on the site.

Adding a post requires a Markdown file with a title, description, and publication date. On the next build, Astro uses that file to generate the article page, add it to the blog, and include it in the RSS feed.
