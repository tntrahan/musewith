(function () {
  var root = document.documentElement;
  var DEFAULT_THEME = "{{raw:default-theme}}";

  // Light and dark switch. The choice is remembered in this browser only.
  var button = document.getElementById("darkmode");
  function current() {
    return root.getAttribute("data-theme") || DEFAULT_THEME;
  }
  function paint() {
    var dark = current() === "dark";
    document.body.classList.toggle("dark-mode", dark);
    if (button) {
      button.textContent = dark ? "☀️" : "🌙";
      button.setAttribute("aria-pressed", dark ? "true" : "false");
    }
  }
  if (button) {
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("mw-theme", next);
      } catch (e) {}
      paint();
    });
  }
  paint();

  // Empty fields. Jcink prints "No Information" for a profile field the member left blank,
  // so CSS alone cannot hide it. A value marked data-mw-empty hides when it is blank or
  // exactly that text. If it sits inside a data-mw-empty-group (a label and value pair,
  // or a whole section), the group hides with it.
  var values = document.querySelectorAll("[data-mw-empty]");
  for (var v = 0; v < values.length; v++) {
    var text = values[v].textContent.replace(/\s+/g, " ").trim();
    if (text === "" || text === "No Information") {
      (values[v].closest("[data-mw-empty-group]") || values[v]).hidden = true;
    }
  }

  // Links whose address is a custom field. The field's text sits in a hidden span,
  // never in the href, so a field holding HTML or quotes cannot break the page.
  var links = document.querySelectorAll("a[data-mw-link]");
  for (var i = 0; i < links.length; i++) {
    var src = links[i].querySelector(".mw-link-src");
    var url = src ? src.textContent.trim() : "";
    if (/^(https?:\/\/|\/|index\.php)/i.test(url)) links[i].setAttribute("href", url);
    else links[i].hidden = true;
  }
})();
