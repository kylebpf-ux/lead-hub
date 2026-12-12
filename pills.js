// BPF Hub pill colours (v7.95, Sat 12 Dec 2026; docs/pro-crm-study.html item 9). The one map from a value to its pill tone,
// used by every screen (sheets' pill columns, the record header, the Pipeline cards, lists of orders, plans, clients, calls,
// sequences). The colours themselves are tokens in app/pills.css. To change what colour something is, change it here, once.
//   HubPill.cls(kind, value)  -> "t-good" | "t-warn" | "t-bad" | "t-info" | "t-muted" | "t-ag" | "t-pf" | "t-gb" | "t-prog" | ""
//   HubPill.html(text, kind, value, tip)  -> '<span class="pill t-…" title="…">text</span>'
// kinds: gate, stage (opportunity stage, database value or the name on screen), status (lead status code or label),
// program, lifecycle, order, plan, client, bought, call, touch, band (match), product, warmth.
(function(){
  "use strict";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = {
    gate: { Clear: "good", Check: "warn", Paused: "info", Blocked: "bad" },
    stage: { "Outreach begun": "info", "Emailed, no reply": "info", "In conversation": "info", "Consult scheduled": "info", "Consult booked": "info",
      "Needs & wants discovered": "info", "Consult held": "info", "Offer made": "info", "Offer accepted (won)": "good", Won: "good",
      "Offer declined (lost)": "bad", Lost: "bad", "Requested do not contact": "bad", "Asked us to stop": "bad", "Inactive / paused": "muted", Paused: "muted" },
    status: { new: "muted", researching: "muted", to_vet: "warn", qualified: "info", emailed: "info", in_conversation: "info", paused: "muted",
      won: "good", lost: "bad", do_not_contact: "bad", disqualified: "muted", merged: "muted" },
    program: { Agency: "ag", Pathfinders: "pf", Groundbreakers: "gb" },
    lifecycle: { Customer: "good", Lead: "warn", "Consult booked": "warn" },
    order: { Paid: "good", "Partly refunded": "warn", Refunded: "bad", Failed: "bad", Free: "muted" },
    plan: { Active: "good", Paused: "warn", Completed: "muted", Cancelled: "bad" },
    bought: { Bought: "good", Check: "warn", "Didn't buy": "muted" },
    call: { Scheduled: "info", Upcoming: "info", Rescheduled: "info", Held: "good", Completed: "good", Removed: "muted", "No-show": "bad", "No show": "bad", Canceled: "bad", Cancelled: "bad", Past: "" },
    touch: { Sent: "good", "Draft failed": "bad", "Send failed": "bad", Bounced: "bad", Drafted: "info", "Draft requested": "info", "Send requested": "info" },
    band: { Strong: "good", Likely: "warn" },
    product: { Live: "good" },
    warmth: { Hot: "hot", Warm: "warm", Cold: "cold" }
  };
  // Lead statuses can be renamed (lead_statuses.label); the labels the app loaded map back to their codes.
  let labels = {};
  function setStatuses(list){ labels = {}; (list || []).forEach(s => { if (s && s.label) labels[s.label] = s.code; }); }
  function tone(kind, v){
    if (v == null || v === "") return "";
    const m = T[kind]; if (!m) return "";
    if (kind === "status") return m[v] || m[labels[v]] || "";
    if (kind === "program") return m[v] || "prog";
    if (kind === "touch") return m[v] || "warn";   // anything else waits on a person
    if (kind === "client") return /^active/i.test(v) ? "good" : /paus|ending|offboard|refund/i.test(v) ? "warn" : "";
    return m[v] || "";
  }
  function cls(kind, v){ const t = tone(kind, v); return !t ? "" : kind === "warmth" ? "warm-" + t : "t-" + t; }
  function html(text, kind, v, tip, extra){ return `<span class="pill ${cls(kind, v === undefined ? text : v)}${extra ? " " + extra : ""}"${tip ? ` title="${esc(tip)}"` : ""}>${esc(text)}</span>`; }
  window.HubPill = { cls, tone, html, setStatuses, TONES: T };
})();
