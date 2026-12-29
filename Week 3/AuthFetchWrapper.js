function createAuthFetch({
  fetchImpl = fetch,
  onLogout,
  refreshUrl = "/auth/refresh",
}) {
  let refreshPromise = null;
  return async function authFetch(url, options = {}) {
    let response = await fetchImpl(url, options);
    if (response.status !== 401 || url === refreshUrl) return response;

    if (refreshPromise === null) {
      refreshPromise = (async () => {
        try {
          const refreshResponse = await fetchImpl(refreshUrl, {
            method: "POST",
          });
          if (!refreshResponse.ok) throw new Error("Refresh failed");
          return refreshResponse;
        } catch (e) {
          onLogout();
          throw e;
        }
      })();
    }
    try {
      await refreshPromise;
    } finally {
      refreshPromise = null;
    }
    return fetchImpl(url, options);
  };
}

/* ------ Test Cases ------ */ 
// --- Test 1: given mock, 3 parallel 401s -> exactly 1 refresh ---
let accessCookie = "expired";
let refreshCalls = 0;
const mockFetch = (url) =>
  new Promise((resolve) => {
    setTimeout(() => {
      if (url === "/auth/refresh") {
        refreshCalls++;
        accessCookie = "fresh";
        return resolve({ ok: true, status: 200 });
      }
      resolve(
        accessCookie === "fresh"
          ? { ok: true, status: 200, json: async () => ({ url }) }
          : { ok: false, status: 401 }
      );
    }, 100);
  });
const authFetch = createAuthFetch({
  fetchImpl: mockFetch,
  onLogout: () => console.log("UNEXPECTED logout"),
});
const results1 = await Promise.all([
  authFetch("/api/profile"),
  authFetch("/api/orders"),
  authFetch("/api/cart"),
]);
console.log("T1 statuses:", results1.map((r) => r.status).join(","), "| refreshCalls:", refreshCalls);

// --- Test 2: second wave after expiry (proves refreshPromise reset to null) ---
accessCookie = "expired";
const results2 = await Promise.all([authFetch("/api/profile")]);
console.log("T2 status:", results2[0].status, "| total refreshCalls:", refreshCalls);

// --- Test 3: refresh fails -> logout exactly once, all reject ---
let failRefreshCalls = 0, logoutCalls = 0;
const mockFail = (url) =>
  new Promise((resolve) => {
    setTimeout(() => {
      if (url === "/auth/refresh") { failRefreshCalls++; return resolve({ ok: false, status: 401 }); }
      resolve({ ok: false, status: 401 });
    }, 50);
  });
const authFetchFail = createAuthFetch({ fetchImpl: mockFail, onLogout: () => logoutCalls++ });
const settled = await Promise.allSettled([authFetchFail("/a"), authFetchFail("/b"), authFetchFail("/c")]);
console.log("T3 settled:", settled.map((s) => s.status).join(","), "| refreshCalls:", failRefreshCalls, "| logoutCalls:", logoutCalls);

// --- Test 4: refresh endpoint itself is never intercepted ---
let guardRefreshCalls = 0;
const mockGuard = (url) =>
  new Promise((resolve) => setTimeout(() => {
    if (url === "/auth/refresh") { guardRefreshCalls++; return resolve({ ok: false, status: 401 }); }
    resolve({ ok: false, status: 401 });
  }, 10));
const authFetchGuard = createAuthFetch({ fetchImpl: mockGuard, onLogout: () => console.log("UNEXPECTED logout") });
const guardRes = await authFetchGuard("/auth/refresh");
console.log("T4 status:", guardRes.status, "| refresh-endpoint calls:", guardRefreshCalls);