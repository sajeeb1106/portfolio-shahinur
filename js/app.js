(() => {
  "use strict";
  const STORAGE_KEY = "shahinurPortfolioV2";
  const clone = value => JSON.parse(JSON.stringify(value));
  let data = loadData();
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const safeUrl = value => {
    const url = String(value || "").trim();
    return /^(https?:\/\/|mailto:|tel:|#)/i.test(url) ? url : "";
  };
  const safeImageUrl = value => {
    const url = String(value || "").trim();
    if (/^https?:\/\//i.test(url)) return url;
    return url && !/^[a-z][a-z\d+.-]*:/i.test(url) && !url.startsWith("//") ? url : "";
  };
  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const loaded = saved ? {...clone(DEFAULT_PORTFOLIO_DATA), ...JSON.parse(saved)} : clone(DEFAULT_PORTFOLIO_DATA);
      if (loaded.profile && loaded.profile.photo === "sajeeb.png") loaded.profile.photo = DEFAULT_PORTFOLIO_DATA.profile.photo;
      return loaded;
    }
    catch { return clone(DEFAULT_PORTFOLIO_DATA); }
  }
  function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
  function linkOrText(url, label) { const safe = safeUrl(url); return safe ? `<a href="${esc(safe)}" target="_blank" rel="noopener">${esc(label)}</a>` : ""; }
  function render() {
    const p = data.profile;
    $("#heroName").innerHTML = `${esc(p.name).replace(/\s+(\S+)$/, " <span>$1.</span>")}`;
    $("#heroRole").textContent = p.role || "";
    $("#heroStatus").textContent = p.status || "";
    $("#heroIntro").textContent = p.intro || "";
    $("#aboutText").textContent = p.about || "";
    $("#aboutFocus").textContent = p.focus || "";
    $("#cvButton").href = safeUrl(p.cv) || "#contact";
    $("#cvButton").textContent = p.cv ? "View Resume ↓" : "Add Resume in Admin";
    $("#profilePlaceholder").textContent = p.initials || "SR";
    const img = $("#profileImage");
    if (p.photo && safeImageUrl(p.photo)) { img.src = p.photo; img.hidden = false; $("#profilePlaceholder").hidden = true; }
    else { img.hidden = true; $("#profilePlaceholder").hidden = false; }
    $("#aboutMeta").innerHTML = [p.location && `⌖ ${esc(p.location)}`, p.email && `✉ ${esc(p.email)}`].filter(Boolean).map(x=>`<span class="meta-chip">${x}</span>`).join("");
    $("#heroSocials").innerHTML = data.socials.filter(x=>safeUrl(x.url)).slice(0,4).map(x=>linkOrText(x.url,`${esc(x.name)} ↗`)).join("");
    renderList("educationList", data.education, x=>`<article class="timeline-item"><div class="timeline-date">${esc(x.period)}</div><div><h3>${esc(x.title)}</h3><p><b>${esc(x.institution)}</b>${x.detail ? ` · ${esc(x.detail)}` : ""}</p></div></article>`);
    renderList("experienceList", data.experience, x=>`<article class="experience-card"><div class="org">${esc(x.organization)}</div><h3>${esc(x.role)}</h3><p>${esc(x.description)}</p><div class="period">${esc(x.period)}</div></article>`);
    renderList("skillsList", data.skills, x=>`<article class="skill-card"><span class="skill-icon">✳</span><h3>${esc(x.name)}</h3><p>${esc(x.category)}</p></article>`);
    renderList("projectsList", data.projects, (x,i)=>`<article class="project-card"><div class="project-top"><span class="project-number">0${i+1}</span><span class="project-type">${esc(x.category)}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><div class="tag-list">${String(x.technologies||"").split(",").filter(Boolean).map(t=>`<span class="tag">${esc(t.trim())}</span>`).join("")}</div><div class="project-link">${linkOrText(x.link,"Live project ↗")} ${linkOrText(x.code,"Source code ↗")}</div></article>`);
    $("#projectCount").textContent = `${String(data.projects.length).padStart(2,"0")} PROJECTS`;
    renderList("achievementsList", data.achievements, x=>`<article class="achievement-card"><div class="achievement-icon">✦</div><h3>${esc(x.title)}</h3><p>${esc(x.issuer)} · ${esc(x.year)}</p><p>${esc(x.description)}</p>${linkOrText(x.link,"View credential ↗")}</article>`);
    renderList("codingList", data.coding, x=>`<article class="coding-card"><h3>${esc(x.platform)}</h3><p>${esc(x.username)}<br>${esc(x.note)}</p>${linkOrText(x.url,"Visit profile ↗")}</article>`);
    const pEmail = p.email ? `<a href="mailto:${esc(p.email)}" class="contact-item"><small>EMAIL</small><strong>${esc(p.email)}</strong></a>` : `<div class="contact-item"><small>EMAIL</small><strong>Add your email in Admin</strong></div>`;
    const pPhone = p.phone ? `<a href="tel:${esc(p.phone)}" class="contact-item"><small>PHONE</small><strong>${esc(p.phone)}</strong></a>` : "";
    $("#contactDetails").innerHTML = `${pEmail}${pPhone}<div class="contact-item"><small>LOCATION</small><strong>${esc(p.location||"Add your location")}</strong></div>`;
    $("#socialLinks").innerHTML = data.socials.filter(x=>safeUrl(x.url)).map(x=>linkOrText(x.url,`${esc(x.name)} ↗`)).join("") || "<span class='meta-chip'>Add social URLs from Admin Dashboard</span>";
    $("#year").textContent = new Date().getFullYear();
    Object.entries(data.sections).forEach(([id,visible])=>{ const section = document.getElementById(id); if(section) section.hidden = !visible; });
  }
  function renderList(id, items, template) { const el = document.getElementById(id); el.innerHTML = items.length ? items.map(template).join("") : `<p class="section-subtitle">Content will be added soon.</p>`; }

  const field = (label,key,value,placeholder="") => `<div class="admin-field"><label>${esc(label)}</label><input data-profile="${key}" value="${esc(value)}" placeholder="${esc(placeholder)}"></div>`;
  const area = (label,key,value) => `<div class="admin-field"><label>${esc(label)}</label><textarea data-profile="${key}">${esc(value)}</textarea></div>`;
  function buildAdmin() {
    const p=data.profile;
    $("#profileFields").innerHTML = field("Full name","name",p.name)+field("Initials","initials",p.initials)+field("Professional headline","role",p.role)+field("Availability status","status",p.status)+area("Hero introduction","intro",p.intro)+area("About me","about",p.about)+field("Main interests","focus",p.focus)+field("Location","location",p.location)+field("Email","email",p.email)+field("Phone","phone",p.phone)+field("Resume URL / file path","cv",p.cv)+field("Profile photo path","photo",p.photo);
    $("#socialFields").innerHTML=data.socials.map((x,i)=>`<div class="admin-row"><div><strong>${esc(x.name)}</strong><small>${esc(x.url||"No URL added")}</small></div><div class="row-actions"><button data-edit-social="${i}">Edit</button><button class="delete" data-delete-social="${i}">Delete</button></div></div>`).join("");
    const labels={about:"About",education:"Education",experience:"Experience",skills:"Skills",projects:"Projects",achievements:"Achievements",coding:"Coding Profiles",contact:"Contact"};
    $("#sectionControls").innerHTML=Object.entries(labels).map(([k,label])=>`<label class="visibility-item">${label}<input type="checkbox" data-section="${k}" ${data.sections[k]?"checked":""}></label>`).join("");
    buildCollection("education","educationEditor",["period","title","institution","detail"],["Period","Degree / programme","Institution","Details"]);
    buildCollection("experience","experienceEditor",["role","organization","period","description"],["Role","Organization","Period","Description"]);
    buildCollection("skills","skillsEditor",["name","category"],["Skill name","Category"]);
    buildCollection("projects","projectsEditor",["title","description","technologies","category","link","code"],["Project title","Description","Technologies (comma separated)","Category","Live URL","Source code URL"]);
    buildCollection("achievements","achievementsEditor",["title","issuer","year","description","link"],["Title","Issuer","Year","Description","Credential URL"]);
    buildCollection("coding","codingEditor",["platform","username","url","note"],["Platform","Username / handle","Profile URL","Note"]);
  }
  const collectionMap={education:"education",experience:"experience",skills:"skills",projects:"projects",achievements:"achievements",coding:"coding"};
  function buildCollection(key,target,keys,labels) {
    const list=data[collectionMap[key]]||[];
    $( "#"+target).innerHTML=list.map((item,i)=>`<div class="admin-row"><div><strong>${esc(item.title||item.name||item.role||item.platform||item.organization||"Item")}</strong><small>${esc(item.period||item.category||item.issuer||item.username||item.institution||"")}</small></div><div class="row-actions"><button data-edit="${key}:${i}">Edit</button><button class="delete" data-delete="${key}:${i}">Delete</button></div></div>`).join("") || "<p class='admin-note'>No items yet. Use Add to create one.</p>";
    $( "#"+target).dataset.keys=JSON.stringify(keys); $( "#"+target).dataset.labels=JSON.stringify(labels);
  }
  function editItem(key,index) {
    const keys=JSON.parse($("#"+({education:"educationEditor",experience:"experienceEditor",skills:"skillsEditor",projects:"projectsEditor",achievements:"achievementsEditor",coding:"codingEditor"})[key]).dataset.keys);
    const labels=JSON.parse($("#"+({education:"educationEditor",experience:"experienceEditor",skills:"skillsEditor",projects:"projectsEditor",achievements:"achievementsEditor",coding:"codingEditor"})[key]).dataset.labels);
    const item=data[key][index]; const updated={...item};
    for(let i=0;i<keys.length;i++){const answer=prompt(labels[i],item[keys[i]]||"");if(answer===null)return;updated[keys[i]]=answer;}
    data[key][index]=updated; buildAdmin(); render();
  }
  function addItem(key) {
    const target={education:"educationEditor",experience:"experienceEditor",skills:"skillsEditor",projects:"projectsEditor",achievements:"achievementsEditor",coding:"codingEditor"}[key];
    const keys=JSON.parse($("#"+target).dataset.keys), labels=JSON.parse($("#"+target).dataset.labels), item={};
    for(let i=0;i<keys.length;i++){const answer=prompt(labels[i],"");if(answer===null)return;item[keys[i]]=answer;}
    data[key].push(item);buildAdmin();render();
  }
  function activateTab(tab) {
    document.querySelectorAll(".admin-tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===tab));
    document.querySelectorAll(".admin-pane").forEach(x=>x.classList.toggle("active",x.id==="pane-"+tab));
  }
  function openAdmin(){buildAdmin();$("#adminModal").classList.add("open");$("#adminModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
  function closeAdmin(){$("#adminModal").classList.remove("open");$("#adminModal").setAttribute("aria-hidden","true");document.body.style.overflow="";}
  $("#adminOpen").addEventListener("click",openAdmin);$("#adminClose").addEventListener("click",closeAdmin);
  $("#adminModal").addEventListener("click",e=>{if(e.target.id==="adminModal")closeAdmin();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAdmin();});
  document.querySelectorAll(".admin-tab").forEach(btn=>btn.addEventListener("click",()=>activateTab(btn.dataset.tab)));
  $("#saveAll").addEventListener("click",()=>{
    document.querySelectorAll("[data-profile]").forEach(el=>data.profile[el.dataset.profile]=el.value.trim());
    persist();render();$("#saveMessage").textContent="Saved successfully in this browser.";
  });
  $("#addSocial").addEventListener("click",()=>{const name=prompt("Social platform name");if(!name)return;const url=prompt("Profile URL")||"";data.socials.push({name,url});buildAdmin();render();});
  $("#socialFields").addEventListener("click",e=>{
    const edit=e.target.closest("[data-edit-social]"), del=e.target.closest("[data-delete-social]");
    if(edit){const i=+edit.dataset.editSocial;const name=prompt("Platform name",data.socials[i].name);if(name===null)return;const url=prompt("Profile URL",data.socials[i].url);if(url===null)return;data.socials[i]={name,url};buildAdmin();render();}
    if(del){data.socials.splice(+del.dataset.deleteSocial,1);buildAdmin();render();}
  });
  $("#sectionControls").addEventListener("change",e=>{if(e.target.dataset.section){data.sections[e.target.dataset.section]=e.target.checked;render();}});
  document.querySelectorAll("[data-add]").forEach(()=>{});
  [["addEducation","education"],["addExperience","experience"],["addSkill","skills"],["addProject","projects"],["addAchievement","achievements"],["addCoding","coding"]].forEach(([id,key])=>$("#"+id).addEventListener("click",()=>addItem(key)));
  document.querySelector(".admin-content").addEventListener("click",e=>{
    const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
    if(edit){const [key,index]=edit.dataset.edit.split(":");editItem(key,+index);}
    if(del){const [key,index]=del.dataset.delete.split(":");if(confirm("Delete this item?")){data[key].splice(+index,1);buildAdmin();render();}}
  });
  $("#exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="shahinur-portfolio-data.json";a.click();URL.revokeObjectURL(url);});
  $("#importData").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const imported=JSON.parse(reader.result);if(!imported.profile||!imported.sections)throw new Error("Invalid format");data=imported;persist();buildAdmin();render();$("#saveMessage").textContent="Data imported successfully.";}catch{alert("Could not import this file. Please choose a portfolio JSON export.");}};reader.readAsText(file);e.target.value="";});
  $("#resetData").addEventListener("click",()=>{if(confirm("Reset all portfolio content to the original demo data?")){data=clone(DEFAULT_PORTFOLIO_DATA);persist();buildAdmin();render();$("#saveMessage").textContent="Demo data restored."; }});
  $("#themeBtn").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("shahinurTheme",document.body.classList.contains("light")?"light":"dark");});
  if(localStorage.getItem("shahinurTheme")==="light")document.body.classList.add("light");
  $("#menuBtn").addEventListener("click",()=>$("#navLinks").classList.toggle("open"));
  $("#navLinks").addEventListener("click",e=>{if(e.target.closest("a"))$("#navLinks").classList.remove("open");});
  render();
})();