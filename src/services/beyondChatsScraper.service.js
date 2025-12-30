import axios from "axios";
import * as cheerio from "cheerio";

import slugify from "slugify";

const BASE_URL = "https://beyondchats.com";

export async function scrapeOldestArticles() {
  const { data } = await axios.get(`${BASE_URL}/blogs/`);
  const $ = cheerio.load(data);

  let lastPage = 1;
  $(".pagination a").each((_, el) => {
    const num = parseInt($(el).text().trim());
    if (!isNaN(num)) lastPage = Math.max(lastPage, num);
  });

  const { data: lastHtml } = await axios.get(`${BASE_URL}/blogs/page/${lastPage}/`);
  const $$ = cheerio.load(lastHtml);

  const links = [];
  $$(".blog-item a").each((_, el) => {
    const href = $$(el).attr("href");
    if (href?.includes("/blogs/")) links.push(href);
  });

  const articles = [];
  for (const link of [...new Set(links)].slice(-5)) {
    const url = link.startsWith("http") ? link : BASE_URL + link;
    const { data } = await axios.get(url);
    const $a = cheerio.load(data);
    const title = $a("h1").first().text().trim();
    const content = $a(".blog-content, article").first();
    const text = content.text().replace(/\s+/g," ").trim();

    articles.push({
      title,
      slug: slugify(title,{lower:true}),
      originalUrl: url,
      originalContentHtml: content.html(),
      originalContentText: text
    });
  }
  return articles;
}