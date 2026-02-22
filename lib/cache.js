import axios from 'axios'

// Simple in-memory cache
const cache = new Map()

/**
 * Throttled and Cached GET Request
 * @param {string} url - API Endpoint
 * @param {object} params - Axios params
 * @param {number} ttl - Time to live in ms (default 5 mins)
 */
export async function getCached(url, params = {}, ttl = 300000) {
  // Create cache key based on URL and params
  const keyStr = JSON.stringify({ url, params })
  const cacheKey = typeof btoa === 'function' ? btoa(keyStr) : Buffer.from(keyStr).toString('base64')
  
  const cached = cache.get(cacheKey)
  if (cached && Date.now() - cached.timestamp < ttl) {
    return cached.data
  }

  try {
    const response = await axios.get(url, { params })
    cache.set(cacheKey, {
      timestamp: Date.now(),
      data: response.data
    })
    return response.data
  } catch (error) {
    console.error(`Cache Miss Error on ${url}:`, error.message)
    // If we have a stale cache, return it on error as fallback
    if (cached) return cached.data
    throw error
  }
}

export function clearCache() {
  cache.clear()
}
