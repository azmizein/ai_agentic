const axios = require('axios');

// Simple In-Memory Cache
let cachedCompanies = [];
let lastFetched = 0;
const CACHE_DURATION = 1000 * 60 * 60; // 1 Hour

/**
 * Discovery Service: Uses the GitHub Search API to find 10 real-world 
 * SaaS/Tech "Products" or startups from their public repositories.
 */
async function discoverCompanies(forceIgnoreCache = false) {
  const now = Date.now();
  if (!forceIgnoreCache && cachedCompanies.length > 0 && (now - lastFetched < CACHE_DURATION)) {
    console.log('--- Discovery Agent: Returning cached results to optimize cost/rate-limit ---');
    return cachedCompanies;
  }

  try {
    console.log('--- Discovery Agent: Fetching real data via GitHub Public API ---');
    
    // Search for repositories tagged as "saas" or "startup" or "product"
    // Sorted by stars to find active, legitimate projects/companies
    const response = await axios.get('https://api.github.com/search/repositories', {
      params: {
        q: 'topic:saas topic:startup',
        sort: 'stars',
        order: 'desc',
        per_page: 15
      },
      headers: {
        'User-Agent': 'Jackson-AI-Research-Agent'
      }
    });

    const items = response.data.items || [];
    
    // Filter and map to our Company structure
    const discovered = items
      .filter(repo => repo.name && repo.description && repo.homepage)
      .slice(0, 10) // We only need 10
      .map(repo => ({
        name: repo.name.charAt(0).toUpperCase() + repo.name.slice(1).replace(/-/g, ' '),
        website: repo.homepage,
        description: repo.description
      }));

    if (discovered.length < 10) {
      console.warn('--- Discovery Agent: Note: Found fewer than 10 companies with direct websites. Adjusting... ---');
    }

    // Update Cache
    cachedCompanies = discovered;
    lastFetched = now;

    return discovered;
  } catch (error) {
    console.error('Discovery Error:', error.message);
    // Fallback if API fails (rate limits, etc.)
    return [];
  }
}

module.exports = {
  discoverCompanies
};
