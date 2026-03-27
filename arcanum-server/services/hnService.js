/**
 * Arcanum — Hacker News Service
 * Uses Algolia HN API for front-page stories and "Who's Hiring" threads
 */

const ALGOLIA_BASE = 'https://hn.algolia.com/api/v1';

/**
 * Fetch HN front page stories
 */
async function fetchHNFrontPage(limit = 30) {
  try {
    const res = await fetch(
      `${ALGOLIA_BASE}/search?tags=front_page&hitsPerPage=${limit}`
    );
    if (!res.ok) throw new Error(`HN API ${res.status}`);
    const data = await res.json();

    return (data.hits || []).map(hit => ({
      id: `hn-${hit.objectID}`,
      title: hit.title || 'Untitled',
      link: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
      source: 'Hacker News',
      category: 'dev',
      pubDate: hit.created_at || new Date().toISOString(),
      excerpt: `${hit.points || 0} points | ${hit.num_comments || 0} comments`,
      read: false,
      meta: {
        points: hit.points,
        comments: hit.num_comments,
        hnLink: `https://news.ycombinator.com/item?id=${hit.objectID}`,
      },
    }));
  } catch (error) {
    console.error(`[HN ERR] Front page: ${error.message}`);
    return [];
  }
}

/**
 * Fetch "Who's Hiring" threads from HN
 */
async function fetchWhoIsHiring(limit = 5) {
  try {
    const res = await fetch(
      `${ALGOLIA_BASE}/search?query=%22who%20is%20hiring%22&tags=story&hitsPerPage=${limit}`
    );
    if (!res.ok) throw new Error(`HN Jobs API ${res.status}`);
    const data = await res.json();

    return (data.hits || []).map(hit => ({
      id: `hn-jobs-${hit.objectID}`,
      title: hit.title || 'Who is Hiring?',
      link: `https://news.ycombinator.com/item?id=${hit.objectID}`,
      source: 'HN Who\'s Hiring',
      category: 'jobs',
      pubDate: hit.created_at || new Date().toISOString(),
      excerpt: `${hit.num_comments || 0} job postings — Browse the thread for opportunities`,
      read: false,
      meta: {
        comments: hit.num_comments,
        hnLink: `https://news.ycombinator.com/item?id=${hit.objectID}`,
      },
    }));
  } catch (error) {
    console.error(`[HN ERR] Who's Hiring: ${error.message}`);
    return [];
  }
}

/**
 * Search HN stories by keyword
 */
async function searchHN(query, limit = 20) {
  try {
    const res = await fetch(
      `${ALGOLIA_BASE}/search?query=${encodeURIComponent(query)}&tags=story&hitsPerPage=${limit}`
    );
    if (!res.ok) throw new Error(`HN Search API ${res.status}`);
    const data = await res.json();

    return (data.hits || []).map(hit => ({
      id: `hn-${hit.objectID}`,
      title: hit.title || 'Untitled',
      link: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
      source: 'Hacker News',
      category: 'dev',
      pubDate: hit.created_at || new Date().toISOString(),
      excerpt: `${hit.points || 0} points | ${hit.num_comments || 0} comments`,
      read: false,
    }));
  } catch (error) {
    console.error(`[HN ERR] Search: ${error.message}`);
    return [];
  }
}

module.exports = { fetchHNFrontPage, fetchWhoIsHiring, searchHN };
