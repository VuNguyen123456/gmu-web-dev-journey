/**
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Survey API client for the Vue app (FastAPI backend at /api/surveys).
 * Uses relative URLs so the dev-server proxy can forward to Uvicorn; normalizes error bodies
 * (422 detail, HTML 500 pages) into readable Error messages for the UI.
 */
const API_URL = '/api/surveys'

function parseFastApiDetail(text) {
  try {
    const j = JSON.parse(text)
    if (Array.isArray(j.detail)) {
      return j.detail
        .map((d) => {
          const loc = Array.isArray(d.loc) ? d.loc.filter((x) => x !== 'body').join(' → ') : ''
          const msg = d.msg || d.message || JSON.stringify(d)
          return loc ? `${loc}: ${msg}` : msg
        })
        .join(' ')
    }
    if (typeof j.detail === 'string') return j.detail
  } catch {
    /* not JSON */
  }
  return null
}

function friendlyErrorMessage(status, text) {
  const trimmed = (text || '').trim()
  if (status >= 500) {
    return 'The server could not save your survey. Fix any invalid fields above, then try again. If this keeps happening, check that the API and database are running.'
  }
  if (trimmed.startsWith('<') || trimmed.includes('<!DOCTYPE')) {
    return `Something went wrong (${status}). Please check your input and try again.`
  }
  const parsed = parseFastApiDetail(trimmed)
  if (parsed) return parsed
  return trimmed || `Request failed (${status})`
}

async function handleResponse(res) {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(friendlyErrorMessage(res.status, text))
  }
  if (res.status === 204) return undefined
  return res.json()
}

export function getAllSurveys() {
  return fetch(API_URL).then(handleResponse)
}

export function getSurveyById(id) {
  return fetch(`${API_URL}/${id}`).then(handleResponse)
}

export function createSurvey(survey) {
  return fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(survey),
  }).then(handleResponse)
}

export function updateSurvey(id, survey) {
  return fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(survey),
  }).then(handleResponse)
}

export function deleteSurvey(id) {
  return fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(handleResponse)
}
