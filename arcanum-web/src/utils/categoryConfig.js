/**
 * Arcanum — Category Configuration
 * Maps category IDs to display metadata
 */

export const CATEGORIES = [
  { id: 'ai', label: 'AI News', tag: '[AI]', color: '#00d4ff', icon: '🧠' },
  { id: 'cve', label: 'Zero-days & CVEs', tag: '[CVE]', color: '#ff4757', icon: '🔓' },
  { id: 'tool', label: 'Hacking Tools', tag: '[TOOL]', color: '#ffa502', icon: '🔧' },
  { id: 'sec', label: 'Cybersecurity', tag: '[SEC]', color: '#00ff41', icon: '🛡️' },
  { id: 'dev', label: 'Programming', tag: '[DEV]', color: '#7bed9f', icon: '💻' },
  { id: 'sys', label: 'Linux & Systems', tag: '[SYS]', color: '#ffc048', icon: '🐧' },
  { id: 'xploit', label: 'Exploitation', tag: '[XPLOIT]', color: '#ff6b6b', icon: '💀' },
  { id: 'tech', label: 'Big Tech', tag: '[TECH]', color: '#70a1ff', icon: '🏢' },
  { id: 'jobs', label: 'Jobs', tag: '[JOBS]', color: '#2ed573', icon: '💼' },
  { id: 'cp', label: 'Competitive Prog', tag: '[CP]', color: '#eccc68', icon: '🏆' },
];

export function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[0];
}

export function getCategoryColor(id) {
  const cat = getCategoryById(id);
  return cat.color;
}

export const API_BASE = '/api';
