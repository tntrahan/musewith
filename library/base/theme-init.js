(function () {
  try {
    var saved = localStorage.getItem("mw-theme");
    if (saved === "light" || saved === "dark") document.documentElement.setAttribute("data-theme", saved);
  } catch (e) {}
})();
