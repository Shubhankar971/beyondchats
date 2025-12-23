async function scrape(url) {
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);
  return $('article').text();
}

const contents = await Promise.all(links.map(l => scrape(l.link)));
