const { getJson } = require("serpapi");

const searchResults = await getJson({
  q: article.data.title,
  api_key: process.env.SERP_API_KEY
});

const links = searchResults.organic_results
  .filter(r => r.link.includes('blog'))
  .slice(0, 2);
