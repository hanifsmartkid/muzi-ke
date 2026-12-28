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
    .mf-hidden{display:none!important}.mf-release{padding:9px 0;border-bottom:1px solid #302d35;font-size:11px}.mf-release small{display:block;color:#aaa;margin-top:4px;overflow-wrap:anywhere}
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
    <h3 style="font-size:12px;color:#f4c35d;margin:16px 0 6px">Your saved releases</h3><div id="mf-releases"><p>Sign in to view your release records.</p></div>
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
  let auth=null, db=null, storage=null, currentUser=null, sdkReady=false;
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
        if(user){await loadReleases();}
        status(user?"Signed in. You can save release details.":"Firebase connected. Sign in or create an account.","ok");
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
  async function loadReleases() {
    if(!currentUser||!db)return;
    try {
      const snap=await db.collection("releases").where("ownerUid","==",currentUser.uid).limit(30).get();
      const el=$("#mf-releases");
      if(snap.empty){el.innerHTML="<p>No release records yet.</p>";return;}
      el.innerHTML=snap.docs.map(doc=>{
        const d=doc.data();
        return '<div class="mf-release"><strong>'+esc(d.title)+'</strong><small>'+esc(d.artist)+' · '+esc(d.type)+' · '+esc(d.status||"pending_review")+'</small>'+(d.mediaUrl?'<small><a href="'+esc(d.mediaUrl)+'" target="_blank" rel="noopener noreferrer">Open uploaded file</a></small>':"<small>Metadata only; no file uploaded</small>")+'</div>';
      }).join("");
    } catch(error) {
      console.error("[Muzi-ke releases]",error);
      $("#mf-releases").innerHTML="<p>Unable to load releases. Check your Firestore rules.</p>";
    }
  }
  init();
})();
