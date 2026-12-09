(function () {
  var root = document.documentElement;
  var DEFAULT_THEME = "{{raw:default-theme}}";

  // Light and dark switch. The choice is remembered in this browser only.
  // TOGGLE: where it sits (corner, nav, header, footer) and what it shows (icon, words,
  // both, or the buyer's own emoji, word or image per theme). Parts mark the spots it can sit
  // in with data-mw-toggle-spot. When no marked spot shows on this screen (a header hidden on
  // phones, say), the floating corner switch stays, so visitors can always switch.
  var TOGGLE = JSON.parse("{{raw:toggle-config}}");
  var floating = document.getElementById("darkmode");
  var buttons = [];
  if (floating) {
    if (TOGGLE.spot !== "corner") {
      var spots = document.querySelectorAll('[data-mw-toggle-spot="' + TOGGLE.spot + '"]');
      for (var s = 0; s < spots.length; s++) {
        var b = floating.cloneNode(false);
        b.removeAttribute("id");
        b.className = "mw-theme-btn";
        spots[s].appendChild(b);
        buttons.push(b);
      }
    }
    buttons.push(floating);
  }
  function current() {
    return root.getAttribute("data-theme") || DEFAULT_THEME;
  }
  // Extra themes (TOGGLE.extras): the switch steps through light, dark, then each extra.
  // An extra sets data-theme to the theme it is built on and data-mw-theme to its own id.
  var EXTRAS = TOGGLE.extras || [];
  function extraOf(id) {
    for (var x = 0; x < EXTRAS.length; x++) if (EXTRAS[x].id === id) return EXTRAS[x];
    return null;
  }
  function onNow() {
    var x = root.getAttribute("data-mw-theme");
    return x && extraOf(x) ? x : current();
  }
  function order() {
    var list = [];
    if (TOGGLE.hasLight) list.push("light");
    if (TOGGLE.hasDark) list.push("dark");
    for (var x = 0; x < EXTRAS.length; x++) list.push(EXTRAS[x].id);
    return list;
  }
  function nextTheme() {
    var list = order();
    for (var k = 0; k < list.length; k++) if (list[k] === onNow()) return list[(k + 1) % list.length];
    return list[0];
  }
  // What one button shows while a theme is on: the way to the next theme.
  function face(button, dark) {
    var next = EXTRAS.length ? extraOf(nextTheme()) : null;
    if (EXTRAS.length && !next) dark = nextTheme() === "light";
    if (next) {
      button.textContent = next.name;
      button.classList.add("mw-theme-wide");
      return;
    }
    button.classList.toggle("mw-theme-switch", TOGGLE.look === "switch");
    if (TOGGLE.look === "switch") {
      // A plain switch (Tracey, 2026-12-09): a track and a knob that slides over while dark is on.
      button.textContent = "";
      var knob = document.createElement("span");
      knob.className = "mw-theme-knob";
      knob.setAttribute("aria-hidden", "true");
      button.appendChild(knob);
      button.setAttribute("aria-label", "Dark theme");
      button.classList.remove("mw-theme-wide");
      return;
    }
    if (button.getAttribute("aria-label") === "Dark theme") button.removeAttribute("aria-label");
    var icon = dark ? "\u2600\uFE0F" : "\uD83C\uDF19";
    var word = dark ? "Light" : "Dark";
    var own = dark ? TOGGLE.dark : TOGGLE.light;
    button.textContent = "";
    if (TOGGLE.look === "custom" && own) {
      if (/^https:\/\//.test(own)) {
        var img = document.createElement("img");
        img.src = own;
        img.alt = "";
        img.className = "mw-theme-img";
        button.appendChild(img);
      } else {
        button.textContent = own;
      }
    } else if (TOGGLE.look === "words") {
      button.textContent = word;
    } else if (TOGGLE.look === "both") {
      button.textContent = icon + " " + word;
    } else {
      button.textContent = icon;
    }
    var ownWord = TOGGLE.look === "custom" && own && !/^https:\/\//.test(own) && Array.from(own).length > 2;
    button.classList.toggle("mw-theme-wide", TOGGLE.look === "words" || TOGGLE.look === "both" || ownWord);
  }
  function paint() {
    var dark = current() === "dark";
    document.body.classList.toggle("dark-mode", dark);
    for (var i = 0; i < buttons.length; i++) {
      face(buttons[i], dark);
      if (EXTRAS.length) {
        var n = nextTheme();
        var ex = extraOf(n);
        buttons[i].removeAttribute("aria-pressed");
        buttons[i].setAttribute("aria-label", "Switch to the " + (ex ? ex.name : n === "light" ? "Light" : "Dark") + " theme");
      } else {
        buttons[i].setAttribute("aria-pressed", dark ? "true" : "false");
      }
    }
  }
  function placeFloating() {
    if (!floating || TOGGLE.spot === "corner") return;
    var shown = false;
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i] !== floating && buttons[i].getClientRects().length) shown = true;
    }
    floating.hidden = shown;
  }
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].addEventListener("click", function () {
      var next = EXTRAS.length ? nextTheme() : current() === "dark" ? "light" : "dark";
      var ex = extraOf(next);
      var base = ex ? ex.base : next;
      root.setAttribute("data-theme", base);
      if (ex) root.setAttribute("data-mw-theme", ex.id);
      else root.removeAttribute("data-mw-theme");
      try {
        localStorage.setItem("mw-theme", base);
        if (ex) localStorage.setItem("mw-theme-x", ex.id);
        else localStorage.removeItem("mw-theme-x");
      } catch (e) {}
      paint();
    });
  }
  paint();
  placeFloating();
  window.addEventListener("resize", placeFloating);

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

  // Cover pictures from a profile field. When the buyer sets a cover to "the character's own
  // picture", the part prints the field's value in a hidden .mw-cover-src. Only an https
  // address (or the src of an image inside it) is used, never markup.
  var sources = document.querySelectorAll(".mw-cover-src");
  for (var s = 0; s < sources.length; s++) {
    var img = sources[s].querySelector("img");
    var url = (img ? img.getAttribute("src") : sources[s].textContent || "").trim();
    var cover = sources[s].closest(".mw-cover");
    if (!cover || !/^https:\/\/[^\s"'()<>\\]+$/.test(url)) continue;
    cover.style.setProperty("--mw-cover-img", 'url("' + url + '")');
    cover.classList.add("mw-cover-has");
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

  // Mini profile on a toggle (post row option "miniprofile"). "collapsible" starts open,
  // "toggle" starts shut. A button at the top of each mini profile opens and closes it.
  // Without this script the mini profile simply shows.
  var mpToggle = document.body.classList.contains("mw-postrow-miniprofile-toggle");
  if (mpToggle || document.body.classList.contains("mw-postrow-miniprofile-collapsible")) {
    var minis = document.querySelectorAll(".mw-box-miniprofile");
    for (var mp = 0; mp < minis.length; mp++) {
      (function (box) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mw-mp-toggle";
        function show(open) {
          box.classList.toggle("mw-mp-shut", !open);
          btn.setAttribute("aria-expanded", open ? "true" : "false");
          btn.textContent = open ? "Hide profile" : "Show profile";
        }
        btn.addEventListener("click", function () {
          show(box.classList.contains("mw-mp-shut"));
        });
        box.insertBefore(btn, box.firstChild);
        show(!mpToggle);
      })(minis[mp]);
    }
  }

  // Tabbed or folding categories on the index (index option "categories"). "tabs" shows one
  // category at a time under a row of tabs named after each category. "fold" adds a button
  // beside each category title that opens and shuts its forums. Both remember the visitor's
  // choice in this browser. Without this script every category simply shows.
  var catTabs = document.body.classList.contains("mw-index-categories-tabs");
  var catFold = document.body.classList.contains("mw-index-categories-fold");
  var cats = catTabs || catFold ? document.querySelectorAll(".mw-cat") : [];
  function catName(cat, n) {
    var t = cat.querySelector(".mw-f-category");
    var words = t ? t.textContent.replace(/\s+/g, " ").trim() : "";
    return words || "Category " + (n + 1);
  }
  function remember(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
    } catch (e) {}
  }
  function recall(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  if (catTabs && cats.length > 1) {
    var bar = document.createElement("div");
    bar.className = "mw-cat-tabs";
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", "Categories");
    var tabs = [];
    function pick(i, focus) {
      for (var k = 0; k < cats.length; k++) {
        var on = k === i;
        cats[k].classList.toggle("mw-cat-off", !on);
        tabs[k].setAttribute("aria-selected", on ? "true" : "false");
        tabs[k].tabIndex = on ? 0 : -1;
      }
      if (focus) tabs[i].focus();
      remember("mw-cat-tab", tabs[i].textContent);
    }
    for (var ct = 0; ct < cats.length; ct++) {
      (function (cat, i) {
        if (!cat.id) cat.id = "mw-cat-" + (i + 1);
        var tab = document.createElement("button");
        tab.type = "button";
        tab.className = "mw-cat-tab";
        tab.id = cat.id + "-tab";
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", cat.id);
        tab.textContent = catName(cat, i);
        cat.setAttribute("role", "tabpanel");
        cat.setAttribute("aria-labelledby", tab.id);
        tab.addEventListener("click", function () {
          pick(i, false);
        });
        tab.addEventListener("keydown", function (e) {
          var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: cats.length - 1 }[e.key];
          if (to === undefined) return;
          e.preventDefault();
          pick((to + cats.length) % cats.length, true);
        });
        tabs.push(tab);
        bar.appendChild(tab);
      })(cats[ct], ct);
    }
    cats[0].parentNode.insertBefore(bar, cats[0]);
    var keep = recall("mw-cat-tab");
    var first = 0;
    for (var kt = 0; kt < tabs.length; kt++) if (tabs[kt].textContent === keep) first = kt;
    pick(first, false);
  }
  if (catFold) {
    for (var cf = 0; cf < cats.length; cf++) {
      (function (cat, i) {
        var name = catName(cat, i);
        var key = "mw-cat-shut:" + name;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mw-cat-fold";
        function show(open) {
          cat.classList.toggle("mw-cat-shut", !open);
          btn.setAttribute("aria-expanded", open ? "true" : "false");
          btn.setAttribute("aria-label", (open ? "Hide " : "Show ") + name);
        }
        btn.addEventListener("click", function () {
          var open = cat.classList.contains("mw-cat-shut");
          show(open);
          remember(key, open ? null : "1");
        });
        var title = cat.querySelector(".mw-f-category");
        if (title) title.appendChild(btn);
        else cat.insertBefore(btn, cat.firstChild);
        show(recall(key) !== "1");
      })(cats[cf], cf);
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
