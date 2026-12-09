(function () {
  // Text size for readers (Extras, "Text size button"). Three sizes: Normal, Larger and
  // Largest, kept in this browser only. The skin CSS scales every text size under
  // html[data-mw-size]. Sizes only grow, so the 12px floor always holds. The button sits
  // above the footer credit, and beside the light and dark switch when that sits in the
  // menu or the header.
  var root = document.documentElement;
  var NAMES = ["Normal", "Larger", "Largest"];
  var size = Number(root.getAttribute("data-mw-size")) || 0;
  var where = ["footer"];
  var also = "{{raw:size-spot}}";
  if (also && also !== "footer" && also !== "corner") where.push(also);
  var buttons = [];
  for (var w = 0; w < where.length; w++) {
    var spots = document.querySelectorAll('[data-mw-toggle-spot="' + where[w] + '"]');
    for (var s = 0; s < spots.length; s++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mw-theme-btn mw-size-btn";
      b.textContent = "Aa";
      spots[s].insertBefore(b, spots[s].firstChild);
      buttons.push(b);
    }
  }
  function paint() {
    var next = NAMES[(size + 1) % NAMES.length];
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-label", "Text size: " + NAMES[size] + ". Switch to " + next);
      buttons[i].title = "Text size: " + NAMES[size];
    }
  }
  function choose() {
    size = (size + 1) % NAMES.length;
    if (size) root.setAttribute("data-mw-size", String(size));
    else root.removeAttribute("data-mw-size");
    try {
      if (size) localStorage.setItem("mw-size", String(size));
      else localStorage.removeItem("mw-size");
    } catch (e) {}
    paint();
  }
  for (var j = 0; j < buttons.length; j++) buttons[j].addEventListener("click", choose);
  paint();
})();
