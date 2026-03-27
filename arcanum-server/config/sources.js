/**
 * Arcanum — Master Feed Source Configuration
 * Comprehensive source list across 10 categories
 * Each source: { name, url, type: 'rss' | 'api', category }
 */

const CATEGORIES = {
  ai: {
    id: 'ai',
    label: 'AI News',
    tag: '[AI]',
    color: '#00d4ff',
    sources: [
      { name: 'MIT Technology Review AI', url: 'https://www.technologyreview.com/feed/', type: 'rss' },
      { name: 'VentureBeat AI', url: 'https://venturebeat.com/category/ai/feed/', type: 'rss' },
      { name: 'Hugging Face Blog', url: 'https://huggingface.co/blog/feed.xml', type: 'rss' },
      { name: 'OpenAI Blog', url: 'https://openai.com/blog/rss.xml', type: 'rss' },
      { name: 'Google AI Blog', url: 'https://blog.google/technology/ai/rss/', type: 'rss' },
      { name: 'Towards Data Science', url: 'https://towardsdatascience.com/feed', type: 'rss' },
      { name: 'The Batch (deeplearning.ai)', url: 'https://www.deeplearning.ai/the-batch/feed/', type: 'rss' },
      { name: 'Anthropic Research', url: 'https://www.anthropic.com/feed.xml', type: 'rss' },
    ]
  },

  cve: {
    id: 'cve',
    label: 'Zero-days & CVEs',
    tag: '[CVE]',
    color: '#ff4757',
    sources: [
      { name: 'NVD NIST', url: 'https://services.nvd.nist.gov/rest/json/cves/2.0', type: 'api' },
      { name: 'Bleeping Computer', url: 'https://www.bleepingcomputer.com/feed/', type: 'rss' },
      { name: 'The Hacker News', url: 'https://feeds.feedburner.com/TheHackersNews', type: 'rss' },
      { name: 'Exploit-DB', url: 'https://www.exploit-db.com/rss.xml', type: 'rss' },
      { name: 'CISA Alerts', url: 'https://www.cisa.gov/cybersecurity-advisories/all.xml', type: 'rss' },
      { name: 'SecurityFocus', url: 'https://www.securityfocus.com/rss/vulnerabilities.xml', type: 'rss' },
    ]
  },

  tool: {
    id: 'tool',
    label: 'New Hacking Tools',
    tag: '[TOOL]',
    color: '#ffa502',
    sources: [
      { name: 'Kali Linux Blog', url: 'https://www.kali.org/blog/index.xml', type: 'rss' },
      { name: 'PortSwigger Research', url: 'https://portswigger.net/research/rss', type: 'rss' },
      { name: 'OffSec Blog', url: 'https://www.offsec.com/blog/feed/', type: 'rss' },
      { name: 'GitHub Trending (Security)', url: 'https://mshibanami.github.io/GitHubTrendingRSS/weekly/all.xml', type: 'rss' },
      { name: 'Kitploit', url: 'https://www.kitploit.com/feeds/posts/default?alt=rss', type: 'rss' },
      { name: 'Hak5 Blog', url: 'https://shop.hak5.org/blogs/news.atom', type: 'rss' },
      { name: 'Black Hills InfoSec', url: 'https://www.blackhillsinfosec.com/feed/', type: 'rss' },
    ]
  },

  sec: {
    id: 'sec',
    label: 'General Cybersecurity',
    tag: '[SEC]',
    color: '#00ff41',
    sources: [
      { name: 'Krebs on Security', url: 'https://krebsonsecurity.com/feed/', type: 'rss' },
      { name: 'Dark Reading', url: 'https://www.darkreading.com/rss/all.xml', type: 'rss' },
      { name: 'SANS ISC', url: 'https://isc.sans.edu/rssfeed.xml', type: 'rss' },
      { name: 'Threatpost', url: 'https://threatpost.com/feed/', type: 'rss' },
      { name: 'Schneier on Security', url: 'https://www.schneier.com/feed/', type: 'rss' },
      { name: 'SC Magazine', url: 'https://www.scmagazine.com/rss', type: 'rss' },
      { name: 'Graham Cluley', url: 'https://grahamcluley.com/feed/', type: 'rss' },
      { name: 'CSO Online', url: 'https://www.csoonline.com/feed/', type: 'rss' },
    ]
  },

  dev: {
    id: 'dev',
    label: 'Programming & Engineering',
    tag: '[DEV]',
    color: '#7bed9f',
    sources: [
      { name: 'Hacker News', url: 'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=30', type: 'api' },
      { name: 'Lobsters', url: 'https://lobste.rs/rss', type: 'rss' },
      { name: 'Dev.to', url: 'https://dev.to/feed', type: 'rss' },
      { name: 'The Pragmatic Engineer', url: 'https://newsletter.pragmaticengineer.com/feed', type: 'rss' },
      { name: 'InfoQ', url: 'https://feed.infoq.com/', type: 'rss' },
      { name: 'Martin Fowler', url: 'https://martinfowler.com/feed.atom', type: 'rss' },
      { name: 'Julia Evans', url: 'https://jvns.ca/atom.xml', type: 'rss' },
      { name: 'Coding Horror', url: 'https://blog.codinghorror.com/rss/', type: 'rss' },
      { name: 'Joel on Software', url: 'https://www.joelonsoftware.com/feed/', type: 'rss' },
    ]
  },

  sys: {
    id: 'sys',
    label: 'Linux & Systems',
    tag: '[SYS]',
    color: '#ffc048',
    sources: [
      { name: 'LWN.net', url: 'https://lwn.net/headlines/rss', type: 'rss' },
      { name: 'Phoronix', url: 'https://www.phoronix.com/rss.php', type: 'rss' },
      { name: 'ArchLinux News', url: 'https://archlinux.org/feeds/news/', type: 'rss' },
      { name: 'It\'s FOSS', url: 'https://itsfoss.com/feed/', type: 'rss' },
      { name: 'Linux Today', url: 'https://www.linuxtoday.com/feed/', type: 'rss' },
      { name: 'OMG! Ubuntu!', url: 'https://www.omgubuntu.co.uk/feed', type: 'rss' },
      { name: 'Fedora Magazine', url: 'https://fedoramagazine.org/feed/', type: 'rss' },
      { name: 'Brendan Gregg Blog', url: 'https://www.brendangregg.com/blog/rss.xml', type: 'rss' },
    ]
  },

  xploit: {
    id: 'xploit',
    label: 'Security & Exploitation',
    tag: '[XPLOIT]',
    color: '#ff6b6b',
    sources: [
      { name: 'Project Zero', url: 'https://googleprojectzero.blogspot.com/feeds/posts/default?alt=rss', type: 'rss' },
      { name: 'Trail of Bits', url: 'https://blog.trailofbits.com/feed/', type: 'rss' },
      { name: 'Rapid7 Blog', url: 'https://blog.rapid7.com/rss/', type: 'rss' },
      { name: 'Mandiant (Google)', url: 'https://www.mandiant.com/resources/blog/rss.xml', type: 'rss' },
      { name: 'SpecterOps', url: 'https://posts.specterops.io/feed', type: 'rss' },
      { name: 'Crowdstrike Blog', url: 'https://www.crowdstrike.com/blog/feed/', type: 'rss' },
      { name: 'Synack Blog', url: 'https://www.synack.com/blog/feed/', type: 'rss' },
      { name: 'HackTricks', url: 'https://book.hacktricks.xyz/changelog/feed', type: 'rss' },
    ]
  },

  tech: {
    id: 'tech',
    label: 'Big Tech Updates',
    tag: '[TECH]',
    color: '#70a1ff',
    sources: [
      { name: 'Google Blog', url: 'https://blog.google/rss/', type: 'rss' },
      { name: 'AWS News', url: 'https://aws.amazon.com/blogs/aws/feed/', type: 'rss' },
      { name: 'Meta Engineering', url: 'https://engineering.fb.com/feed/', type: 'rss' },
      { name: 'Netflix Tech Blog', url: 'https://netflixtechblog.com/feed', type: 'rss' },
      { name: 'Uber Engineering', url: 'https://eng.uber.com/feed/', type: 'rss' },
      { name: 'Microsoft DevBlogs', url: 'https://devblogs.microsoft.com/feed/', type: 'rss' },
      { name: 'Cloudflare Blog', url: 'https://blog.cloudflare.com/rss/', type: 'rss' },
      { name: 'GitHub Blog', url: 'https://github.blog/feed/', type: 'rss' },
      { name: 'Stripe Engineering', url: 'https://stripe.com/blog/engineering/feed', type: 'rss' },
    ]
  },

  jobs: {
    id: 'jobs',
    label: 'Jobs & Internships',
    tag: '[JOBS]',
    color: '#2ed573',
    sources: [
      { name: 'HN Who\'s Hiring', url: 'https://hn.algolia.com/api/v1/search?query=who%20is%20hiring&tags=story&hitsPerPage=5', type: 'api' },
      { name: 'Arbeitnow', url: 'https://www.arbeitnow.com/api/job-board-api', type: 'api' },
      { name: 'Remotive', url: 'https://remotive.com/api/remote-jobs?category=software-dev&limit=20', type: 'api' },
      { name: 'Dice', url: 'https://www.dice.com/rss/index.xml', type: 'rss' },
      { name: 'We Work Remotely', url: 'https://weworkremotely.com/categories/remote-programming-jobs.rss', type: 'rss' },
      { name: 'Crypto Jobs', url: 'https://crypto.jobs/rss', type: 'rss' },
    ]
  },

  cp: {
    id: 'cp',
    label: 'Competitive Programming',
    tag: '[CP]',
    color: '#eccc68',
    sources: [
      { name: 'Codeforces Blog', url: 'https://codeforces.com/blog/rss', type: 'rss' },
      { name: 'USACO', url: 'http://www.usaco.org/current/data/rss_feed.xml', type: 'rss' },
      { name: 'AtCoder Posts', url: 'https://atcoder.jp/posts/rss', type: 'rss' },
      { name: 'CP Algorithms', url: 'https://cp-algorithms.com/feed.xml', type: 'rss' },
      { name: 'CSES News', url: 'https://cses.fi/rss.xml', type: 'rss' },
      { name: 'LeetCode Discuss', url: 'https://leetcode.com/discuss/feed/', type: 'rss' },
    ]
  }
};

module.exports = { CATEGORIES };
