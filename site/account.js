// Shared account helpers for every musewith.app page.
// - Fills the "Log in" link at the top of the page with the member's account link.
// - window.mwAccount.me() asks the server once who is logged in.
// - window.mwAccount.post(path, body) sends a change to the server.
// The server is worker/index.ts. No other site is contacted.
(function () {
  var mePromise = null;
  function me() {
    if (!mePromise) {
      mePromise = fetch("/api/me", { credentials: "same-origin" })
        .then(function (r) { return r.ok ? r.json() : { user: null }; })
        .catch(function () { return { user: null }; });
    }
    return mePromise;
  }
  function post(path, body, method) {
    return fetch(path, {
      method: method || "POST",
      credentials: "same-origin",
      keepalive: true,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body || {}),
    });
  }
  window.mwAccount = { me: me, post: post };

  document.addEventListener("DOMContentLoaded", function () {
    var link = document.querySelector("[data-mw-account]");
    if (!link) return;
    me().then(function (data) {
      if (data.user) link.textContent = "My account";
    });
  });
})();
