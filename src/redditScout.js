class RedditScout {
  constructor() {
    this.targeting = {
      subreddits: [],
      keywords: [],
      filters: {},
    };

    this.headers = {
      "User-Agent": "RedditScout/1.0",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    };
  }

  /**
   * Define the targeting strategy for this scout.
   */
  setTargeting(config = {}) {
    const { subreddits = [], keywords = [], filters = {} } = config;

    if (!Array.isArray(subreddits) || subreddits.length === 0) {
      throw new Error("At least one subreddit is required");
    }

    if (!Array.isArray(keywords)) {
      throw new Error("Keywords must be an array");
    }

    this.targeting = {
      subreddits,
      keywords,
      filters,
    };

    return this.targeting;
  }

  /**
   * Fetch posts from a subreddit using Reddit's public .json API.
   */
  async fetchSubredditPosts(subreddit, options = {}) {
    const { sort = "hot", limit = 25 } = options;

    const validSorts = ["hot", "new", "top"];
    const safeSort = validSorts.includes(sort) ? sort : "hot";

    try {
      const url = `https://www.reddit.com/r/${subreddit}/${safeSort}.json?limit=${limit}`;

      const response = await fetch(url, {
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch subreddit: ${subreddit}`);
      }

      const json = await response.json();

      if (!json?.data?.children) {
        return [];
      }

      return json.data.children.map((child) => {
        const post = child.data;

        return {
          title: post.title || "",
          score: post.score || 0,
          author: post.author || "",
          num_comments: post.num_comments || 0,
          created_utc: post.created_utc || 0,
          permalink: post.permalink
            ? `https://www.reddit.com${post.permalink}`
            : "",
          subreddit: post.subreddit || subreddit,
          selftext: post.selftext || "",
        };
      });
    } catch (error) {
      return [];
    }
  }

  /**
   * Search Reddit posts matching a query.
   */
  async searchPosts(query, options = {}) {
    const { sort = "relevance", time = "week", limit = 25 } = options;

    try {
      const params = new URLSearchParams({
        q: query,
        sort,
        t: time,
        limit: String(limit),
      });

      const response = await fetch(
        `https://www.reddit.com/search.json?${params.toString()}`,
        {
          headers: this.headers,
        },
      );

      if (!response.ok) {
        throw new Error(`Failed to search Reddit for query: ${query}`);
      }

      const json = await response.json();

      if (!json?.data?.children) {
        return [];
      }

      return json.data.children.map((child) => {
        const post = child.data;

        return {
          title: post.title || "",
          score: post.score || 0,
          author: post.author || "",
          num_comments: post.num_comments || 0,
          created_utc: post.created_utc || 0,
          permalink: post.permalink
            ? `https://www.reddit.com${post.permalink}`
            : "",
          subreddit: post.subreddit || "",
          selftext: post.selftext || "",
        };
      });
    } catch (error) {
      return [];
    }
  }

  /**
   * Score a post's relevance for GTM engagement (0-100).
   */
  scorePost(post) {
    let relevanceScore = 0;

    const text = `${post.title} ${post.selftext}`.toLowerCase();

    const relevantKeywords = [
      "seo",
      "blog",
      "blogging",
      "content",
      "content marketing",
      "organic traffic",
      "keyword research",
      "ai",
      "marketing",
      "copywriting",
      "growth",
      "startup",
      "saas",
    ];

    const relevantSubreddits = [
      "seo",
      "bigseo",
      "content_marketing",
      "copywriting",
      "entrepreneur",
      "startups",
      "marketing",
      "smallbusiness",
      "saas",
      "freelancewriters",
    ];

    const keywordMatches = relevantKeywords.filter((keyword) =>
      text.includes(keyword),
    ).length;

    relevanceScore += Math.min(keywordMatches * 8, 40);

    const engagementScore = Math.min(post.score / 10, 20);
    const commentScore = Math.min(post.num_comments / 5, 20);

    relevanceScore += engagementScore;
    relevanceScore += commentScore;

    const ageInDays = (Date.now() / 1000 - post.created_utc) / (60 * 60 * 24);

    if (ageInDays <= 1) {
      relevanceScore += 20;
    } else if (ageInDays <= 7) {
      relevanceScore += 15;
    } else if (ageInDays <= 30) {
      relevanceScore += 10;
    } else if (ageInDays <= 90) {
      relevanceScore += 5;
    }

    if (
      post.subreddit &&
      relevantSubreddits.includes(post.subreddit.toLowerCase())
    ) {
      relevanceScore += 15;
    }

    return Math.min(Math.round(relevanceScore), 100);
  }

  /**
   * Execute the configured targeting strategy and generate a report.
   */
  async generateReport() {
    const { subreddits, keywords } = this.targeting;

    const allPosts = [];

    for (const subreddit of subreddits) {
      const subredditPosts = await this.fetchSubredditPosts(subreddit, {
        sort: "hot",
        limit: 15,
      });

      allPosts.push(...subredditPosts);
    }

    for (const keyword of keywords) {
      const keywordPosts = await this.searchPosts(keyword, {
        sort: "relevance",
        time: "month",
        limit: 15,
      });

      allPosts.push(...keywordPosts);
    }

    const uniquePosts = Array.from(
      new Map(allPosts.map((post) => [post.permalink, post])).values(),
    );

    const scoredPosts = uniquePosts
      .map((post) => ({
        ...post,
        relevanceScore: this.scorePost(post),
      }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore);

    return {
      subreddits,
      keywords,
      posts: scoredPosts,
      totalPosts: scoredPosts.length,
      generatedAt: new Date().toISOString(),
    };
  }
}

module.exports = RedditScout;
