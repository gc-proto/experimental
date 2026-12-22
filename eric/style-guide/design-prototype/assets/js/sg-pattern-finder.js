/* ==========================================================================
   design.canada.ca prototype: step-by-step pattern finder
   Data: _data/pattern-finder.yml (generated from the official finder page),
   embedded in the page as JSON. One question per step, with Back and Start again.
   ========================================================================== */
(function () {
  "use strict";
  var box = document.getElementById("sg-finder");
  var dataEl = document.getElementById("sg-finder-data");
  if (!box || !dataEl) { return; }
  var data = JSON.parse(dataEl.textContent);
  var stage = box.querySelector(".sg-finder-stage");
  var actions = box.querySelector(".sg-finder-actions");
  var back = box.querySelector(".sg-finder-back");
  var restart = box.querySelector(".sg-finder-restart");
  var trail = box.querySelector(".sg-finder-trail");
  var stepLabel = box.querySelector(".sg-finder-step");
  var path = []; // [{q: questionId, i: optionIndex}]

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function current() {
    var q = data.start;
    for (var k = 0; k < path.length; k++) {
      var opt = data.questions[path[k].q].options[path[k].i];
      if (opt.result) { return { result: opt.result }; }
      q = opt.next;
    }
    return { question: q };
  }

  function render(focus) {
    var at = current();
    stage.hidden = false;
    actions.hidden = path.length === 0;
    back.hidden = path.length === 0;
    restart.hidden = !at.result;
    if (at.question) {
      var q = data.questions[at.question];
      stepLabel.textContent = "Question " + (path.length + 1);
      stage.innerHTML = '<fieldset><legend tabindex="-1"><span class="wb-inv">Question ' + (path.length + 1) + ": </span>" + esc(q.text) + "</legend>" +
        '<ul class="sg-finder-options">' + q.options.map(function (o, i) {
          return '<li><button type="button" class="sg-finder-option" data-i="' + i + '">' + esc(o.label) + "</button></li>";
        }).join("") + "</ul></fieldset>";
      Array.prototype.forEach.call(stage.querySelectorAll(".sg-finder-option"), function (b) {
        b.addEventListener("click", function () { path.push({ q: at.question, i: +b.getAttribute("data-i") }); render(true); });
      });
      if (focus) { stage.querySelector("legend").focus(); }
    } else {
      var r = data.results[at.result];
      stepLabel.textContent = "Your result";
      stage.innerHTML = '<p class="sg-hint mrgn-bttm-sm">We recommend</p>' +
        '<h3 tabindex="-1" class="mrgn-tp-0">' + esc(r.title) +
        (r.kind ? ' <span class="sg-badge sg-badge-' + r.kind.key + '">' + esc(r.kind.label) + "</span>" : "") +
        "</h3>" + r.html;
      if (focus) { stage.querySelector("h3").focus(); }
    }
    var labels = path.map(function (p) { return data.questions[p.q].options[p.i].label; });
    trail.hidden = labels.length === 0;
    trail.textContent = labels.length ? "Your answers: " + labels.join(" › ") : "";
  }

  back.addEventListener("click", function () { path.pop(); render(true); });
  restart.addEventListener("click", function () { path = []; render(true); });
  render(false);
})();
