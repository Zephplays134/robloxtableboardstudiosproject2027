// Reveal panels as they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Auto-updating news feed: entries come from updates.json in this repo.
// Push a new entry there and every visitor sees it on their next load.
async function loadUpdates() {
  const list = document.getElementById("updates-list");
  try {
    const res = await fetch("updates.json", { cache: "no-store" });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    const items = (data.updates || []).slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    if (!items.length) {
      list.innerHTML = '<p class="muted">No updates yet. Teasers and release news land here first.</p>';
      return;
    }
    list.innerHTML = items.map((u) => {
      const d = new Date(u.date + "T12:00:00");
      const when = isNaN(d) ? (u.date || "") : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      return `<div class="update"><span class="when">${when}</span><span class="body">${u.tag ? `<span class="tag">${u.tag}</span>` : ""}${u.text}</span></div>`;
    }).join("");
  } catch (e) {
    list.innerHTML = "<p class='muted'>Updates load from this repo's updates.json. Open this page from its web address to see them.</p>";
  }
}

loadUpdates();
