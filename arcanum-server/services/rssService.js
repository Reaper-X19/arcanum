/**
 * Arcanum — RSS Feed Service
 * Fetches, parses, normalizes and caches RSS feeds
 * Each feed is cached independently with a 15-minute TTL
 */

const Parser = require('rss-parser');
const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'Arcanum/1.0 (News Aggregator)',
    'Accept': 'application/rss+xml, application/xml, text/xml, application/atom+xml',
  },
  customFields: {
    item: [['content:encoded', 'contentEncoded']],
  },
});

// In-memory cache: Map<url, { data, timestamp }>
const cache = new Map();
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

/**
 * Strip HTML tags from a string and truncate to max length
 */
function stripHtml(html, maxLength = 200) {
  if (!html) return '';
  const text = html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

/**
 * Normalize an RSS item into a standard article format
 */
function normalizeItem(item, sourceName, category) {
  return {
    id: item.guid || item.link || `${sourceName}-${Date.now()}-${Math.random()}`,
    title: item.title || 'Untitled',
    link: item.link || '#',
    source: sourceName,
    category,
    pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
    excerpt: stripHtml(item.contentSnippet || item.contentEncoded || item.content || item.summary || '', 200),
    read: false,
  };
}

/**
 * Fetch and parse a single RSS feed with caching
 */
async function fetchRssFeed(source, category) {
  const cacheKey = source.url;
  const cached = cache.get(cacheKey);

  if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
    return cached.data;
  }

  try {
    const feed = await parser.parseURL(source.url);
    const articles = (feed.items || []).map(item =>
      normalizeItem(item, source.name, category)
    );

    cache.set(cacheKey, { data: articles, timestamp: Date.now() });
    return articles;
  } catch (error) {
    console.error(`[RSS ERR] ${source.name}: ${error.message}`);
    // Return cached data if available, even if stale
    if (cached) {
      console.log(`[RSS FALLBACK] Using stale cache for ${source.name}`);
      return cached.data;
    }
    return [];
  }
}

/**
 * Fetch all RSS sources for a category concurrently
 * One failing source won't kill the entire category
 */
async function fetchCategoryFeeds(sources, category) {
  const rssSources = sources.filter(s => s.type === 'rss');

  const results = await Promise.allSettled(
    rssSources.map(source => fetchRssFeed(source, category))
  );

  const articles = results
    .filter(r => r.status === 'fulfilled')
    .flatMap(r => r.value);

  // Sort by publication date, newest first
  articles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  return articles;
}

/**
 * Force refresh a specific source (bypass cache)
 */
function invalidateCache(url) {
  if (url) {
    cache.delete(url);
  } else {
    cache.clear();
  }
}

/**
 * Get cache stats for monitoring
 */
function getCacheStats() {
  const entries = [];
  for (const [key, value] of cache.entries()) {
    entries.push({
      url: key,
      articles: value.data.length,
      age: Math.round((Date.now() - value.timestamp) / 1000) + 's',
      stale: (Date.now() - value.timestamp) > CACHE_TTL,
    });
  }
  return { totalEntries: cache.size, entries };
}

module.exports = {
  fetchRssFeed,
  fetchCategoryFeeds,
  invalidateCache,
  getCacheStats,
};
