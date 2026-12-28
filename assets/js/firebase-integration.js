/* Muzi-ke Firebase starter integration.
 * Client config is public by design; access control belongs in Firebase Security Rules.
 * Media uploads stay disabled until the owner has reviewed/deployed rules and enabled Storage.
 */
(() => {
  "use strict";
  const firebaseConfig = {
    apiKey: "AIzaSyAzAE90w0kITTD6Hb9NhJZKuh08TG0ccSE",
    authDomain: "musi-ke-d1e9b.firebaseapp.com",
    projectId: "musi-ke-d1e9b",
    storageBucket: "musi-ke-d1e9b.firebasestorage.app",
    messagingSenderId: "694333588433",
    appId: "1:694333588433:web:6cafd125af853ee5ac56f0"
  };
  const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
  const $ = (s, root = document) => root.querySelector(s);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const style = document.createElement("style");
  style.textContent = `
    .mf-launch{position:fixed;right:18px;bottom:158px;z-index:26;border:1px solid #65502c;background:#211d16;color:#f4c35d;border-radius:10px;padding:11px 13px;font-weight:700;box-shadow:0 8px 28px #0008}
    .mf-panel{display:none;position:fixed;right:16px;bottom:208px;z-index:31;width:min(390px,calc(100vw - 24px));max-height:72vh;overflow:auto;padding:18px;background:#151419;color:#f6f4ef;border:1px solid #4a3a24;border-radius:16px;box-shadow:0 20px 70px #000c}
    .mf-panel.open{display:block}.mf-panel h2{margin:0 0 8px;font:700 21px 'Space Grotesk',sans-serif}.mf-panel p{font-size:12px;color:#aaa;line-height:1.5}
    .mf-panel label{display:block;margin:10px 0 5px;font-size:11px;color:#c8c3b8}.mf-panel input,.mf-panel select,.mf-panel textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #3b3841;border-radius:8px;background:#0e0d11;color:#fff;font:inherit;font-size:12px}
    .mf-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.mf-actions button,.mf-panel button{border:1px solid #49434a;background:#252229;color:#eee;border-radius:8px;padding:9px 11px;font-size:11px;font-weight:700}.mf-actions .mf-primary{background:#f4c35d;color:#17130a;border-color:#f4c35d}
    .mf-close{float:right;font-size:20px!important;padding:3px 8px!important}.mf-status{margin-top:12px;padding:10px;border-radius:8px;background:#222027;color:#d9d4ca;font-size:11px;overflow-wrap:anywhere}.mf-status[data-kind="error"]{border:1px solid #874747;color:#ffb5b5}.mf-status[data-kind="ok"]{border:1px solid #426c4c;color:#b8edc4}
    .mf-hidden{display:none!important}.mf-dashboard{margin-top:10px}.mf-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0}.mf-stat{background:#211f25;border:1px solid #37323c;border-radius:9px;padding:9px 7px}.mf-stat strong{display:block;font-size:18px;color:#f4c35d}.mf-stat span{display:block;font-size:10px;color:#aaa;margin-top:3px}.mf-tools{display:flex;gap:7px;margin:10px 0}.mf-tools input{flex:1;min-width:0}.mf-release{padding:11px 0;border-bottom:1px solid #302d35;font-size:12px}.mf-release small{display:block;color:#aaa;margin-top:5px;overflow-wrap:anywhere}.mf-release-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.mf-badge{display:inline-block;border-radius:20px;padding:4px 7px;font-size:9px;font-weight:700;background:#343039;color:#e6dfd4;white-space:nowrap}.mf-badge.pending_review{background:#49391d;color:#ffd785}.mf-badge.approved{background:#1f4430;color:#b8edc4}.mf-badge.rejected{background:#4a2828;color:#ffb5b5}.mf-empty{padding:12px;border:1px dashed #48414c;border-radius:9px;color:#aaa;font-size:11px}.mf-note{font-size:10px;color:#8f8995}
    @media(max-width:520px){.mf-launch{right:10px;bottom:151px}.mf-panel{right:8px;bottom:198px;width:calc(100vw - 16px)}}
  `;
  document.head.appendChild(style);
  const launch = document.createElement("button");
  launch.className = "mf-launch"; launch.textContent = "☁ Firebase account"; launch.setAttribute("aria-expanded","false");
  const panel = document.createElement("section");
  panel.className = "mf-panel"; panel.setAttribute("aria-label","Muzi-ke Firebase account and uploads");
  panel.innerHTML = `
    <button class="mf-close" type="button" aria-label="Close Firebase panel">×</button>
    <h2>Muzi-ke account</h2>
    <p>Sign in to save release details to your account. Uploaded releases are marked pending review; this does not publish them publicly.</p>
    <div id="mf-auth">
      <label for="mf-email">Email</label><input id="mf-email" type="email" autocomplete="email" required placeholder="you@example.com">
      <label for="mf-password">Password</label><input id="mf-password" type="password" autocomplete="current-password" minlength="6" required placeholder="At least 6 characters">
      <div class="mf-actions"><button type="button" class="mf-primary" id="mf-signin">Sign in</button><button type="button" id="mf-signup">Create account</button><button type="button" id="mf-reset">Reset password</button></div>
    </div>
    <div id="mf-user" class="mf-hidden"><div id="mf-user-label"></div><div class="mf-actions"><button type="button" id="mf-signout">Sign out</button></div></div>
    <hr style="border:0;border-top:1px solid #302d35;margin:15px 0">
    <form id="mf-release-form">
      <label for="mf-title">Release title</label><input id="mf-title" maxlength="120" required placeholder="Song or video title">
      <label for="mf-type">Content type</label><select id="mf-type"><option value="audio">Music / audio</option><option value="video">Music video</option><option value="short">Short video</option></select>
      <label for="mf-artist">Artist / creator name</label><input id="mf-artist" maxlength="100" required placeholder="Artist name">
      <label for="mf-genre">Genre / category</label><input id="mf-genre" maxlength="60" placeholder="Afropop, Gospel, Gengetone…">
      <label for="mf-description">Description (optional)</label><textarea id="mf-description" rows="2" maxlength="1000" placeholder="Tell listeners about this release"></textarea>
      <label for="mf-file">Media file (maximum 100 MB)</label><input id="mf-file" type="file" accept="audio/*,video/*">
      <p>Only upload media you own or are authorized to distribute. Large-scale streaming/transcoding and rights review still require additional services and processes.</p>
      <div class="mf-actions"><button class="mf-primary" id="mf-save" type="submit">Save release details</button><button type="button" id="mf-upload">Upload file + save</button></div>
    </form>
    <div id="mf-status" class="mf-status" role="status">Connecting to Firebase…</div>
    <div class="mf-dashboard"><h3 style="font-size:12px;color:#f4c35d;margin:16px 0 6px">Creator dashboard</h3><div class="mf-stats"><div class="mf-stat"><strong id="mf-count-total">—</strong><span>Total releases</span></div><div class="mf-stat"><strong id="mf-count-pending">—</strong><span>Pending review</span></div><div class="mf-stat"><strong id="mf-count-ready">—</strong><span>With media</span></div></div><div class="mf-tools"><input id="mf-release-search" type="search" placeholder="Search your releases…" aria-label="Search saved releases"><button type="button" id="mf-refresh">Refresh</button></div><div id="mf-releases"><p class="mf-empty">Sign in to view your release records.</p></div><p class="mf-note">Release records are private to your account. Media uploads remain unavailable until Storage is configured.</p></div>
    <p style="font-size:10px;color:#777">Firebase setup required: enable Email/Password Authentication, create Firestore and Storage, deploy reviewed rules, and authorize the GitHub Pages domain. Never upload private service-account keys.</p>
  `;
  document.body.append(launch, panel);
  const status = (message, kind = "") => { const el=$("#mf-status"); el.textContent=message; el.dataset.kind=kind; };
  const show = () => { panel.classList.add("open"); launch.setAttribute("aria-expanded","true"); };
  const hide = () => { panel.classList.remove("open"); launch.setAttribute("aria-expanded","false"); };
  launch.addEventListener("click",()=>panel.classList.contains("open")?hide():show());
  $(".mf-close",panel).addEventListener("click",hide);

  function loadSdk(urls) {
    return urls.reduce((promise,url)=>promise.then(()=>new Promise((resolve,reject)=>{
      if(document.querySelector('script[data-firebase-src="'+url+'"]')){resolve();return;}
      const s=document.createElement("script");s.src=url;s.async=false;s.dataset.firebaseSrc=url;s.onload=resolve;s.onerror=()=>reject(new Error("Could not load Firebase SDK: "+url));document.head.appendChild(s);
    })),Promise.resolve());
  }
  let auth=null, db=null, storage=null, currentUser=null, sdkReady=false, cachedReleases=[];
  const sdkVersion="10.14.1";
  async function init() {
    try {
      await loadSdk([
        "https://www.gstatic.com/firebasejs/"+sdkVersion+"/firebase-app-compat.js",
        "https://www.gstatic.com/firebasejs/"+sdkVersion+"/firebase-auth-compat.js",
        "https://www.gstatic.com/firebasejs/"+sdkVersion+"/firebase-firestore-compat.js",
        "https://www.gstatic.com/firebasejs/"+sdkVersion+"/firebase-storage-compat.js"
      ]);
      if(!firebase.apps.length) firebase.initializeApp(firebaseConfig);
      auth=firebase.auth(); db=firebase.firestore(); storage=firebase.storage(); sdkReady=true;
      auth.onAuthStateChanged(async user=>{
        currentUser=user||null;
        $("#mf-auth").classList.toggle("mf-hidden",!!user);
        $("#mf-user").classList.toggle("mf-hidden",!user);
        $("#mf-user-label").textContent=user?"Signed in as "+user.email:"";
        $("#mf-releases").innerHTML=user?"<p>Loading your releases…</p>":"<p>Sign in to view your release records.</p>";
        cachedReleases=[]; renderReleases();
        if(user){await loadReleases();}
        status(user?"Signed in. Your creator dashboard is ready.":"Firebase connected. Sign in or create an account.","ok");
      });
      status("Firebase SDK loaded. Checking account status…","ok");
    } catch(error) {
      console.error("[Muzi-ke Firebase]",error);
      status("Could not initialize Firebase. Check your internet connection and Firebase project settings. "+error.message,"error");
    }
  }
  async function runAuth(action) {
    if(!sdkReady){status("Firebase is not ready yet. Refresh the page and try again.","error");return;}
    const email=$("#mf-email").value.trim(), password=$("#mf-password").value;
    if(action!=="reset"&&(!email||!password)){status("Enter your email and password first.","error");return;}
    try {
      if(action==="signup") await auth.createUserWithEmailAndPassword(email,password);
      else if(action==="signin") await auth.signInWithEmailAndPassword(email,password);
      else {if(!email){status("Enter your email to receive a reset link.","error");return;}await auth.sendPasswordResetEmail(email);status("Password reset email requested. Check your inbox.","ok");return;}
      status(action==="signup"?"Account created successfully.":"Signed in successfully.","ok");
    } catch(error) {
      const messages={"auth/email-already-in-use":"That email already has an account. Try signing in.","auth/invalid-email":"Enter a valid email address.","auth/weak-password":"Choose a stronger password with at least 6 characters.","auth/invalid-credential":"Email or password is incorrect.","auth/operation-not-allowed":"Enable Email/Password in Firebase Authentication settings.","auth/unauthorized-domain":"Add hanifsmartkid.github.io to Firebase Authentication → Settings → Authorized domains."};
      status(messages[error.code]||("Authentication failed: "+error.message),"error");
    }
  }
  $("#mf-signin").addEventListener("click",()=>runAuth("signin"));
  $("#mf-signup").addEventListener("click",()=>runAuth("signup"));
  $("#mf-reset").addEventListener("click",()=>runAuth("reset"));
  $("#mf-signout").addEventListener("click",async()=>{try{await auth.signOut();status("Signed out.","ok")}catch(e){status(e.message,"error")}});
  $("#mf-release-form").addEventListener("submit",async e=>{e.preventDefault();await saveRelease(false)});
  $("#mf-upload").addEventListener("click",()=>saveRelease(true));
  $("#mf-refresh").addEventListener("click",()=>loadReleases());
  $("#mf-release-search").addEventListener("input",()=>renderReleases());
  $("#mf-releases").addEventListener("click",event=>{
    const button=event.target.closest("[data-detail-target]");
    if(!button)return;
    const details=$("#"+button.dataset.detailTarget);
    if(!details)return;
    const open=details.hidden;
    details.hidden=!open;
    button.setAttribute("aria-expanded",String(open));
    button.textContent=open?"Hide release details":"View release details";
  });

  function releaseValues() {
    return {
      title:$("#mf-title").value.trim(),
      type:$("#mf-type").value,
      artist:$("#mf-artist").value.trim(),
      genre:$("#mf-genre").value.trim(),
      description:$("#mf-description").value.trim()
    };
  }
  async function saveRelease(withUpload) {
    if(!sdkReady){status("Firebase is not ready yet.","error");return;}
    if(!currentUser){status("Please sign in before saving a release.","error");show();return;}
    const data=releaseValues();
    if(!data.title||!data.artist){status("Enter a release title and creator name.","error");return;}
    const file=$("#mf-file").files[0]||null;
    if(withUpload&&!file){status("Choose an audio or video file first.","error");return;}
    if(file) {
      if(file.size>MAX_UPLOAD_BYTES){status("File is larger than 100 MB. Choose a smaller file.","error");return;}
      const isAudio=file.type.startsWith("audio/"), isVideo=file.type.startsWith("video/");
      if(!isAudio&&!isVideo){status("Choose a recognized audio or video file.","error");return;}
      if((data.type==="audio"&&!isAudio)||(data.type!=="audio"&&!isVideo)){status("The selected file type does not match the content type.","error");return;}
    }
    let mediaPath=null, mediaUrl=null;
    try {
      if(file&&withUpload) {
        const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"_").slice(-100)||"media";
        mediaPath="creator-uploads/"+currentUser.uid+"/"+Date.now()+"-"+safeName;
        status("Uploading media securely…");
        const snap=await storage.ref(mediaPath).put(file,{contentType:file.type,customMetadata:{ownerUid:currentUser.uid}});
        mediaUrl=await snap.ref.getDownloadURL();
      }
      status("Saving release metadata…");
      const doc={
        ...data,
        ownerUid:currentUser.uid,
        status:"pending_review",
        mediaPath:mediaPath,
        mediaUrl:mediaUrl,
        originalFileName:file&&withUpload?file.name:null,
        fileSize:file&&withUpload?file.size:null,
        createdAt:firebase.firestore.FieldValue.serverTimestamp()
      };
      await db.collection("releases").add(doc);
      $("#mf-release-form").reset();
      status(withUpload?"Upload complete and release saved as pending review. It is not public yet.":"Release details saved as pending review. No media file was uploaded.","ok");
      await loadReleases();
    } catch(error) {
      console.error("[Muzi-ke release]",error);
      status("Could not save the release. Check Firestore/Storage setup and security rules. "+error.message,"error");
    }
  }
  function renderReleases() {
    const el=$("#mf-releases");
    const total=cachedReleases.length;
    const pending=cachedReleases.filter(d=>(d.status||"pending_review")==="pending_review").length;
    const withMedia=cachedReleases.filter(d=>!!d.mediaUrl).length;
    $("#mf-count-total").textContent=String(total);
    $("#mf-count-pending").textContent=String(pending);
    $("#mf-count-ready").textContent=String(withMedia);
    const q=$("#mf-release-search").value.trim().toLowerCase();
    const filtered=cachedReleases.filter(d=>[d.title,d.artist,d.genre,d.type,d.status].some(v=>String(v||"").toLowerCase().includes(q)));
    if(!currentUser){el.innerHTML='<p class="mf-empty">Sign in to view your release records.</p>';return;}
    if(!total){el.innerHTML='<p class="mf-empty">No saved releases yet. Use the form above to plan your first release.</p>';return;}
    if(!filtered.length){el.innerHTML='<p class="mf-empty">No releases match your search.</p>';return;}
    el.innerHTML=filtered.map(d=>{
      const statusValue=String(d.status||"pending_review");
      const date=d.createdAt&&typeof d.createdAt.toDate==="function"?d.createdAt.toDate().toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}):"Date unavailable";
      const media=d.mediaUrl?'<small><a href="'+esc(d.mediaUrl)+'" target="_blank" rel="noopener noreferrer">Open uploaded file</a></small>':'<small>No media uploaded · metadata only</small>';
      const detailsId="mf-detail-"+String(d.id).replace(/[^a-zA-Z0-9_-]/g,"");
      return '<div class="mf-release"><div class="mf-release-top"><strong>'+esc(d.title||"Untitled release")+'</strong><span class="mf-badge '+esc(statusValue)+'">'+esc(statusValue.replace(/_/g," "))+'</span></div><small>'+esc(d.artist||"Unknown creator")+' · '+esc(d.type||"content")+(d.genre?" · "+esc(d.genre):"")+'</small><small>Submitted: '+esc(date)+'</small>'+media+'<button type="button" class="mf-detail-toggle" data-detail-target="'+esc(detailsId)+'" aria-expanded="false">View release details</button><div class="mf-detail" id="'+esc(detailsId)+'" hidden><strong>Description</strong><p>'+(d.description?esc(d.description):"No description provided.")+'</p><strong>Submission status</strong><p>'+esc(statusValue.replace(/_/g," "))+'</p><strong>File details</strong><p>'+(d.originalFileName?esc(d.originalFileName):"No uploaded file")+(d.fileSize?" · "+(d.fileSize/1024/1024).toFixed(2)+" MB":"")+'</p><strong>Record ID</strong><p>'+esc(d.id)+'</p></div></div>';
    }).join("");
  }
  async function loadReleases() {
    if(!currentUser||!db){cachedReleases=[];renderReleases();return;}
    $("#mf-releases").innerHTML='<p class="mf-empty">Loading your releases…</p>';
    try {
      const snap=await db.collection("releases").where("ownerUid","==",currentUser.uid).limit(100).get();
      cachedReleases=snap.docs.map(doc=>({id:doc.id,...doc.data()}));
      cachedReleases.sort((a,b)=>{
        const at=a.createdAt&&typeof a.createdAt.toMillis==="function"?a.createdAt.toMillis():0;
        const bt=b.createdAt&&typeof b.createdAt.toMillis==="function"?b.createdAt.toMillis():0;
        return bt-at;
      });
      renderReleases();
    } catch(error) {
      console.error("[Muzi-ke releases]",error);
      $("#mf-releases").innerHTML='<p class="mf-empty">Unable to load releases. Check your Firestore rules and connection.</p>';
      status("Could not refresh your releases. "+error.message,"error");
    }
  }
  init();
})();
