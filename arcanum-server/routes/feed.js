/**
 * Arcanum — Feed API Routes
 * GET /api/feed/:category - Fetch articles for a category
 * GET /api/feed/:category/refresh - Force refresh (bypass cache)
 * GET /api/cache/stats - Cache statistics
 */

const express = require('express');
const router = express.Router();
const { CATEGORIES } = require('../config/sources');
const { fetchCategoryFeeds, invalidateCache, getCacheStats } = require('../services/rssService');
const { fetchHNFrontPage } = require('../services/hnService');
const { fetchRecentCVEs } = require('../services/cveService');
const { fetchAllJobs } = require('../services/jobsService');

/**
 * GET /api/feed/:category
 * Returns normalized articles for a given category
 */
router.get('/feed/:category', async (req, res) => {
  const { category } = req.params;
  const config = CATEGORIES[category];

  if (!config) {
    return res.status(404).json({
      error: `[ERR] CATEGORY "${category.toUpperCase()}" NOT FOUND`,
      available: Object.keys(CATEGORIES),
    });
  }

  try {
    let articles = [];

    // Fetch RSS feeds for this category
    const rssArticles = await fetchCategoryFeeds(config.sources, category);
    articles.push(...rssArticles);

    // Add API-specific data based on category
    switch (category) {
      case 'dev': {
        const hnArticles = await fetchHNFrontPage(30);
        articles.push(...hnArticles);
        break;
      }
      case 'cve': {
        const cveArticles = await fetchRecentCVEs(20);
        articles.push(...cveArticles);
        break;
      }
      case 'jobs': {
        const jobArticles = await fetchAllJobs();
        articles.push(...jobArticles);
        break;
      }
    }

    // Deduplicate by link
    const seen = new Set();
    articles = articles.filter(article => {
      if (seen.has(article.link)) return false;
      seen.add(article.link);
      return true;
    });

    // Sort by date, newest first
    articles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const start = (page - 1) * limit;
    const paginatedArticles = articles.slice(start, start + limit);

    res.json({
      category: config.tag,
      label: config.label,
      total: articles.length,
      page,
      limit,
      hasMore: start + limit < articles.length,
      articles: paginatedArticles,
    });
  } catch (error) {
    console.error(`[FEED ERR] ${category}: ${error.message}`);
    res.status(500).json({
      error: `[ERR] FEED UNAVAILABLE FOR ${config.tag}`,
      message: error.message,
    });
  }
});

/**
 * GET /api/feed/:category/refresh
 * Force refresh bypassing cache
 */
router.get('/feed/:category/refresh', async (req, res) => {
  const { category } = req.params;
  const config = CATEGORIES[category];

  if (!config) {
    return res.status(404).json({ error: 'Category not found' });
  }

  // Invalidate all caches for this category's sources
  config.sources.forEach(source => {
    if (source.type === 'rss') {
      invalidateCache(source.url);
    }
  });

  // Redirect to normal fetch (which will now re-fetch)
  res.redirect(`/api/feed/${category}`);
});

/**
 * GET /api/categories
 * Returns all available categories with metadata
 */
router.get('/categories', (req, res) => {
  const categories = Object.entries(CATEGORIES).map(([id, config]) => ({
    id,
    label: config.label,
    tag: config.tag,
    color: config.color,
    sourceCount: config.sources.length,
  }));
  res.json({ categories });
});

/**
 * GET /api/cache/stats
 * Returns cache statistics for monitoring
 */
router.get('/cache/stats', (req, res) => {
  res.json(getCacheStats());
});

module.exports = router;
