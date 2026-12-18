// Accessible scroll reveal with a reduced-motion fallback.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("shown");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("shown"));
}

// Render the repository-maintained update feed as text, not injected HTML.
async function loadUpdates() {
  const list = document.getElementById("updates-list");
  if (!list) return;
  try {
    const response = await fetch("updates.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Update feed unavailable");
    const data = await response.json();
    const entries = Array.isArray(data.updates) ? data.updates.slice() : [];
    entries.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    list.replaceChildren();
    if (!entries.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "No tracker updates have been added yet.";
      list.append(empty);
      return;
    }
    entries.forEach((entry) => {
      const row = document.createElement("article");
      row.className = "update";
      const date = document.createElement("time");
      date.className = "when";
      date.textContent = entry.date || "Undated";
      if (entry.date) date.dateTime = entry.date;
      const body = document.createElement("p");
      body.className = "body";
      if (entry.tag) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = entry.tag;
        body.append(tag);
      }
      body.append(document.createTextNode(String(entry.text || "")));
      row.append(date, body);
      list.append(row);
    });
  } catch {
    list.replaceChildren();
    const message = document.createElement("p");
    message.className = "muted";
    message.textContent = "The update feed could not be loaded. Open the deployed page over HTTPS, or check updates.json in the repository.";
    list.append(message);
  }
}
loadUpdates();