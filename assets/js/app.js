const DATA_URL = "data/portfolio.json";
const $ = (id) => document.getElementById(id);
const esc = (value="") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function loadPortfolio(){
  const res = await fetch(DATA_URL);
  if(!res.ok) throw new Error("Could not load portfolio data");
  const d = await res.json(); const p=d.profile;
  document.title=`${p.name} | ${p.title}`;
  $("heroName").innerHTML=`${esc(p.name)}<span class="accent">.</span>`;
  $("heroTitle").textContent=p.title;
  $("heroSummary").textContent="Building reliable cloud infrastructure, automating delivery pipelines and simplifying deployments.";
  $("aboutSummary").textContent=p.summary;
  $("heroSocial").innerHTML=`<a href="${esc(p.github)}" target="_blank" rel="noopener">GITHUB ↗</a><a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LINKEDIN ↗</a><span>${esc(p.location.toUpperCase())}</span>`;
  $("quickFacts").innerHTML=`<div class="fact"><strong>3</strong><span>Professional roles</span></div><div class="fact"><strong>2</strong><span>Featured projects</span></div><div class="fact"><strong>5+</strong><span>Core skill areas</span></div>`;
  $("skillsGrid").innerHTML=d.skills.map(s=>`<article class="skill-card"><h3>${esc(s.category)}</h3><div class="skill-tags">${s.items.map(i=>`<span class="skill-tag">${esc(i)}</span>`).join("")}</div></article>`).join("");
  $("experienceList").innerHTML=d.experience.map(e=>`<article class="timeline-item"><div class="timeline-top"><div><h3>${esc(e.role)}</h3><div class="timeline-company">${esc(e.company)}</div></div><span class="timeline-period">${esc(e.period)}</span></div><ul>${e.highlights.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></article>`).join("");
  $("projectsGrid").innerHTML=d.projects.map((p,i)=>`<article class="project-card"><span class="project-number">PROJECT / 0${i+1}</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><ul>${p.highlights.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="stack-tags">${p.stack.map(x=>`<span class="stack-tag">${esc(x)}</span>`).join("")}</div></article>`).join("");
  $("educationList").innerHTML=d.education.map(e=>`<h3>${esc(e.qualification)}</h3><p>${esc(e.institution)} · ${esc(e.period)}</p>`).join("");
  $("languageList").innerHTML=d.languages.map(l=>`<div><strong>${esc(l.name)}</strong><span>${esc(l.level)}</span></div>`).join("");
  $("contactLinks").innerHTML=`<a href="mailto:${esc(p.email)}">✉ &nbsp; ${esc(p.email)}</a><a href="tel:${esc(p.phone.replace(/\s/g,""))}">☎ &nbsp; ${esc(p.phone)}</a><a href="${esc(p.linkedin)}" target="_blank" rel="noopener">in &nbsp; LinkedIn profile ↗</a><a href="${esc(p.github)}" target="_blank" rel="noopener">⌘ &nbsp; GitHub profile ↗</a>`;
  $("downloadCv").href = "assets/documents/Vaisak_DevOps_CV.pdf";
  $("downloadCv").setAttribute("download", "Vaisak_DevOps_CV.pdf");
  $("person-schema").textContent=JSON.stringify({"@context":"https://schema.org","@type":"Person","name":p.name,"jobTitle":p.title,"email":p.email,"url":"https://vaisak1992.github.io","sameAs":[p.github,p.linkedin],"address":{"@type":"PostalAddress","addressLocality":"Nilambur","addressRegion":"Kerala","addressCountry":"IN"}});
}
loadPortfolio().catch(err=>console.error(err));
const nav=$("mainNav"), menu=$("menuToggle");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
