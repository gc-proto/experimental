/* ==========================================================================
   design.canada.ca prototype: Canada.ca Content Style Guide enhancements
   - search with highlighted matches        - topic tag filters
   - quick reference / full guidance view   - copy link to a rule
   - sticky "On this page" with scroll-spy  - shareable URLs (?q=...&tags=...)
   Plain JavaScript, no dependencies. Without JavaScript the full guide shows as normal.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var guide = doc.getElementById("sg-guide");
  var find = doc.getElementById("sg-find");
  if (!guide || !find) { return; }
  root.classList.add("js-sg");

  var results = doc.getElementById("sg-results");
  var resultsList = results.querySelector(".sg-results-list");
  var input = doc.getElementById("sg-q");
  var statusEl = find.querySelector(".sg-find-status");
  var clearBtn = find.querySelector(".sg-clear");
  var tagBtns = Array.prototype.slice.call(find.querySelectorAll(".sg-tag-btn"));
  var viewBtns = Array.prototype.slice.call(find.querySelectorAll(".sg-view-btn"));
  var tagLabels = {};
  tagBtns.forEach(function (b) { tagLabels[b.getAttribute("data-sg-tag")] = b.firstChild.nodeValue.trim(); });

  find.hidden = false;

  // ---------- Text helpers ----------
  function norm(s) {
    return (s || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
      .replace(/\s+/g, " ");
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  /* Highlight every term in plain text. Works on a normalized copy so "e.g." and accents match,
     and maps positions back to the original (normalization keeps the length for these cases). */
  function highlight(text, terms) {
    if (!terms.length) { return esc(text); }
    var n = norm(text);
    if (n.length !== text.length) { n = text.toLowerCase(); }
    var marks = [];
    terms.forEach(function (t) {
      var i = 0, j;
      while ((j = n.indexOf(t, i)) > -1) { marks.push([j, j + t.length]); i = j + t.length; }
    });
    if (!marks.length) { return esc(text); }
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) { return; }
      out += esc(text.slice(pos, m[0])) + '<mark class="sg-hit">' + esc(text.slice(m[0], m[1])) + "</mark>";
      pos = m[1];
    });
    return out + esc(text.slice(pos));
  }

  // ---------- Build the rule index from the page ----------
  var rules = Array.prototype.slice.call(guide.querySelectorAll(".sg-rule-meta")).map(function (meta, order) {
    var section = meta.parentElement;
    var heading = section.querySelector("h2, h3, h4");
    var clone = section.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll(".sg-rule, .sg-rule-meta"), function (el) { el.remove(); });
    var h = clone.querySelector("h2, h3, h4"); if (h) { h.remove(); }
    var bodyText = clone.textContent.replace(/\s+/g, " ").trim();
    var num = meta.getAttribute("data-sg-num");
    var title = heading ? heading.textContent.replace(/\s+/g, " ").trim() : "";
    if (title.indexOf(num) !== 0) { title = num + " " + title; }
    var summaryEl = meta.querySelector(".sg-summary");
    var summary = summaryEl ? summaryEl.textContent.replace(/^\s*Quick reference:\s*/, "").trim() : "";
    var tags = (meta.getAttribute("data-sg-tags") || "").split(" ").filter(Boolean);
    return {
      id: meta.getAttribute("data-sg-id"), num: num, title: title, summary: summary, tags: tags,
      body: bodyText, order: order, section: section,
      nTitle: norm(title + " sg-" + num), nSummary: norm(summary),
      nTags: norm(tags.map(function (t) { return tagLabels[t] || t; }).join(" ")), nBody: norm(bodyText)
    };
  });
  var total = rules.length;

  // ---------- State ----------
  var state = { q: "", tags: [] };

  function terms() { return norm(state.q).trim().split(" ").filter(function (t) { return t.length > 0; }); }

  function match(rule, ts) {
    for (var i = 0; i < state.tags.length; i++) { if (rule.tags.indexOf(state.tags[i]) < 0) { return 0; } }
    if (!ts.length) { return 1; }
    var score = 0;
    for (var k = 0; k < ts.length; k++) {
      var t = ts[k], s = 0;
      if (rule.nTitle.indexOf(t) > -1) { s += 6; }
      if (rule.nSummary.indexOf(t) > -1) { s += 3; }
      if (rule.nTags.indexOf(t) > -1) { s += 3; }
      if (rule.nBody.indexOf(t) > -1) { s += 1; }
      if (!s) { return 0; }
      score += s;
    }
    return score;
  }

  function snippet(rule, ts) {
    if (!ts.length) { return ""; }
    for (var k = 0; k < ts.length; k++) {
      if (rule.nTitle.indexOf(ts[k]) > -1 || rule.nSummary.indexOf(ts[k]) > -1) { continue; }
      var i = rule.nBody.indexOf(ts[k]);
      if (i > -1) {
        var start = Math.max(0, i - 70), end = Math.min(rule.body.length, i + ts[k].length + 90);
        while (start > 0 && rule.body[start] !== " ") { start--; }
        return (start > 0 ? "…" : "") + highlight(rule.body.slice(start, end).trim(), ts) + (end < rule.body.length ? "…" : "");
      }
    }
    return "";
  }

  // ---------- Render ----------
  function render() {
    var ts = terms();
    var active = ts.length > 0 || state.tags.length > 0;
    tagBtns.forEach(function (b) { b.setAttribute("aria-pressed", state.tags.indexOf(b.getAttribute("data-sg-tag")) > -1 ? "true" : "false"); });
    clearBtn.hidden = !active;

    var hits = [];
    rules.forEach(function (r) { var s = match(r, ts); if (s) { hits.push({ r: r, s: s }); } });
    if (ts.length) { hits.sort(function (a, b) { return b.s - a.s || a.r.order - b.r.order; }); }

    // Topic counts: how many of the current matches carry each topic
    tagBtns.forEach(function (b) {
      var key = b.getAttribute("data-sg-tag");
      var c = 0;
      var saved = state.tags;
      if (saved.indexOf(key) < 0) { state.tags = saved.concat(key); }
      rules.forEach(function (r) { if (match(r, ts)) { c++; } });
      state.tags = saved;
      b.querySelector(".sg-tag-count").textContent = "(" + c + ")";
      b.classList.toggle("sg-tag-empty", c === 0 && saved.indexOf(key) < 0);
    });

    guide.hidden = active;
    results.hidden = !active;
    if (active) {
      resultsList.innerHTML = hits.map(function (h) {
        var r = h.r;
        var tagsHtml = r.tags.map(function (t) {
          return '<li><a class="sg-tag" href="?tags=' + t + '#sg-find" data-sg-tag="' + t + '"><span class="wb-inv">Topic: </span>' + esc(tagLabels[t] || t) + "</a></li>";
        }).join("");
        var snip = snippet(r, ts);
        return '<li class="sg-result">' +
          '<h3><a href="#' + r.id + '" class="sg-result-link">' + highlight(r.title, ts) + "</a></h3>" +
          '<p class="sg-rule-idline"><span class="sg-rule-id">SG-' + esc(r.num) + "</span></p>" +
          '<ul class="sg-tags list-inline" aria-label="Topics">' + tagsHtml + "</ul>" +
          '<p class="sg-summary"><span class="sg-summary-label">Quick reference:</span> ' + highlight(r.summary, ts) + "</p>" +
          (snip ? '<p class="sg-snippet"><span class="wb-inv">Match in the full text: </span>' + snip + "</p>" : "") +
          '<details data-sg-for="' + r.id + '"><summary>Show the full rule<span class="wb-inv"> ' + esc(r.title) + "</span></summary></details>" +
          "</li>";
      }).join("");
    }

    var msg;
    if (!active) { msg = total + " rules"; }
    else if (!hits.length) { msg = "No rules match. Try another word, or clear a topic."; }
    else { msg = hits.length + " of " + total + " rules match"; }
    statusEl.textContent = msg;
    syncUrl();
  }

  // ---------- Full rule inside a result (cloned on first open) ----------
  resultsList.addEventListener("toggle", function (e) {
    var d = e.target;
    if (!d.open || d.getAttribute("data-filled")) { return; }
    var rule = rules.filter(function (r) { return r.id === d.getAttribute("data-sg-for"); })[0];
    if (!rule) { return; }
    var clone = rule.section.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll(".sg-rule, .sg-rule-meta"), function (el) { el.remove(); });
    var h = clone.querySelector("h2, h3, h4"); if (h) { h.remove(); }
    Array.prototype.forEach.call(clone.querySelectorAll("[id]"), function (el) { el.removeAttribute("id"); });
    var wrap = doc.createElement("div");
    wrap.className = "sg-result-body";
    while (clone.firstChild) { wrap.appendChild(clone.firstChild); }
    d.appendChild(wrap);
    d.setAttribute("data-filled", "1");
  }, true);

  // Going to a rule from the results: show the guide again, then follow the link
  resultsList.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) { return; }
    if (a.classList.contains("sg-tag")) { e.preventDefault(); filterByTag(a.getAttribute("data-sg-tag")); return; }
    if (a.classList.contains("sg-result-link") || (a.getAttribute("href") || "").charAt(0) === "#") {
      state.q = ""; state.tags = []; input.value = "";
      render();
    }
  });

  // ---------- Inputs ----------
  var timer;
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = input.value; render(); }, 180);
  });
  find.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault(); clearTimeout(timer); state.q = input.value; render();
    results.querySelector("h2").setAttribute("tabindex", "-1");
  });
  tagBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var key = b.getAttribute("data-sg-tag");
      var i = state.tags.indexOf(key);
      if (i > -1) { state.tags.splice(i, 1); } else { state.tags.push(key); }
      render();
    });
  });
  clearBtn.addEventListener("click", function () {
    state.q = ""; state.tags = []; input.value = "";
    render(); input.focus();
  });

  function filterByTag(key) {
    state.tags = [key]; state.q = ""; input.value = "";
    render();
    find.scrollIntoView();
    var b = tagBtns.filter(function (x) { return x.getAttribute("data-sg-tag") === key; })[0];
    if (b) { b.focus(); }
  }
  guide.addEventListener("click", function (e) {
    var a = e.target.closest("a.sg-tag");
    if (a) { e.preventDefault(); filterByTag(a.getAttribute("data-sg-tag")); }
  });

  // ---------- Quick reference / full guidance ----------
  function setView(v) {
    root.classList.toggle("sg-quick", v === "quick");
    viewBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-sg-view") === v ? "true" : "false"); });
    try { localStorage.setItem("sg-view", v); } catch (err) { /* storage unavailable */ }
  }
  viewBtns.forEach(function (b) { b.addEventListener("click", function () { setView(b.getAttribute("data-sg-view")); spy(); }); });
  var savedView = "full";
  try { savedView = localStorage.getItem("sg-view") || "full"; } catch (err) { /* storage unavailable */ }

  Array.prototype.forEach.call(guide.querySelectorAll(".sg-expand"), function (b) {
    b.hidden = false;
    b.addEventListener("click", function () {
      var section = b.closest(".sg-rule");
      var open = section.classList.toggle("sg-expanded");
      b.setAttribute("aria-expanded", open ? "true" : "false");
      b.firstChild.nodeValue = open ? "Show quick reference only" : "Show full guidance";
    });
  });

  // ---------- Copy link to a rule ----------
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
    return new Promise(function (resolve, reject) {
      var ta = doc.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
      doc.body.appendChild(ta); ta.select();
      try { doc.execCommand("copy") ? resolve() : reject(); } catch (err) { reject(err); }
      ta.remove();
    });
  }
  Array.prototype.forEach.call(guide.querySelectorAll(".sg-copy"), function (b) {
    b.hidden = false;
    var label = b.firstChild.nodeValue;
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-sg-copy");
      var url = location.origin + location.pathname + "#" + id;
      copyText(url).then(function () {
        b.firstChild.nodeValue = "Link copied";
        b.classList.add("sg-copied");
        statusEl.textContent = "Link to rule " + b.closest(".sg-rule-meta").getAttribute("data-sg-num") + " copied.";
        setTimeout(function () { b.firstChild.nodeValue = label; b.classList.remove("sg-copied"); }, 3000);
      }, function () {
        window.prompt("Copy this link:", url);
      });
    });
  });

  // ---------- Shareable URLs ----------
  function syncUrl() {
    if (!window.history || !history.replaceState) { return; }
    var p = new URLSearchParams(location.search);
    if (state.q.trim()) { p.set("q", state.q.trim()); } else { p.delete("q"); }
    if (state.tags.length) { p.set("tags", state.tags.join(",")); } else { p.delete("tags"); }
    var qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  // ---------- Sticky "On this page" with scroll-spy ----------
  var nav = doc.querySelector(".sg-sidenav");
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  var targets = navLinks.map(function (a) { return { a: a, el: doc.getElementById(a.getAttribute("href").slice(1)) }; })
    .filter(function (t) { return t.el; });
  var current = null, ticking = false;
  function spy() {
    ticking = false;
    if (guide.hidden || !targets.length) { return; }
    var line = 110, found = null;
    for (var i = 0; i < targets.length; i++) {
      var rect = targets[i].el.getBoundingClientRect();
      if (!rect.height) { continue; } // hidden, for example in the quick reference view
      if (rect.top - line <= 0) { found = targets[i]; }
    }
    if (!found) { found = targets[0]; }
    if (found === current) { return; }
    if (current) { current.a.classList.remove("sg-current"); current.a.removeAttribute("aria-current"); }
    Array.prototype.forEach.call(nav.querySelectorAll(".sg-open"), function (li) { li.classList.remove("sg-open"); });
    found.a.classList.add("sg-current");
    found.a.setAttribute("aria-current", "location");
    var top = found.a.closest(".sg-sidenav-list > li");
    if (top) { top.classList.add("sg-open"); }
    current = found;
    // keep the highlighted link visible inside the menu
    var nr = nav.getBoundingClientRect(), ar = found.a.getBoundingClientRect();
    if (ar.top < nr.top || ar.bottom > nr.bottom) { nav.scrollTop += ar.top - nr.top - nr.height / 3; }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });

  // ---------- Start ----------
  var params = new URLSearchParams(location.search);
  state.q = params.get("q") || "";
  input.value = state.q;
  state.tags = (params.get("tags") || "").split(",").filter(function (t) { return tagLabels[t]; });
  setView(savedView === "quick" ? "quick" : "full");
  render();
  spy();

  // Expose for tests
  window.sgGuide = { state: state, render: render, rules: rules, highlight: highlight, norm: norm };
})();
