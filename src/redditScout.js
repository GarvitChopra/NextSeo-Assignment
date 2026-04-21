/**
 * RedditScout - A subreddit targeting scout for GTM engagement
 *
 * Build a tool that identifies the best subreddits and posts to engage with
 * for promoting an AI-powered SEO blogging platform.
 *
 * Reddit has public .json endpoints that require no authentication:
 *   - https://www.reddit.com/r/{subreddit}/hot.json
 *   - https://www.reddit.com/r/{subreddit}/search.json?q={query}
 *   - Requires a User-Agent header
 *
 * Implement all methods below according to the README specifications.
 */
class RedditScout {
  constructor() {
    // TODO: Initialize your data structures (targeting config, results cache, etc.)
    // Hint: You'll need headers for Reddit requests (User-Agent + Accept)
  }

  /**
   * Define the targeting strategy for this scout.
   *
   * @param {Object} config - Targeting configuration
   * @param {string[]} config.subreddits - List of subreddits to target
   * @param {string[]} config.keywords - Keywords to search for
   * @param {Object} [config.filters] - Optional filters (minScore, timeRange, etc.)
   * @throws {Error} If config is invalid (e.g., empty subreddits array)
   */
  setTargeting(config) {
    throw new Error('Not implemented: setTargeting');
  }

  /**
   * Fetch posts from a subreddit using Reddit's public .json API.
   *
   * @param {string} subreddit - Subreddit name (without r/ prefix)
   * @param {Object} [options] - Fetch options
   * @param {string} [options.sort='hot'] - Sort order: 'hot', 'new', 'top'
   * @param {number} [options.limit=25] - Number of posts to fetch
   * @returns {Promise<Object[]>} Array of post objects with fields:
   *   title, score, author, num_comments, created_utc, permalink, subreddit, selftext
   */
  async fetchSubredditPosts(subreddit, options = {}) {
    throw new Error('Not implemented: fetchSubredditPosts');
  }

  /**
   * Search Reddit posts matching a query.
   *
   * @param {string} query - Search query string
   * @param {Object} [options] - Search options
   * @param {string} [options.sort='relevance'] - Sort: 'relevance', 'hot', 'top', 'new'
   * @param {string} [options.time='week'] - Time filter: 'hour', 'day', 'week', 'month', 'year', 'all'
   * @param {number} [options.limit=25] - Number of results
   * @returns {Promise<Object[]>} Array of post objects (same shape as fetchSubredditPosts)
   */
  async searchPosts(query, options = {}) {
    throw new Error('Not implemented: searchPosts');
  }

  /**
   * Score a post's relevance for GTM engagement (0-100).
   *
   * Consider factors like: engagement (upvotes, comments), recency,
   * keyword relevance to SEO/blogging/content marketing, subreddit relevance, etc.
   *
   * @param {Object} post - A post object from fetchSubredditPosts or searchPosts
   * @returns {number} Relevance score from 0 to 100
   */
  scorePost(post) {
    throw new Error('Not implemented: scorePost');
  }

  /**
   * Execute the configured targeting strategy and generate a report.
   *
   * This method should:
   * 1. Fetch posts from each configured subreddit
   * 2. Search for each configured keyword
   * 3. Score all discovered posts
   * 4. Return a structured report sorted by relevance
   *
   * @returns {Promise<Object>} Report object with shape:
   *   {
   *     subreddits: string[],     // which subreddits were targeted
   *     keywords: string[],       // which keywords were searched
   *     posts: Object[],          // all posts found, each with a `relevanceScore` field, sorted desc
   *     totalPosts: number,       // total posts found
   *     generatedAt: string       // ISO timestamp
   *   }
   */
  async generateReport() {
    throw new Error('Not implemented: generateReport');
  }
}

module.exports = RedditScout;
