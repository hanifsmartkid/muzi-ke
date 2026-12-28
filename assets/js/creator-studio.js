(() => {
  "use strict";
  const KEY = "muzike-creator-studio-v1";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  let releases = read();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const style = document.createElement("style");
  style.textContent = `
    .mcs-launch{position:fixed;right:18px;bottom:158px;z-index:24;background:#f4c35d;color:#17130a;border:0;border-radius:10px;padding:12px 14px;font-weight:800;box-shadow:0 8px 28px #0008}
    .mcs-panel{display:none;position:fixed;z-index:35;inset:5vh 3vw;max-width:980px;margin:auto;max-height:90vh;overflow:auto;background:#151419;color:#f7f4ed;border:1px solid #544128;border-radius:18px;padding:20px;box-shadow:0 20px 80px #000d}
    .mcs-panel.open{display:block}.mcs-head{display:flex;justify-content:space-between;gap:12px;align-items:center}.mcs-panel h2{margin:0;font-size:24px}.mcs-sub{color:#aaa;font-size:12px;line-height:1.5}.mcs-close{background:none;border:0;color:#eee;font-size:26px}
    .mcs-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.mcs-field{display:flex;flex-direction:column;gap:6px}.mcs-field.full{grid-column:1/-1}.mcs-field label{font-size:11px;color:#eac36e;font-weight:700}.mcs-field input,.mcs-field select,.mcs-field textarea{width:100%;box-sizing:border-box;background:#0e0d11;color:#fff;border:1px solid #393640;border-radius:9px;padding:10px;font:inherit;font-size:13px}.mcs-field textarea{min-height:80px;resize:vertical}.mcs-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.mcs-actions button,.mcs-release button{border:1px solid #49434a;background:#242128;color:#f4c35d;border-radius:8px;padding:9px 12px;font-size:12px;font-weight:700}.mcs-actions .gold{background:#f4c35d;color:#17130a;border-color:#f4c35d}.mcs-list{margin-top:22px}.mcs-release{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #343139}.mcs-cover{width:54px;height:54px;border-radius:8px;object-fit:cover;background:#29262d}.mcs-release-info{flex:1;min-width:0}.mcs-release-info strong{display:block;overflow-wrap:anywhere}.mcs-release-info small{display:block;color:#aaa;margin-top:4px}.mcs-status{display:inline-block;border:1px solid #5b4b2b;border-radius:99px;padding:3px 7px;color:#f4c35d;font-size:10px;margin-top:5px}.mcs-preview{max-width:100%;max-height:190px;margin-top:8px;border-radius:8px}.mcs-note{background:#211e23;border:1px solid #3c363f;border-radius:10px;padding:10px;color:#bcb6c0;font-size:11px;line-height:1.5;margin-top:12px}
    @media(max-width:600px){.mcs-launch{right:10px;bottom:150px}.mcs-panel{inset:2vh 2vw;max-height:96vh;padding:14px}.mcs-grid{grid-template-columns:1fr}.mcs-field.full{grid-column:auto}.mcs-release{align-items:flex-start}.mcs-release button{padding:7px}.mcs-panel h2{font-size:20px}}
  `;
  document.head.appendChild(style);
  const launch = document.createElement("button");
  launch.className = "mcs-launch"; launch.textContent = "✦ Creator Studio"; launch.setAttribute("aria-expanded","false");
  const panel = document.createElement("section");
  panel.className = "mcs-panel"; panel.setAttribute("aria-label","Creator Studio");
  panel.innerHTML = `
    <div class="mcs-head"><div><div style="font-size:10px;letter-spacing:2px;color:#f4c35d;font-weight:800">MUZI-KE · CREATOR HUB</div><h2>Creator Studio</h2></div><button class="mcs-close" aria-label="Close Creator Studio">×</button></div>
    <p class="mcs-sub">Prepare a music release or video, preview local media, save drafts and export a release manifest.</p>
    <form id="mcs-form">
      <div class="mcs-grid">
        <div class="mcs-field"><label for="mcs-title">RELEASE TITLE *</label><input id="mcs-title" maxlength="100" required placeholder="e.g. Coastline Afterglow"></div>
        <div class="mcs-field"><label for="mcs-type">CONTENT TYPE</label><select id="mcs-type"><option>Music track</option><option>Music video</option><option>Short</option><option>Podcast</option></select></div>
        <div class="mcs-field"><label for="mcs-artist">ARTIST / CREATOR</label><input id="mcs-artist" maxlength="80" placeholder="Artist or channel name"></div>
        <div class="mcs-field"><label for="mcs-genre">GENRE / CATEGORY</label><select id="mcs-genre"><option>Afropop</option><option>Gengetone</option><option>Genge</option><option>Gospel</option><option>Benga</option><option>Hip-hop</option><option>R&B</option><option>Afrofusion</option><option>Podcast</option><option>Other</option></select></div>
        <div class="mcs-field full"><label for="mcs-description">DESCRIPTION</label><textarea id="mcs-description" maxlength="800" placeholder="Tell listeners the story behind this release"></textarea></div>
        <div class="mcs-field"><label for="mcs-cover">COVER ART URL (OPTIONAL)</label><input id="mcs-cover" type="url" placeholder="https://…"></div>
        <div class="mcs-field"><label for="mcs-media">MEDIA FILE (LOCAL PREVIEW)</label><input id="mcs-media" type="file" accept="audio/*,video/*"></div>
      </div>
      <div id="mcs-file-info" class="mcs-sub">No media selected. Your file stays on this device in this prototype.</div><div id="mcs-preview-wrap"></div>
      <div class="mcs-actions"><button type="submit" class="gold">Save draft</button><button type="button" id="mcs-publish">Mark ready to publish</button><button type="button" id="mcs-export">Export release manifest</button><button type="reset" id="mcs-reset">Clear form</button></div>
    </form>
    <div class="mcs-note"><strong>Prototype limitation:</strong> Saving stores release metadata in this browser only. Media files are previewed locally and are not uploaded or published publicly. Real publishing requires creator accounts, secure media storage, moderation, copyright checks and a backend.</div>
    <div class="mcs-list"><h3 style="margin-bottom:6px">Your releases</h3><div id="mcs-releases"></div></div>
  `;
  document.body.append(launch,panel);
  let selectedFile = null, objectUrl = null, coverPreview = "";
  const field = id => panel.querySelector("#mcs-"+id);
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(releases))}catch{}}
  function tell(message){if(typeof window.toast==="function")window.toast(message);else {const n=document.createElement("div");n.textContent=message;n.style.cssText="position:fixed;z-index:60;bottom:25px;left:50%;transform:translateX(-50%);background:#252128;color:#fff;padding:10px 14px;border-radius:9px";document.body.append(n);setTimeout(()=>n.remove(),2400)}}
  function render(){
    const host=field("releases");
    if(!releases.length){host.innerHTML='<p class="mcs-sub">No releases yet. Create your first draft above.</p>';return}
    host.innerHTML=releases.slice().reverse().map(r=>'<div class="mcs-release"><img class="mcs-cover" src="'+esc(r.cover||"")+'" onerror="this.style.visibility=\'hidden\'" alt=""><div class="mcs-release-info"><strong>'+esc(r.title)+'</strong><small>'+esc(r.type)+' · '+esc(r.artist||"Creator not specified")+' · '+esc(r.genre)+'</small><span class="mcs-status">'+esc(r.status)+'</span></div><button data-mcs-edit="'+esc(r.id)+'">Edit</button><button data-mcs-delete="'+esc(r.id)+'">Delete</button></div>').join("");
  }
  function clearPreview(){if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null}selectedFile=null;field("file-info").textContent="No media selected. Your file stays on this device in this prototype.";field("preview-wrap").innerHTML=""}
  function values(status,id){return {id:id||String(Date.now()),title:field("title").value.trim(),type:field("type").value,artist:field("artist").value.trim(),genre:field("genre").value,description:field("description").value.trim(),cover:field("cover").value.trim(),fileName:selectedFile?selectedFile.name:"",fileType:selectedFile?selectedFile.type:"",fileSize:selectedFile?selectedFile.size:0,status,updatedAt:new Date().toISOString()}}
  launch.addEventListener("click",()=>{const open=!panel.classList.contains("open");panel.classList.toggle("open",open);launch.setAttribute("aria-expanded",String(open));if(open)render()});
  panel.querySelector(".mcs-close").addEventListener("click",()=>{panel.classList.remove("open");launch.setAttribute("aria-expanded","false")});
  field("media").addEventListener("change",()=>{clearPreview();const f=field("media").files[0];if(!f)return;selectedFile=f;objectUrl=URL.createObjectURL(f);field("file-info").textContent=f.name+" · "+(f.size/1024/1024).toFixed(2)+" MB · local preview only";const video=f.type.startsWith("video/");field("preview-wrap").innerHTML=video?'<video class="mcs-preview" controls src="'+objectUrl+'"></video>':'<audio class="mcs-preview" controls src="'+objectUrl+'"></audio>'});
  field("cover").addEventListener("change",()=>{const url=field("cover").value.trim();if(url){field("preview-wrap").insertAdjacentHTML("beforeend",'<img class="mcs-preview" alt="Cover art preview" src="'+esc(url)+'" onerror="this.alt=\'Cover preview unavailable\'">')}});
  function save(status){if(!field("title").value.trim()){field("title").focus();tell("Add a release title first");return}const id=field("form").dataset.editing||String(Date.now());const item=values(status,id);const index=releases.findIndex(r=>r.id===id);if(index>=0)releases[index]=item;else releases.push(item);persist();render();delete field("form").dataset.editing;tell(status==="Draft"?"Draft saved on this device":"Marked ready to publish");}
  field("form").addEventListener("submit",e=>{e.preventDefault();save("Draft")});
  field("publish").addEventListener("click",()=>save("Ready to publish"));
  field("reset").addEventListener("click",()=>{delete field("form").dataset.editing;clearPreview();setTimeout(()=>{field("file-info").textContent="No media selected. Your file stays on this device in this prototype."},0)});
  field("export").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({platform:"Muzi-ke",exportedAt:new Date().toISOString(),notice:"Metadata manifest only; media files are not included or uploaded.",releases},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="muzi-ke-release-manifest.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);tell("Release manifest exported")});
  panel.addEventListener("click",e=>{const d=e.target.closest("[data-mcs-delete]");if(d){const r=releases.find(x=>x.id===d.dataset.mcsDelete);if(r&&confirm("Delete draft '"+r.title+"'?")){releases=releases.filter(x=>x.id!==r.id);persist();render()}return}const edit=e.target.closest("[data-mcs-edit]");if(edit){const r=releases.find(x=>x.id===edit.dataset.mcsEdit);if(!r)return;field("title").value=r.title;field("type").value=r.type;field("artist").value=r.artist;field("genre").value=r.genre;field("description").value=r.description;field("cover").value=r.cover;field("form").dataset.editing=r.id;clearPreview();field("file-info").textContent=r.fileName?"Previously selected file: "+r.fileName+" (select it again to preview)":"No media selected.";field("title").focus();field("form").scrollIntoView({behavior:"smooth",block:"start"})}});
  render();
})();