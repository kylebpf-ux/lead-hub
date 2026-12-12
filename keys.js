// BPF Hub one-key shortcuts for the work screens (v7.96, Sat 12 Dec 2026; docs/pro-crm-study.html item 8, the Linear and
// Intercom triage pattern: move through a queue and give a verdict with one key).
//   HubKeys.bind(host, { ArrowDown: fn, j: fn, d: fn, ... })
// The keys work only while `host` is on the page (a screen that is gone stops listening by itself; binding again replaces the
// last screen's keys). They never fire while someone is typing in a field (input, text box, picker, anything editable), with
// Cmd, Ctrl or Alt held (so Cmd+K and the browser's own keys keep working), or while a dialog, drawer, menu or popup is open.
// Letter keys are matched in lower case. A handler that returns false lets the key through.
(function(){
  "use strict";
  let cur = null;
  const typing = el => !!el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || !!el.isContentEditable);
  const shown = el => !!el && !el.closest("[hidden]") && el.getAttribute("aria-hidden") !== "true";
  const overlayOpen = () => !!document.getElementById("dlg") || !!document.getElementById("drawer")
    || [...document.querySelectorAll('[role="dialog"], #nPanel, .hmenu, .sh-pop')].some(shown);
  addEventListener("keydown", e => {
    if (!cur) return;
    if (!cur.host.isConnected) { cur = null; return; }
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (typing(e.target) || typing(document.activeElement) || overlayOpen()) return;
    const k = e.key && e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const fn = cur.map[k]; if (!fn) return;
    if (fn(e) === false) return;
    e.preventDefault();
  });
  window.HubKeys = { bind(host, map){ cur = host ? { host, map: map || {} } : null; }, typing };
})();
