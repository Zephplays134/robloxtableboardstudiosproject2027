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

// Evidence-led YES / NO question switcher.
const verdicts = {
 listed:{label:"YES",title:"Project 2027 is publicly listed.",copy:"A public listing associated with Tableboard Studios shows Project 2027 as “To be announced”. This supports YES for the listing question only.",yes:true},
 active:{label:"NOT CONFIRMED",title:"Active development is not independently verified.",copy:"The public listing does not prove that developers are actively working on the project right now. A direct, current developer statement would be needed.",yes:false},
 month:{label:"NO VERIFIED MONTH",title:"A release month is not confirmed in this tracker.",copy:"The listing labels the project 2027, but it does not provide a verified month or exact launch date. Do not treat a guessed month as official.",yes:false},
 cruise:{label:"NOT CONFIRMED",title:"Cruise-ship gameplay is not confirmed by the listing.",copy:"Tableboard Studios is associated with Cruise Ship Simulator, but that alone does not prove Project 2027 will be a cruise-ship game. Wait for a direct project announcement.",yes:false}
};
const verdictButtons=document.querySelectorAll("[data-question]");
const verdictLabel=document.getElementById("verdict-label");
const verdictTitle=document.getElementById("verdict-title");
const verdictCopy=document.getElementById("verdict-copy");
verdictButtons.forEach((button)=>button.addEventListener("click",()=>{
 const item=verdicts[button.dataset.question];
 if(!item||!verdictLabel||!verdictTitle||!verdictCopy)return;
 verdictLabel.textContent=item.label;
 verdictLabel.classList.toggle("yes",item.yes);
 verdictTitle.textContent=item.title;
 verdictCopy.textContent=item.copy;
 verdictButtons.forEach((other)=>{
  const selected=other===button;
  other.classList.toggle("active",selected);
  other.setAttribute("aria-pressed",String(selected));
 });
}));

// Copy a concise, carefully qualified answer for sharing.
const copyButton=document.getElementById("copy-verdict");
const copyStatus=document.getElementById("copy-status");
if(copyButton&&copyStatus){
 copyButton.addEventListener("click",async()=>{
  const answer="YES — Project 2027 is publicly listed in a Tableboard Studios group listing as 'To be announced'. However, that listing alone does not confirm active development right now, a release month, or cruise-ship gameplay. Check official Tableboard Studios announcements for updates.";
  try{
   if(!navigator.clipboard||!window.isSecureContext)throw new Error("Clipboard unavailable");
   await navigator.clipboard.writeText(answer);
   copyStatus.textContent="Answer copied.";
  }catch{
   copyStatus.textContent="Copy is unavailable in this browser. Select and copy the answer above.";
  }
 });
}
