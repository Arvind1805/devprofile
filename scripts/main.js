import { profile } from "../config/profile.js";

// BASIC INFO
document.getElementById("username-prefix").textContent =
  profile.username.prefix;

document.getElementById("username-suffix").textContent =
  profile.username.suffix;

document.getElementById("name").textContent = profile.name;
document.getElementById("role").textContent = profile.role;
document.getElementById("location").textContent = profile.location;
document.getElementById("email").textContent = profile.email;

// IMAGES
// document.getElementById("avatar").src = profile.images.avatar;
document.getElementById("profile-image").style.backgroundImage =
  `url("${profile.images.profileimage}")`;

// LINKS
document.getElementById("github").href = profile.links.github;
document.getElementById("linkedin").href = profile.links.linkedin;

// STATS
document.getElementById("stat-experience").textContent = profile.stats.experience;
document.getElementById("stat-solved").textContent = profile.stats.solved;
document.getElementById("stat-views").textContent = profile.stats.views;
document.getElementById("stat-projects").textContent = profile.stats.projects;
document.getElementById("user-heatmap").src = profile.links.heatmap;

document.getElementById("problem-stats-easy").textContent = profile.problemstats.easy;
document.getElementById("problem-stats-med").textContent = profile.problemstats.medium;
document.getElementById("problem-stats-hard").textContent = profile.problemstats.hard;
// SKILLS
const skills = document.getElementById("skills-container");
profile.skills.forEach(skill => {
  skills.innerHTML += `<span class="px-3 py-1 bg-surface border border-border-muted text-white/70 text-xs font-medium rounded hover:border-primary transition-colors">${skill}</span>`;
});

// PROJECTS
const projects = document.getElementById("projects-container");
profile.projects.forEach(p => {
  projects.innerHTML += `<div class="group flex flex-col p-6 bg-surface hover:bg-white/[0.02] transition-all border-b border-border-muted last:border-b-0">
      <div class="flex justify-between items-start mb-2">
      <h4 class="text-lg font-bold text-white group-hover:text-primary transition-colors flex items-center gap-2">
      <span class="material-symbols-outlined text-sm">folder_open</span>
                                          ${p.title}
                                      </h4>
      <div class="flex gap-4 text-white/40 text-xs font-bold">

      </div>
      </div>
      <p class="text-white/60 text-sm mb-4 leading-relaxed">
                                      ${p.description}</p>
      <div class="flex items-center gap-4">
      <div class="flex items-center gap-1.5">
      <span class="w-2.5 h-2.5 rounded-full bg-[#ffb700]"></span>
      <span class="text-white/50 text-xs font-bold uppercase tracking-tighter">${p.techLabel}</span>
      </div>
      <span class="text-white/20 text-xs tracking-tighter uppercase font-medium">${p.status}</span>
      </div>`;

  // projects.innerHTML += `
  //   <div>
  //     <h4>${p.title}</h4>
  //     <p>${p.description}</p>
  //     <small>${p.status}</small>
  //   </div>
  // `;
});

// PUBLICATIONS
const pubs = document.getElementById("publications-container");
profile.publications.forEach(p => {
  pubs.innerHTML += `<div class="group flex flex-col p-6 bg-surface hover:bg-white/[0.02] transition-all border-b border-border-muted last:border-b-0">
<div class="flex justify-between items-start mb-2">
<h4 class="text-lg font-bold text-white group-hover:text-primary transition-colors flex items-center gap-2">
<span class="material-symbols-outlined text-sm">description</span>
                                    ${p.title}
                                </h4>
<div class="flex gap-4 text-white/40 text-xs font-bold">
<span class="tracking-widest uppercase">${p.year}</span>
</div>
</div>
<p class="text-white/60 text-sm mb-4 leading-relaxed">
                                ${p.description}</p>
<div class="flex items-center gap-4">
<div class="flex items-center gap-1.5">
<span class="text-primary/70 text-xs font-bold uppercase tracking-tighter">${p.journal}</span>
</div>
</div>

</div>`;

  // pubs.innerHTML += `
  //   <div>
  //     <h4>${p.title}</h4>
  //     <p>${p.description}</p>
  //     <small>${p.journal} • ${p.year}</small>
  //   </div>
  // `;
});

// CERTIFICATIONS
const certs = document.getElementById("certifications-container");
certs.innerHTML = "";
profile.certifications.forEach(c => {
  certs.innerHTML += `
  <div class="relative">
<span class="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-border-muted border-4 border-background-dark box-content"></span>
<p class="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">${c.year}</p>
<h4 class="text-white font-bold text-base">${c.title}</h4>
<p class="text-white/50 text-xs font-medium mt-1">${c.issuer}</p>
</div>`;
});

const exp = document.getElementById("experience-container");
exp.innerHTML = "";
profile.experience.forEach(c =>{
  exp.innerHTML += `
<div class="relative">
<span class="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-primary border-4 border-background-dark box-content"></span>
<p class="text-primary text-[10px] font-black uppercase tracking-widest mb-1">${c.year}</p>
<h4 class="text-white font-bold text-base">${c.role}<br> @ ${c.company}</h4>
<p class="text-white/50 text-xs font-medium mt-1">${c.description}</p>
</div>`;
})

const edu = document.getElementById("education-container");
edu.innerHTML = "";
profile.education.forEach(e =>{
  edu.innerHTML += `
  <div class="relative">
<span class="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-primary border-4 border-background-dark box-content"></span>
<p class="text-primary text-[10px] font-black uppercase tracking-widest mb-1">${e.year}</p>
<h4 class="text-white font-bold text-base">${e.course}</h4>
<p class="text-white/50 text-xs font-medium mt-1">${e.name}<br>CGPA: ${e.CGPA}</p>
</div>`;
})

// FOOTER
document.getElementById("status").textContent = "Status: " + profile.footer.status;
document.getElementById("build").textContent = "Build: " + profile.footer.build;