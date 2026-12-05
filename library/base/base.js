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
  // and nothing in a mini profile, so CSS alone cannot hide them. A value marked
  // data-mw-empty hides when it is blank or exactly that text. A data-mw-empty-group (a label
  // and value pair, a card of fields or a whole section) hides when every value in it is
  // blank. The template engine marks every field block this way.
  function blank(el) {
    var text = el.textContent.replace(/\s+/g, " ").trim();
    return (text === "" || text === "No Information") && !el.querySelector("img, iframe, video");
  }
  var values = document.querySelectorAll("[data-mw-empty]");
  for (var v = 0; v < values.length; v++) {
    if (blank(values[v])) {
      values[v].hidden = true;
      values[v].setAttribute("data-mw-blank", "");
    }
  }
  var groups = document.querySelectorAll("[data-mw-empty-group]");
  for (var g = 0; g < groups.length; g++) {
    var inside = groups[g].querySelectorAll("[data-mw-empty]");
    var all = inside.length > 0;
    for (var i = 0; i < inside.length && all; i++) if (!inside[i].hasAttribute("data-mw-blank")) all = false;
    if (all) groups[g].hidden = true;
  }

  // Character info that opens on tap. When a post row part hides the info behind the
  // portrait (option "reveal": hover), tapping or pressing Enter on the portrait opens and
  // closes it. Phones have no hover, and this also lets desktop readers pin it open.
  if (document.body.classList.contains("mw-postrow-reveal-hover")) {
    var portraits = document.querySelectorAll(".mwm-portrait");
    for (var p = 0; p < portraits.length; p++) {
      (function (portrait) {
        var card = portrait.closest(".mwm");
        if (!card) return;
        portrait.setAttribute("role", "button");
        portrait.setAttribute("tabindex", "0");
        portrait.setAttribute("aria-expanded", "false");
        portrait.setAttribute("aria-label", "Show character info");
        function toggle() {
          var open = card.classList.toggle("is-open");
          portrait.setAttribute("aria-expanded", open ? "true" : "false");
          portrait.setAttribute("aria-label", open ? "Hide character info" : "Show character info");
        }
        portrait.addEventListener("click", toggle);
        portrait.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        });
      })(portraits[p]);
    }
  }

  // Scroll to top and bottom buttons. Some skins scroll inside the body instead of the
  // window, so this scrolls whichever one actually moves.
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function scroller() {
    var b = document.body;
    var style = window.getComputedStyle(b);
    if (b.scrollHeight > b.clientHeight && /(auto|scroll)/.test(style.overflowY)) return b;
    return document.scrollingElement || document.documentElement;
  }
  var scrollButtons = document.querySelectorAll("[data-mw-scroll]");
  for (var sb = 0; sb < scrollButtons.length; sb++) {
    scrollButtons[sb].addEventListener("click", function () {
      var el = scroller();
      var top = this.getAttribute("data-mw-scroll") === "top" ? 0 : el.scrollHeight;
      el.scrollTo({ top: top, behavior: calm ? "auto" : "smooth" });
    });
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
