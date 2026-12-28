const tracks = [
 {id:1,title:"Nairobi After Dark",artist:"Demo Artist",genre:"Afropop",plays:"12.4K",duration:"3:21",emoji:"🌃",art:"art-purple"},
 {id:2,title:"Coastline Dreams",artist:"Demo Artist",genre:"Bongo",plays:"9.8K",duration:"2:58",emoji:"🌊",art:"art-teal"},
 {id:3,title:"Sauti ya Mtaa",artist:"Demo Artist",genre:"Gengetone",plays:"8.2K",duration:"3:04",emoji:"🎤",art:"art-red"},
 {id:4,title:"Golden Hour",artist:"Demo Artist",genre:"Gospel",plays:"7.6K",duration:"4:02",emoji:"🌅",art:"art-gold"},
 {id:5,title:"254 Flow",artist:"Demo Artist",genre:"Hip-hop",plays:"6.9K",duration:"2:47",emoji:"🎧",art:"art-blue"},
 {id:6,title:"Moyo Safi",artist:"Demo Artist",genre:"Afropop",plays:"5.3K",duration:"3:15",emoji:"💛",art:"art-orange"},
 {id:7,title:"Tulia Kidogo",artist:"Demo Artist",genre:"Gospel",plays:"4.8K",duration:"3:42",emoji:"🕊️",art:"art-green"},
 {id:8,title:"Usiku Wetu",artist:"Demo Artist",genre:"Gengetone",plays:"4.1K",duration:"2:51",emoji:"🌙",art:"art-pink"}
];
const videos = [
 {title:"Inside Kenya's new sound",creator:"Muzi-ke Sessions · Demo",views:"18K views",duration:"08:42",emoji:"🎙️",art:"art-red"},
 {title:"A little Nairobi, a lot of rhythm",creator:"City Frames · Demo",views:"12K views",duration:"05:17",emoji:"🌇",art:"art-blue"},
 {title:"Acoustic moments: live at the coast",creator:"Coastline Studio · Demo",views:"9.6K views",duration:"11:03",emoji:"🎸",art:"art-teal"},
 {title:"Behind the beat: studio diaries",creator:"Sound Lab · Demo",views:"7.2K views",duration:"06:29",emoji:"🎛️",art:"art-purple"},
 {title:"Sunday voices — an unplugged session",creator:"Good News Live · Demo",views:"6.1K views",duration:"09:14",emoji:"🎹",art:"art-gold"},
 {title:"The dance challenge taking over",creator:"254 Moves · Demo",views:"5.7K views",duration:"03:38",emoji:"💃",art:"art-pink"}
];
const shorts = [
 {title:"That Nairobi matatu energy",creator:"Demo creator",views:"2.4K",emoji:"🚌",art:"art-orange"},
 {title:"Coast sunsets hit different",creator:"Demo creator",views:"1.8K",emoji:"🌴",art:"art-teal"},
 {title:"POV: the beat drops",creator:"Demo creator",views:"4.1K",emoji:"🎧",art:"art-purple"},
 {title:"Sunday praise moment",creator:"Demo creator",views:"1.2K",emoji:"🙌",art:"art-gold"},
 {title:"Studio to street",creator:"Demo creator",views:"3.6K",emoji:"🎤",art:"art-red"},
 {title:"Kenyan food check",creator:"Demo creator",views:"2.2K",emoji:"🍲",art:"art-green"},
 {title:"One take, one guitar",creator:"Demo creator",views:"980",emoji:"🎸",art:"art-blue"},
 {title:"Dance break, anywhere",creator:"Demo creator",views:"3.1K",emoji:"🪩",art:"art-pink"}
];
const creators = [
 {name:"Amani Sounds",category:"Afropop artist",followers:"12.8K followers",emoji:"🎙️",art:"art-purple"},
 {name:"Coastline Studio",category:"Music & culture",followers:"8.4K followers",emoji:"🌊",art:"art-teal"},
 {name:"254 Moves",category:"Dance creator",followers:"7.1K followers",emoji:"💃",art:"art-pink"},
 {name:"Good News Live",category:"Gospel music",followers:"6.5K followers",emoji:"🎹",art:"art-gold"},
 {name:"Mtaa Lens",category:"Video storyteller",followers:"4.9K followers",emoji:"🎬",art:"art-blue"},
 {name:"Sound Lab KE",category:"Producer & beats",followers:"3.7K followers",emoji:"🎛️",art:"art-green"}
];
const state = {liked:new Set(),history:[],current:null,playing:false,filter:"All",query:"",followed:new Set(),shortIndex:0};
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
const escapeHTML = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function trackMatches(t){const q=state.query.toLowerCase();return (state.filter==="All"||t.genre===state.filter)&&(!q||[t.title,t.artist,t.genre].join(" ").toLowerCase().includes(q))}
function trackCard(t){return `<article class="track-card"><div class="cover-wrap"><div class="cover-art ${t.art}"><span class="cover-emoji">${t.emoji}</span></div><button class="cover-play" data-play="${t.id}" aria-label="Play ${escapeHTML(t.title)}">▶</button></div><div class="track-meta"><div class="track-info"><strong title="${escapeHTML(t.title)}">${escapeHTML(t.title)}</strong><span>${escapeHTML(t.artist)}</span></div><button class="heart-btn ${state.liked.has(t.id)?"liked":""}" data-like="${t.id}" aria-label="Like ${escapeHTML(t.title)}">${state.liked.has(t.id)?"♥":"♡"}</button></div><span class="track-category">${escapeHTML(t.genre.toUpperCase())}</span><div class="track-stats"><span>♫ ${t.plays} plays</span><span>${t.duration}</span></div></article>`}
function renderTracks(id, list){const el=$("#"+id);if(!el)return;const data=list.filter(trackMatches);el.innerHTML=data.length?data.map(trackCard).join():'<div class="no-results">No tracks found. Try a different search or genre.</div>'}
function renderVideos(id,list){const el=$("#"+id);if(!el)return;const q=state.query.toLowerCase();const data=list.filter(v=>!q||[v.title,v.creator].join(" ").toLowerCase().includes(q));el.innerHTML=data.length?data.map((v,i)=>`<article class="video-card" data-video="${videos.indexOf(v)}" tabindex="0" role="button" aria-label="Preview ${escapeHTML(v.title)}"><div class="video-art ${v.art}"><span class="cover-emoji">${v.emoji}</span><span class="video-play">▶</span><span class="video-duration">${v.duration}</span></div><div class="video-meta"><strong>${escapeHTML(v.title)}</strong><p>${escapeHTML(v.creator)} · ${v.views}</p></div></article>`).join():'<div class="no-results">No videos match your search.</div>'}
function renderShorts(){const el=$("#shortsGrid");const q=state.query.toLowerCase();const list=shorts.filter(s=>!q||[s.title,s.creator].join(" ").toLowerCase().includes(q));el.innerHTML=list.length?list.map((s,i)=>`<article class="short-card" data-short="${shorts.indexOf(s)}" tabindex="0" role="button"><div class="short-art ${s.art}">${s.emoji}</div><div class="short-play">▶</div><div class="short-info"><strong>${escapeHTML(s.title)}</strong><p>${escapeHTML(s.creator)}</p><span>♥ ${s.views} views</span></div></article>`).join():'<div class="no-results">No Shorts match your search.</div>'}
function renderCreators(){const el=$("#creatorGrid");const q=state.query.toLowerCase();const list=creators.filter(c=>!q||[c.name,c.category].join(" ").toLowerCase().includes(q));el.innerHTML=list.length?list.map((c)=>`<article class="creator-card"><div class="creator-avatar ${c.art}">${c.emoji}</div><div class="creator-info"><strong>${escapeHTML(c.name)}</strong><span>${escapeHTML(c.category)}</span><small>${c.followers}</small></div><button class="follow-btn ${state.followed.has(c.name)?"following":""}" data-follow="${escapeHTML(c.name)}">${state.followed.has(c.name)?"Following":"＋ Follow"}</button></article>`).join():'<div class="no-results">No creators match your search.</div>'}
function renderAll(){renderTracks("trendingGrid",tracks.slice(0,4));renderTracks("musicGrid",tracks);renderVideos("videoGrid",videos.slice(0,3));renderVideos("allVideoGrid",videos);renderShorts();renderCreators();renderTracks("likedGrid",tracks.filter(t=>state.liked.has(t.id)));$("#likedEmpty").classList.toggle("show",state.liked.size===0);renderTracks("historyGrid",state.history.map(id=>tracks.find(t=>t.id===id)).filter(Boolean));$("#historyEmpty").classList.toggle("show",state.history.length===0)}
function setView(view){const el=$("#view-"+view);if(!el)return;$$(".view").forEach(v=>v.classList.remove("active"));el.classList.add("active");$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));const labels={home:"For you",music:"Music",videos:"Videos",shorts:"Shorts",creators:"Creators",liked:"Liked tracks",history:"History",creator:"Creator hub"};$("#crumbCurrent").textContent=labels[view]||"Explore";$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(view==="liked"||view==="history")renderAll()}
function toggleLike(id){id=Number(id);if(state.liked.has(id))state.liked.delete(id);else state.liked.add(id);renderAll();if(state.current===id)$("#playerHeart").classList.toggle("liked",state.liked.has(id));toast(state.liked.has(id)?"Added to your liked tracks":"Removed from liked tracks")}
function playTrack(id){const t=tracks.find(x=>x.id===Number(id));if(!t)return;state.current=t.id;state.playing=true;state.history=[t.id,...state.history.filter(x=>x!==t.id)].slice(0,8);$("#playerTitle").textContent=t.title;$("#playerArtist").textContent=t.artist+" · "+t.genre;$("#playerCover").textContent=t.emoji;$("#playerHeart").classList.toggle("liked",state.liked.has(t.id));$("#playPause").textContent="Ⅱ";$("#miniPlayer").classList.remove("hidden");renderAll();toast("Demo preview: "+t.title+" (no audio file connected)")}
function playerToggle(){if(!state.current){playTrack(tracks[0].id);return}state.playing=!state.playing;$("#playPause").textContent=state.playing?"Ⅱ":"▶";toast(state.playing?"Demo playback selected":"Demo playback paused")}
function showDialog(title,body){$("#dialogTitle").textContent=title;$("#dialogBody").textContent=body;const d=$("#infoDialog");if(typeof d.showModal==="function")d.showModal();else alert(title+"\n\n"+body)}
function searchUpdate(){state.query=$("#searchInput").value.trim();renderAll()}
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-view]");if(view){setView(view.dataset.view);return}
 const play=e.target.closest("[data-play]");if(play){playTrack(play.dataset.play);return}
 const like=e.target.closest("[data-like]");if(like){toggleLike(like.dataset.like);return}
 const filter=e.target.closest("[data-filter]");if(filter){state.filter=filter.dataset.filter;$$("[data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===state.filter));renderAll();return}
 const follow=e.target.closest("[data-follow]");if(follow){const name=follow.dataset.follow;if(state.followed.has(name))state.followed.delete(name);else state.followed.add(name);renderCreators();toast(state.followed.has(name)?"Following "+name+" in this demo":"Unfollowed "+name);return}
 const video=e.target.closest("[data-video]");if(video){const v=videos[Number(video.dataset.video)];showDialog(v.title,"Sample video card by "+v.creator+". Real video playback requires a hosted or licensed video source.");return}
 const short=e.target.closest("[data-short]");if(short){const s=shorts[Number(short.dataset.short)];showDialog(s.title,"Sample vertical Short by "+s.creator+". Uploading and streaming actual videos will require storage, encoding and content moderation services.");return}
});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-video],[data-short]")){e.preventDefault();e.target.click()}});
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();searchUpdate();const active=$(".view.active");if(active&&active.id==="view-home"&&state.query){setView("music")}});
$("#searchInput").addEventListener("input",searchUpdate);
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#profileButton").addEventListener("click",()=>showDialog("Demo profile","This is a public front-end prototype. Secure registration, sign-in, profile storage and account recovery have not been connected."));
$("#aboutButton").addEventListener("click",()=>showDialog("About Muzi-ke","Muzi-ke is a prototype concept for Kenyan music, entertainment videos, vertical Shorts and creator tools. All artists, tracks, view counts and engagement figures shown here are fictional sample data. No copyrighted music is embedded. This static site does not yet support real accounts, uploads, streaming, licensing, analytics, royalty accounting or M-Pesa payments."));
$("#closeDialog").addEventListener("click",()=>$("#infoDialog").close());
$("#dialogOkay").addEventListener("click",()=>$("#infoDialog").close());
$("#playPause").addEventListener("click",playerToggle);
$("#prevTrack").addEventListener("click",()=>{const i=tracks.findIndex(t=>t.id===state.current);playTrack(tracks[(i<=0?tracks.length:i)-1].id)});
$("#nextTrack").addEventListener("click",()=>{const i=tracks.findIndex(t=>t.id===state.current);playTrack(tracks[(i+1)%tracks.length].id)});
$("#playerHeart").addEventListener("click",()=>{if(state.current)toggleLike(state.current);else toast("Play a track first")});
$("#closePlayer").addEventListener("click",()=>$("#miniPlayer").classList.add("hidden"));
$("#editProfile").addEventListener("click",()=>showDialog("Creator profile","Profile editing is a planned feature. Connect a backend and authentication before storing real creator details."));
$("#planUpload").addEventListener("click",()=>showDialog("Plan a release","This prototype cannot upload or host media. A production release flow needs secure storage, file validation, copyright declarations, moderation and a publishing backend."));
renderAll();
