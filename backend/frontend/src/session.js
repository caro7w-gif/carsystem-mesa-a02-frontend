'use strict';
// Staff session shared by the portals: a JWT from the FastAPI backend, kept in
// sessionStorage (cleared when the tab closes).
const CarsystemSession = (() => {
  const KEY = 'carsystem-token';
  const token = () => sessionStorage.getItem(KEY);

  async function api(path, options = {}) {
    const headers = new Headers(options.headers || {});
    if (token()) headers.set('Authorization', 'Bearer ' + token());
    const res = await fetch(path, {...options, headers, cache: 'no-store'});
    if (res.status === 401) sessionStorage.removeItem(KEY);
    if (!res.ok) {
      let detail;
      try { detail = (await res.json()).detail; } catch { /* not JSON */ }
      const err = new Error(typeof detail === 'string' ? detail : res.statusText);
      err.status = res.status;
      throw err;
    }
    return res.status === 204 ? null : res.json();
  }

  // Logs in and returns the user from /auth/me (includes `rol` and `permisos`).
  async function login(email, password) {
    const r = await api('/auth/login', {method: 'POST', body: new URLSearchParams({username: email, password})});
    sessionStorage.setItem(KEY, r.access_token);
    return api('/auth/me');
  }

  // The logged-in user, or null if there is no valid session.
  async function me() {
    if (!token()) return null;
    try { return await api('/auth/me'); } catch (e) { if (e.status === 401) return null; throw e; }
  }

  function logout() { sessionStorage.removeItem(KEY); }

  return {api, login, me, logout, token};
})();
