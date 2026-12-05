// The JS layer: tidies Jcink's own page parts that no template can reach.
// Each step finds its part by a class or ID Jcink prints, or by its text, never by its exact
// position, because Jcink nests these differently on different pages. Every step does nothing
// when its part is not on the page. Nothing here requests pages from the board.
(function () {
  function each(selector, fn) {
    var list = document.querySelectorAll(selector);
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }

  function svg(paths) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' + paths + "</svg>";
  }

  var ICONS = {
    eye: svg('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>'),
    mail: svg('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>'),
    print: svg('<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>'),
    up: svg('<polyline points="18 15 12 9 6 15"></polyline>'),
    check: svg('<polyline points="20 6 9 17 4 12"></polyline>'),
  };

  // 1. Pagination. Jcink prints an empty .pagination when there is only one page.
  // Hide those, and label the real ones so screen readers announce the current page.
  each(".pagination", function (pages) {
    var hasLinks = pages.querySelector("a");
    var current = pages.querySelector(".pagination_current");
    if (!hasLinks && !current) {
      pages.classList.add("mw-empty");
      return;
    }
    pages.setAttribute("role", "navigation");
    pages.setAttribute("aria-label", "Pages");
    if (current) current.setAttribute("aria-current", "page");
  });

  // 2. Reply, New Topic and New Poll buttons. Mark them so they line up as one set of pills.
  each(".button-large", function (button) {
    var link = button.closest("a");
    if (!link) return;
    link.classList.add("mw-action");
    var kind = button.getAttribute("data-mw-btn");
    if (kind ? kind === "poll" : /poll/i.test(button.textContent)) link.classList.add("mw-action-quiet");
    var bar = link.closest("table");
    if (bar) bar.classList.add("mw-action-bar");
  });

  // 3. Topic tools (Track, Email, Print and others). Jcink separates them with "|" text
  // between the links. Give each link an icon, keep its words, and drop the separators.
  var TOOLS = [
    { match: /track/i, icon: "eye" },
    { match: /email|forward/i, icon: "mail" },
    { match: /print/i, icon: "print" },
    { match: /bump/i, icon: "up" },
  ];
  each(".postlinksbar", function (bar) {
    var links = bar.querySelectorAll("a");
    if (!links.length) return;
    var row = document.createElement("div");
    row.className = "mw-tools";
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      link.classList.add("mw-tool");
      for (var t = 0; t < TOOLS.length; t++) {
        if (TOOLS[t].match.test(link.textContent)) {
          link.insertAdjacentHTML("afterbegin", ICONS[TOOLS[t].icon]);
          break;
        }
      }
      row.appendChild(link);
    }
    // What is left is the separators and empty wrappers. Keep anything else Jcink adds.
    var rest = Array.prototype.slice.call(bar.childNodes);
    for (var r = 0; r < rest.length; r++) {
      if (rest[r].textContent.replace(/[\s|]/g, "") === "" && !(rest[r].querySelector && rest[r].querySelector("input, select, img"))) {
        bar.removeChild(rest[r]);
      }
    }
    bar.insertBefore(row, bar.firstChild);
  });

  // 4. "Search this forum" and the forum jump menu. Add the labels Jcink leaves out.
  each("#search-this-forum", function (form) {
    var box = form.querySelector("input[name='keywords']");
    if (box) box.setAttribute("aria-label", "Search this forum");
    var wrap = form.parentElement;
    if (wrap && wrap !== document.body) wrap.classList.add("mw-forum-tools");
  });
  each("form[name='jumpmenu'] select", function (select) {
    select.setAttribute("aria-label", "Jump to a forum");
  });

  // 5. "Mark this forum as read" and "Mark all posts as read". Turn the links into pills.
  each("#mark-as-read-subto a, #delcookiesrow a", function (link) {
    link.classList.add("mw-pill-link");
    if (/read/i.test(link.textContent)) link.insertAdjacentHTML("afterbegin", ICONS.check);
  });

  // 6. Calendar weekday names. Seven full names do not fit on a phone, so add a short
  // form (Sun, Mon...) next to each. CSS shows one or the other by screen width.
  each("#calendar td.pformstrip", function (cell) {
    var name = cell.textContent.trim();
    if (!/^[A-Za-z]{4,}$/.test(name)) return;
    cell.innerHTML = "";
    var full = document.createElement("span");
    full.className = "mw-day-long";
    full.textContent = name;
    var short = document.createElement("abbr");
    short.className = "mw-day-short";
    short.title = name;
    short.textContent = name.slice(0, 3);
    cell.appendChild(full);
    cell.appendChild(short);
  });

  // 7. Image frames. Admins paste an image anywhere in a forum's description. Move the first
  // one into the part's fixed frame, where CSS scales and trims it to fit, so no upload size
  // can cause scrolling. Sizes typed into the image are dropped. A broken image hides its frame.
  each("[data-mw-frame]", function (frame) {
    var scope = frame.closest("[data-mw-frame-scope]");
    var source = scope && scope.querySelector("[data-mw-frame-source]");
    var img = source && source.querySelector("img");
    if (!img) return;
    img.removeAttribute("width");
    img.removeAttribute("height");
    img.removeAttribute("style");
    frame.appendChild(img);
    frame.hidden = false;
    scope.classList.add("mw-has-image");
    function broken() {
      frame.hidden = true;
      scope.classList.remove("mw-has-image");
    }
    if (img.complete && img.naturalWidth === 0) broken();
    img.addEventListener("error", broken);
    // A description that held only the image is now empty. Hide it so no blank box remains.
    if (source.textContent.replace(/\s+/g, "") === "" && !source.querySelector("img, iframe, video")) {
      source.hidden = true;
    }
  });

  // 8. Photo frames (avatars and portraits marked data-mw-photo, and every member picture
  // spot). A broken image hides itself, so the frame shows its plain color instead of the
  // browser's broken-image icon.
  each("[data-mw-photo] img, .mw-av-post img, .mw-av-profile img, .mw-av-member img, .mw-av-small img", function (img) {
    function broken() {
      img.hidden = true;
    }
    if (img.complete && img.naturalWidth === 0) broken();
    img.addEventListener("error", broken);
  });

  // 9. Account switcher. Jcink prints it inside #userlinks, which skins hide.
  // Show it in every spot the navigation part saves for it, marked data-mw-switcher
  // (a top bar and its phone menu, for example). The first spot gets Jcink's own form,
  // the others an exact copy, which submits the same way.
  var spots = document.querySelectorAll("[data-mw-switcher]");
  var switcher = document.querySelector("#sub_bar form");
  if (spots.length && switcher && switcher.querySelector("select")) {
    switcher.querySelector("select").setAttribute("aria-label", "Switch account");
    for (var s = spots.length - 1; s >= 0; s--) {
      var label = document.createElement("span");
      label.className = "mw-switcher-label";
      label.textContent = "Switch account";
      spots[s].appendChild(label);
      spots[s].appendChild(s === 0 ? switcher : switcher.cloneNode(true));
    }
  }
})();
