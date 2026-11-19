const API = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:5001/api/v1';
export async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      credentials: 'include',
      ...options,
      headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
    });
  } catch (err) {
    if (err?.message === 'Load failed' || err?.message === 'Failed to fetch' || err?.name === 'TypeError') {
      throw new Error('Unable to connect to the backend server. Please make sure the server is running on port 5001.');
    }
    throw err;
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.error?.message || 'Something went wrong. Please try again.');
  return data;
}
export const api = {
  history: (page = 1) => request(`/cases/history?page=${page}`),
  getCase: id => request(`/cases/${id}`),
  create: input => request('/cases', { method: 'POST', body: JSON.stringify(input) }),
  saveProgress: (id, body) => request(`/cases/${id}/progress`, { method: 'PATCH', body: JSON.stringify(body) }),
  accuse: (id, body) => request(`/cases/${id}/accusation`, { method: 'POST', body: JSON.stringify(body) }),
};
