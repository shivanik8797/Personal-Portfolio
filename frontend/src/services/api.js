import { githubUser, repoProject } from '../data/portfolio';
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
export async function api(path, { token, body, method = 'GET', signal } = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        method, signal: signal || AbortSignal.timeout(12000),
        headers: { Accept: 'application/json', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
        if (response.status === 401 && token)
            window.dispatchEvent(new Event('portfolio-session-expired'));
        const error = new Error(result?.message || `Request failed (${response.status})`);
        error.status = response.status;
        throw error;
    }
    if (response.status === 204) {
        if (token && method !== 'GET')
            window.dispatchEvent(new Event('portfolio-content-changed'));
        return null;
    }
    if (!result)
        throw new Error('Invalid API response');
    if (token && method !== 'GET')
        window.dispatchEvent(new Event('portfolio-content-changed'));
    return result.data ?? result;
}
let githubCache;
export async function githubProjects() {
    if (!githubCache)
        githubCache = (async () => {
            const res = await fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=updated`, { headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(10000) });
            if (!res.ok)
                throw new Error(`GitHub unavailable (${res.status})`);
            const repos = await res.json();
            if (!Array.isArray(repos))
                throw new Error('Invalid GitHub response');
            return repos.filter(r => !r.fork && !r.archived).map(repoProject).sort((a, b) => Number(b.featured) - Number(a.featured));
        })().catch(error => { githubCache = undefined; throw error; });
    return githubCache;
}
export function track(type, path) {
    if (localStorage.getItem('portfolio-analytics') !== 'yes')
        return;
    api('/analytics/events', { method: 'POST', body: { type, path } }).catch(() => { });
}
