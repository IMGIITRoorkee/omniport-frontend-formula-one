import axios from 'axios'

/**
 * Shared request helpers, so that components asking for the same data at the
 * same time send one request, and so that retries after a server failure wait
 * instead of hammering the server.
 */

// Requests currently on the wire, by URL
const pending = {}
// Successful responses kept for the rest of the page load, by URL
const kept = {}

/**
 * GET a URL, sharing one request between every caller that asks for it while
 * it is still on the wire.
 *
 * @param {string} url - The URL to GET
 * @param {boolean} keep - Also reuse a successful response for the rest of the
 * page load. Only for data that is the same for every user and rarely changes,
 * such as branding; never for per-user data such as who_am_i.
 * @returns {Promise} The axios response promise
 */
export const getOnce = (url, keep = false) => {
  if (keep && kept[url]) {
    return kept[url]
  }
  if (!pending[url]) {
    pending[url] = axios.get(url).then(
      res => {
        delete pending[url]
        if (keep) {
          kept[url] = Promise.resolve(res)
        }
        return res
      },
      err => {
        delete pending[url]
        throw err
      }
    )
  }
  return pending[url]
}

/**
 * Whether a failed request failed because the server is busy or unreachable,
 * rather than because of what was asked: no response at all, 429 or any 5xx.
 *
 * @param {object} err - The axios error
 * @returns {boolean} True if trying again later may succeed
 */
export const isBusy = err => {
  if (!err || !err.response) {
    return true
  }
  const { status } = err.response
  return status === 429 || status >= 500
}

/**
 * How long to wait before retry number `attempt` (counted from 0): about 2 s,
 * 4 s, 8 s and so on up to 60 s, with random variation so that many tabs do
 * not retry at the same moment.
 *
 * @param {number} attempt - How many retries came before this one
 * @returns {number} The delay in milliseconds
 */
export const retryDelay = attempt => {
  const cap = Math.min(60000, 2000 * Math.pow(2, attempt))
  return cap / 2 + Math.random() * (cap / 2)
}
