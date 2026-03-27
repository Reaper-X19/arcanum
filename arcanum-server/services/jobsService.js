/**
 * Arcanum — Jobs Service
 * Aggregates job listings from free APIs: Arbeitnow, Remotive, HN Who's Hiring
 */

const { fetchWhoIsHiring } = require('./hnService');

let jobsCache = { data: [], timestamp: 0 };
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

/**
 * Fetch jobs from Arbeitnow API (free, no auth)
 */
async function fetchArbeitnow() {
  try {
    const res = await fetch('https://www.arbeitnow.com/api/job-board-api');
    if (!res.ok) throw new Error(`Arbeitnow API ${res.status}`);
    const data = await res.json();

    return (data.data || []).slice(0, 15).map(job => ({
      id: `arbeitnow-${job.slug}`,
      title: job.title || 'Untitled Position',
      link: job.url || '#',
      source: 'Arbeitnow',
      category: 'jobs',
      pubDate: job.created_at || new Date().toISOString(),
      excerpt: `${job.company_name || 'Unknown'} — ${job.location || 'Remote'} | ${(job.tags || []).join(', ')}`,
      read: false,
      meta: {
        company: job.company_name,
        location: job.location,
        remote: job.remote,
        tags: job.tags,
      },
    }));
  } catch (error) {
    console.error(`[JOBS ERR] Arbeitnow: ${error.message}`);
    return [];
  }
}

/**
 * Fetch jobs from Remotive API (free, no auth)
 */
async function fetchRemotive() {
  try {
    const res = await fetch(
      'https://remotive.com/api/remote-jobs?category=software-dev&limit=15'
    );
    if (!res.ok) throw new Error(`Remotive API ${res.status}`);
    const data = await res.json();

    return (data.jobs || []).map(job => ({
      id: `remotive-${job.id}`,
      title: job.title || 'Untitled Position',
      link: job.url || '#',
      source: 'Remotive',
      category: 'jobs',
      pubDate: job.publication_date || new Date().toISOString(),
      excerpt: `${job.company_name || 'Unknown'} — ${job.candidate_required_location || 'Worldwide'} | ${job.job_type || 'Full-time'}`,
      read: false,
      meta: {
        company: job.company_name,
        location: job.candidate_required_location,
        salary: job.salary,
        jobType: job.job_type,
      },
    }));
  } catch (error) {
    console.error(`[JOBS ERR] Remotive: ${error.message}`);
    return [];
  }
}

/**
 * Fetch all job listings from all sources
 */
async function fetchAllJobs() {
  if (jobsCache.data.length > 0 && (Date.now() - jobsCache.timestamp) < CACHE_TTL) {
    return jobsCache.data;
  }

  const [hnJobs, arbeitnowJobs, remotiveJobs] = await Promise.allSettled([
    fetchWhoIsHiring(5),
    fetchArbeitnow(),
    fetchRemotive(),
  ]);

  const allJobs = [
    ...(hnJobs.status === 'fulfilled' ? hnJobs.value : []),
    ...(arbeitnowJobs.status === 'fulfilled' ? arbeitnowJobs.value : []),
    ...(remotiveJobs.status === 'fulfilled' ? remotiveJobs.value : []),
  ];

  allJobs.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  jobsCache = { data: allJobs, timestamp: Date.now() };
  return allJobs;
}

module.exports = { fetchAllJobs, fetchArbeitnow, fetchRemotive };
