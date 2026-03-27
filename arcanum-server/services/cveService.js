/**
 * Arcanum — NVD CVE Service
 * Uses NIST NVD API 2.0 for recent CVE data
 */

const NVD_BASE = 'https://services.nvd.nist.gov/rest/json/cves/2.0';

// Cache for CVE data
let cveCache = { data: [], timestamp: 0 };
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes (NVD rate limits are strict)

/**
 * Fetch recent CVEs from NVD
 */
async function fetchRecentCVEs(limit = 20) {
  if (cveCache.data.length > 0 && (Date.now() - cveCache.timestamp) < CACHE_TTL) {
    return cveCache.data;
  }

  try {
    // Fetch CVEs published in the last 7 days
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const params = new URLSearchParams({
      pubStartDate: weekAgo.toISOString().replace('Z', '+00:00'),
      pubEndDate: now.toISOString().replace('Z', '+00:00'),
      resultsPerPage: String(limit),
    });

    const res = await fetch(`${NVD_BASE}?${params}`, {
      headers: {
        'User-Agent': 'Arcanum/1.0 (Security News Aggregator)',
        'Accept': 'application/json',
      },
    });

    if (!res.ok) throw new Error(`NVD API ${res.status}`);
    const data = await res.json();

    const articles = (data.vulnerabilities || []).map(vuln => {
      const cve = vuln.cve;
      const desc = (cve.descriptions || []).find(d => d.lang === 'en');
      const metrics = cve.metrics?.cvssMetricV31?.[0] || cve.metrics?.cvssMetricV2?.[0];
      const severity = metrics?.cvssData?.baseSeverity || 'UNKNOWN';
      const score = metrics?.cvssData?.baseScore || 'N/A';

      return {
        id: cve.id,
        title: `${cve.id} — ${severity} (${score})`,
        link: `https://nvd.nist.gov/vuln/detail/${cve.id}`,
        source: 'NVD NIST',
        category: 'cve',
        pubDate: cve.published || new Date().toISOString(),
        excerpt: desc?.value ? desc.value.slice(0, 200) + '...' : 'No description available',
        read: false,
        meta: {
          severity,
          score,
          cveId: cve.id,
        },
      };
    });

    cveCache = { data: articles, timestamp: Date.now() };
    return articles;
  } catch (error) {
    console.error(`[CVE ERR] NVD: ${error.message}`);
    return cveCache.data || [];
  }
}

module.exports = { fetchRecentCVEs };
