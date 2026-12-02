/* ==========================================================================
   design.canada.ca prototype: "Check your text" page
   Uses the checks in sg-checks.js. Every result links to the rule it comes from.
   ========================================================================== */
(function () {
  "use strict";
  var wrap = document.querySelector(".sg-checker");
  if (!wrap || typeof sgCheckText !== "function") { return; }
  var guideUrl = wrap.getAttribute("data-sg-guide");
  var form = wrap.querySelector(".sg-checker-form");
  var ta = document.getElementById("sg-check-text");
  var err = document.getElementById("sg-check-error");
  var status = wrap.querySelector(".sg-check-status");
  var list = wrap.querySelector(".sg-issues");
  var preview = wrap.querySelector(".sg-check-preview");
  var previewText = wrap.querySelector(".sg-checker-text");
  var heading = document.getElementById("sg-check-results-h");

  var SAMPLE = "Click here to apply, e.g. online. Call (613) 555 0123 between 9 a.m. and 5 p.m.\n\n" +
    "Applications must be submitted prior to July 31st — no exceptions. Your application will be reviewed by our team and it is very important that you read all of the information provided on this web site before you make a request.";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function run() {
    var text = ta.value;
    if (!text.trim()) {
      err.hidden = false;
      ta.setAttribute("aria-invalid", "true");
      ta.setAttribute("aria-describedby", "sg-check-error sg-check-hint");
      ta.focus();
      return;
    }
    err.hidden = true;
    ta.removeAttribute("aria-invalid");
    ta.setAttribute("aria-describedby", "sg-check-hint");

    var found = sgCheckText(text);
    status.textContent = found.length
      ? found.length + (found.length === 1 ? " item" : " items") + " to review"
      : "No issues found. Still read it over with your audience in mind.";
    list.innerHTML = found.map(function (f, i) {
      var c = f.check;
      var m = f.match.length > 70 ? f.match.slice(0, 67) + "…" : f.match;
      return '<li id="sg-issue-' + i + '"><strong>' + esc(c.label) + "</strong>" + (m ? ': “' + esc(m) + '”' : "") +
        "<br>" + esc(c.tip) +
        '<br><a href="' + guideUrl + "#" + c.rule + '">SG-' + esc(c.num) + " " + esc(c.title) + "</a></li>";
    }).join("");

    // Text preview with flagged words (non-overlapping, in order)
    var out = "", pos = 0;
    found.filter(function (f) { return !f.paragraph; }).forEach(function (f, i) {
      if (f.start < pos) { return; }
      out += esc(text.slice(pos, f.start)) + '<mark title="' + esc(f.check.label) + '">' + esc(text.slice(f.start, f.end)) +
        '<span class="wb-inv"> (' + esc(f.check.label) + ")</span></mark>";
      pos = f.end;
    });
    previewText.innerHTML = out + esc(text.slice(pos));
    preview.hidden = false;
    heading.focus();
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); run(); });
  ta.addEventListener("input", function () { if (!err.hidden && ta.value.trim()) { err.hidden = true; ta.removeAttribute("aria-invalid"); } });
  wrap.querySelector(".sg-check-sample").addEventListener("click", function () { ta.value = SAMPLE; run(); });

  // List what the tool checks, grouped by rule
  var seen = {};
  var items = [];
  SG_CHECKS.concat([{ rule: "wp2-6", num: "2.6", title: "Use short sentences and paragraphs", label: "Sentences over 20 words, paragraphs over 3 sentences" }])
    .forEach(function (c) {
      var key = c.rule + c.label;
      if (seen[key]) { return; }
      seen[key] = true;
      items.push("<li>" + esc(c.label) + ' (<a href="' + guideUrl + "#" + c.rule + '">SG-' + esc(c.num) + "</a>)</li>");
    });
  document.querySelector(".sg-check-list").innerHTML = items.join("");
})();
