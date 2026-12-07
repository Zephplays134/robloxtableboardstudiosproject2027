// Reveal panels as they scroll into view (with a graceful fallback).
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("shown");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("shown"));
}

// Auto-updating news feed: entries come from updates.json in this repo.
// Push a new entry there and every visitor sees it on their next load.
function formatWhen(value) {
  const d = new Date(value + "T12:00:00");
  return isNaN(d) ? value || "" : d.toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
}

function buildUpdate(u) {
  const row = document.createElement("div");
  row.className = "update";

  const when = document.createElement("span");
  when.className = "when";
  when.textContent = formatWhen(u.date);
  if (u.date) {
    const time = document.createElement("time");
    time.dateTime = u.date;
    time.textContent = when.textContent;
    when.textContent = "";
    when.appendChild(time);
  }

  const body = document.createElement("span");
  body.className = "body";
  if (u.tag) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = u.tag;
    body.appendChild(tag);
  }
  body.appendChild(document.createTextNode(u.text || ""));

  row.append(when, body);
  return row;
}

async function loadUpdates() {
  const list = document.getElementById("updates-list");
  try {
    const res = await fetch("updates.json", { cache: "no-store" });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    const items = (Array.isArray(data.updates) ? data.updates : [])
      .slice()
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

    if (!items.length) {
      list.innerHTML = '<p class="muted">No updates yet. Teasers and release news land here first.</p>';
      return;
    }
    list.replaceChildren(...items.map(buildUpdate));
  } catch (e) {
    list.innerHTML = "<p class='muted'>Updates load from this repo's updates.json. Open this page from its web address to see them.</p>";
  }
}

loadUpdates();

// Keep the copyright year current.
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();