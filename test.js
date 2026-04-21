const RedditScout = require("./src/redditScout");

async function main() {
  const scout = new RedditScout();

  scout.setTargeting({
    subreddits: ["SEO", "startups", "Entrepreneur"],
    keywords: ["AI blogging platform", "SEO automation"],
  });

  const report = await scout.generateReport();

  console.log(JSON.stringify(report, null, 2));
}

main();
