(() => {
  "use strict";
  const KEY = "muzike-playlist-lab-v1";
  const safeRead = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { playlists: [], queue: [] }; } catch { return { playlists: [], queue: [] }; } };
  let data = safeRead();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const style = document.createElement("style");
  style.textContent = `
    .mlab-actions{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
    .mlab-actions button,.mlab-launch{border:1px solid #484033;background:#1b1a1d;color:#f4c35d;border-radius:8px;padding:7px 9px;font-size:10px;font-weight:700}
    .mlab-actions button:hover,.mlab-launch:hover{border-color:#f4c35d}
    .mlab-launch{position:fixed;right:18px;bottom:105px;z-index:25;box-shadow:0 8px 28px #0008;padding:12px 14px;font-size:12px}
    .mlab-panel{position:fixed;right:16px;bottom:155px;z-index:30;width:min(360px,calc(100vw - 32px));max-height:65vh;overflow:auto;background:#151419;border:1px solid #4a3a24;border-radius:16px;padding:16px;box-shadow:0 20px 70px #000b;display:none}
    .mlab-panel.open{display:block}.mlab-panel h2{font:700 20px 'Space Grotesk',sans-serif;margin:0 0 12px}.mlab-panel h3{font-size:12px;color:#f4c35d;margin:16px 0 8px}
    .mlab-row{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #2b2930}.mlab-row span{flex:1;min-width:0;font-size:11px;overflow-wrap:anywhere}.mlab-row small{display:block;color:#999;font-size:10px;margin-top:3px}
    .mlab-panel input{width:100%;background:#0e0d11;color:#fff;border:1px solid #37343d;border-radius:8px;padding:10px;margin:4px 0 8px}
    .mlab-tools{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}.mlab-tools button{border:1px solid #3a3740;background:#222027;color:#eee;border-radius:8px;padding:8px 10px;font-size:10px}.mlab-tools .primary{background:#f4c35d;color:#17130a;border-color:#f4c35d}
    .mlab-close{float:right;border:0;background:none;color:#ddd;font-size:20px}
    @media(max-width:520px){.mlab-launch{right:10px;bottom:96px}.mlab-panel{right:8px;bottom:145px;width:calc(100vw - 16px)}}
  `;
  document.head.appendChild(style);
  const launch = document.createElement("button");
  launch.className = "mlab-launch"; launch.textContent = "♫ My playlists"; launch.setAttribute("aria-expanded","false");
  const panel = document.createElement("section");
  panel.className = "mlab-panel"; panel.setAttribute("aria-label","Playlist manager");
  panel.innerHTML = '<button class="mlab-close" aria-label="Close playlists">×</button><h2>My music space</h2><p style="color:#aaa;font-size:11px;line-height:1.5">Create playlists and build a listening queue. Saved in this browser on this device.</p><form id="mlab-create"><input id="mlab-name" maxlength="50" placeholder="Name your playlist" aria-label="Playlist name" required><button class="primary" type="submit" style="width:100%;padding:9px;border:0;border-radius:8px;background:#f4c35d;font-weight:700">＋ Create playlist</button></form><h3>PLAYLISTS</h3><div id="mlab-playlists"></div><h3>UP NEXT · <span id="mlab-count">0</span></h3><div id="mlab-queue"></div><div class="mlab-tools"><button id="mlab-export">Export playlist data</button><button id="mlab-clear">Clear queue</button></div><p style="color:#777;font-size:10px;margin-top:12px">Demo feature: saved locally, not synced across devices or accounts.</p>';
  document.body.append(launch,panel);
  function getTrackFromCard(card) {
    const play = card.querySelector("[data-play]");
    if (!play) return null;
    return { id:Number(play.dataset.play), title:card.querySelector(".track-info strong")?.textContent || "Unknown track", artist:card.querySelector(".track-info span")?.textContent || "Unknown artist" };
  }
  function render() {
    const p = panel.querySelector("#mlab-playlists");
    p.innerHTML = data.playlists.length ? data.playlists.map((list,i)=>'<div class="mlab-row"><span><b>'+esc(list.name)+'</b><small>'+list.tracks.length+' tracks</small></span><button data-mlab-playlist="'+i+'">Open</button><button data-mlab-delete="'+i+'" aria-label="Delete '+esc(list.name)+'">×</button></div>').join("") : '<p style="color:#888;font-size:11px">Create a playlist, then use “＋ Playlist” on any track.</p>';
    panel.querySelector("#mlab-count").textContent = data.queue.length;
    panel.querySelector("#mlab-queue").innerHTML = data.queue.length ? data.queue.map((t,i)=>'<div class="mlab-row"><span>'+esc(t.title)+'<small>'+esc(t.artist)+'</small></span><button data-mlab-next="'+i+'">Play</button><button data-mlab-remove="'+i+'" aria-label="Remove '+esc(t.title)+'">×</button></div>').join("") : '<p style="color:#888;font-size:11px">Your queue is empty. Add tracks below.</p>';
  }
  function enhanceCards() {
    document.querySelectorAll(".track-card").forEach(card=>{
      if(card.querySelector(".mlab-actions")) return;
      const track=getTrackFromCard(card); if(!track) return;
      const actions=document.createElement("div"); actions.className="mlab-actions";
      actions.innerHTML='<button data-mlab-add="'+track.id+'">＋ Queue</button><button data-mlab-save="'+track.id+'">＋ Playlist</button>';
      card.appendChild(actions);
    });
  }
  launch.addEventListener("click",()=>{const open=!panel.classList.contains("open");panel.classList.toggle("open",open);launch.setAttribute("aria-expanded",String(open));if(open)render()});
  panel.querySelector(".mlab-close").addEventListener("click",()=>{panel.classList.remove("open");launch.setAttribute("aria-expanded","false")});
  panel.querySelector("#mlab-create").addEventListener("submit",e=>{e.preventDefault();const name=panel.querySelector("#mlab-name").value.trim();if(!name)return;data.playlists.push({id:Date.now(),name,tracks:[]});panel.querySelector("#mlab-name").value="";save();render()});
  document.addEventListener("click",e=>{
    const add=e.target.closest("[data-mlab-add]");
    if(add){const id=Number(add.dataset.mlabAdd);const card=add.closest(".track-card");const t=getTrackFromCard(card);if(t){data.queue.push(t);save();render();toast("Added to your queue: "+t.title)}return}
    const saveBtn=e.target.closest("[data-mlab-save]");
    if(saveBtn){const t=getTrackFromCard(saveBtn.closest(".track-card"));if(!t)return;if(!data.playlists.length){panel.classList.add("open");launch.setAttribute("aria-expanded","true");panel.querySelector("#mlab-name").focus();toast("Create a playlist first");return}const choices=data.playlists.map((p,i)=>(i+1)+". "+p.name).join("\n");const choice=prompt("Add to which playlist? Enter its number:\n"+choices);const i=Number(choice)-1;if(Number.isInteger(i)&&i>=0&&i<data.playlists.length){data.playlists[i].tracks.push(t);save();render();toast("Added to "+data.playlists[i].name)}return}
    const del=e.target.closest("[data-mlab-delete]");if(del){const i=Number(del.dataset.mlabDelete);if(confirm("Delete playlist '"+data.playlists[i].name+"'?")){data.playlists.splice(i,1);save();render()}return}
    const open=e.target.closest("[data-mlab-playlist]");if(open){const p=data.playlists[Number(open.dataset.mlabPlaylist)];showPlaylist(p);return}
    const rm=e.target.closest("[data-mlab-remove]");if(rm){data.queue.splice(Number(rm.dataset.mlabRemove),1);save();render();return}
    const next=e.target.closest("[data-mlab-next]");if(next){const t=data.queue[Number(next.dataset.mlabNext)];const play=document.querySelector('[data-play="'+t.id+'"]');if(play)play.click();else toast("Track card not currently visible; open Music to play it.");return}
  });
  function showPlaylist(p){panel.querySelector("#mlab-queue").innerHTML=p.tracks.length?p.tracks.map(t=>'<div class="mlab-row"><span>'+esc(t.title)+'<small>'+esc(t.artist)+'</small></span><button data-mlab-add="'+t.id+'">Queue</button></div>').join(""):'<p style="color:#888;font-size:11px">This playlist is empty.</p>';panel.querySelector("#mlab-count").textContent=p.tracks.length;panel.querySelector("#mlab-queue").scrollIntoView({block:"nearest",behavior:"smooth"});toast("Viewing playlist: "+p.name)}
  panel.querySelector("#mlab-clear").addEventListener("click",()=>{if(data.queue.length&&confirm("Clear the listening queue?")){data.queue=[];save();render()}});
  panel.querySelector("#mlab-export").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="muzi-ke-playlists.json";a.click();URL.revokeObjectURL(url);toast("Playlist data exported")});
  const observer=new MutationObserver(enhanceCards);observer.observe(document.body,{subtree:true,childList:true});
  enhanceCards();render();
})();