# Reddit Targeting Scout

## Objective

Build a **subreddit targeting scout** — a tool that identifies the best subreddits and posts to engage with for promoting an AI-powered SEO blogging platform.

**Scenario:** You're building a Reddit GTM engine for NEXTSEO, an AI-powered blogging platform that automatically creates and publishes SEO-optimized content on your domain. Your first task is to build the targeting layer that discovers where to engage on Reddit.

## Time

You have **30 minutes**.

Recommended split: ~5 min reading + planning, ~25 min implementation.

## Requirements

Implement the following methods on the `RedditScout` class in `src/redditScout.js`:

### `setTargeting(config)` — Define targeting strategy

- Accepts a config object with `subreddits` (string array), `keywords` (string array), and optional `filters`
- Stores the config for use by `generateReport()`
- **Validates input** — should throw if subreddits array is empty
- Choose your subreddits and keywords wisely — they reveal your GTM thinking

### `fetchSubredditPosts(subreddit, options)` — Fetch posts from Reddit

- Fetches posts from `https://www.reddit.com/r/{subreddit}/{sort}.json`
- **Options:** `sort` ('hot', 'new', 'top' — default 'hot'), `limit` (default 25)
- **Must set a `User-Agent` header** (Reddit blocks requests without one)
- Returns an array of post objects with fields: `title`, `score`, `author`, `num_comments`, `created_utc`, `permalink`, `subreddit`, `selftext`
- Handle errors gracefully (invalid subreddit, network issues)

### `searchPosts(query, options)` — Search across Reddit

- Searches `https://www.reddit.com/search.json?q={query}`
- **Options:** `sort` ('relevance', 'hot', 'top', 'new'), `time` ('hour', 'day', 'week', 'month', 'year', 'all'), `limit`
- Returns same post shape as `fetchSubredditPosts()`

### `scorePost(post)` — Score a post's relevance (0-100)

- Takes a post object and returns a relevance score from 0 to 100
- Consider factors like: engagement (upvotes, comments), recency, keyword relevance to SEO/blogging/content marketing, subreddit fit
- Higher-engagement posts should score higher than dead posts

### `generateReport()` — Execute targeting and generate report

- Fetches posts from each configured subreddit
- Searches for each configured keyword
- Scores all discovered posts using `scorePost()`
- Returns a structured report:
  ```json
  {
    "subreddits": ["startups", "SEO"],
    "keywords": ["AI blogging platform"],
    "posts": [
      {
        "title": "...",
        "score": 150,
        "relevanceScore": 85,
        "subreddit": "startups",
        ...
      }
    ],
    "totalPosts": 42,
    "generatedAt": "2026-04-15T..."
  }
  ```
- Posts should be sorted by `relevanceScore` descending
- The `subreddits` and `keywords` fields should reflect your `setTargeting()` config

## Reddit API Quick Reference

Reddit has public `.json` endpoints that require **no authentication**:

```
GET https://www.reddit.com/r/{subreddit}/hot.json?limit=25
GET https://www.reddit.com/r/{subreddit}/new.json?limit=10
GET https://www.reddit.com/search.json?q=AI+blogging+SEO&sort=relevance&t=week&limit=25
```

**Required headers:**
- `User-Agent` — e.g., `'RedditScout/1.0'`. Reddit blocks requests without one.
- `Accept` — Reddit may return 403 without a proper Accept header. Use a browser-like value: `'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'`

**Response structure:** Posts are nested under `data.children[].data`:
```json
{
  "data": {
    "children": [
      {
        "kind": "t3",
        "data": {
          "title": "Post title",
          "score": 150,
          "author": "username",
          "num_comments": 45,
          "created_utc": 1713200000,
          "permalink": "/r/startups/comments/...",
          "subreddit": "startups",
          "selftext": "Post body text"
        }
      }
    ]
  }
}
```

**Rate limit:** ~10 requests per minute (unauthenticated). Plenty for this exercise.

## Getting Started

1. Run `npm install`
2. Open `src/redditScout.js` — all method stubs are provided
3. Run the public tests: `npm test`
4. Implement each method, running tests as you go

## Hints

- Start with `fetchSubredditPosts()` — once you can fetch and parse Reddit JSON, the rest builds on it
- `searchPosts()` uses a very similar pattern to `fetchSubredditPosts()`
- For `scorePost()`, think about what makes a post valuable for GTM outreach
- `generateReport()` ties everything together — fetch, search, score, sort
- Deduplicate posts that appear in multiple fetches (same post from subreddit fetch + search)

## Evaluation

You will be graded on:

- **API Integration:** Does your code correctly fetch and parse Reddit data?
- **Post Scoring:** Does your scoring algorithm meaningfully rank posts?
- **Report Quality:** Does `generateReport()` return complete, well-structured results?
- **Error Handling:** Does your code handle edge cases (invalid subreddit, rate limits, empty results)?
- **Targeting Strategy:** Which subreddits and keywords did you choose in `setTargeting()`? This is reviewed by a human.
