/* ==========================================================================
   design.canada.ca prototype: live examples with Preview / Code tabs and Copy code
   Follows the WAI-ARIA tabs pattern (arrow keys, Home, End).
   Without JavaScript, both the preview and the code show one after the other.
   ========================================================================== */
(function () {
  "use strict";

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      ta.remove();
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-sg-example]"), function (ex) {
    var tabs = Array.prototype.slice.call(ex.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
    var copyBtn = ex.querySelector(".sg-copy-code");
    var status = ex.querySelector(".sg-copy-status");
    var codePanel = panels[1];

    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) { tabs[i].focus(); }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = tabs.length, to = null;
        if (k === "ArrowRight") { to = (i + 1) % n; }
        else if (k === "ArrowLeft") { to = (i - 1 + n) % n; }
        else if (k === "Home") { to = 0; }
        else if (k === "End") { to = n - 1; }
        if (to !== null) { e.preventDefault(); select(to, true); }
      });
    });

    copyBtn.hidden = false;
    var label = copyBtn.firstChild.nodeValue;
    copyBtn.addEventListener("click", function () {
      var pre = codePanel.querySelector("pre");
      copyText(pre ? pre.textContent : "").then(function () {
        copyBtn.firstChild.nodeValue = "Copied";
        status.textContent = "Code copied to your clipboard.";
        setTimeout(function () { copyBtn.firstChild.nodeValue = label; status.textContent = ""; }, 3000);
      }, function () {
        status.textContent = "Couldn't copy. Select the code in the Code tab and copy it.";
        select(1, true);
      });
    });

    var openCode = ex.getAttribute("data-sg-open") === "code" && location.hash === "#" + ex.id;
    select(openCode ? 1 : 0, false);
  });

  // Links like "Copy the code for ..." jump to an example and open its Code tab
  window.addEventListener("hashchange", function () {
    var ex = document.getElementById(location.hash.slice(1));
    if (ex && ex.hasAttribute("data-sg-example")) {
      var codeTab = ex.querySelectorAll('[role="tab"]')[1];
      if (codeTab) { codeTab.click(); }
    }
  });
})();
