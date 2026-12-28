/* Muzi-ke prototype media lab: original procedural test sound + animated visual.
   This is browser-generated demo media, not an AI-rendered or commercial music release. */
(() => {
  const host = document.querySelector(".page-content");
  if (!host || document.getElementById("demo-media-lab")) return;
  const panel = document.createElement("section");
  panel.id = "demo-media-lab";
  panel.className = "demo-media-lab";
  panel.innerHTML = `
    <div class="demo-media-head"><div><div class="eyebrow">TEST MEDIA · ORIGINAL DEMO</div><h2>Muzi-ke Media Lab</h2><p>Try a locally generated Afro-fusion sound and an animated vertical visual before adding real media files.</p></div><span class="demo-pill">BETA</span></div>
    <div class="demo-media-grid">
      <article class="demo-media-card">
        <div class="demo-art"><div class="demo-disc"><span> M♪ </span></div><div class="demo-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
        <div class="demo-card-copy"><span class="demo-label">PROCEDURAL AUDIO</span><h3>254 Sunset Groove</h3><p>Original synthesized rhythm · no samples</p><div class="demo-actions"><button id="demo-audio-play" class="button button-gold">▶ Play demo beat</button><button id="demo-audio-stop" class="button button-ghost">Stop</button></div><p id="demo-audio-status" class="demo-status" aria-live="polite">Ready to play · generated in your browser</p></div>
      </article>
      <article class="demo-media-card">
        <div class="demo-video-frame"><canvas id="demo-visual" width="360" height="520" aria-label="Animated Muzi-ke music visualizer"></canvas><span class="demo-video-tag">ANIMATED VISUAL TEST</span><button id="demo-visual-toggle" class="visual-toggle">Pause visual</button></div>
        <div class="demo-card-copy"><span class="demo-label">SHORTS PREVIEW</span><h3>Coastline Afterglow</h3><p>Animated visualizer · 9:16-style preview</p><p class="demo-status">This is a live canvas animation, not an exported video file.</p></div>
      </article>
    </div>
    <p class="demo-media-note">Prototype notice: this test sound and animation are generated in the browser. They are not AI-generated Runway assets, real artist releases, or eligible for royalties.</p>`;
  host.prepend(panel);
  const style = document.createElement("style");
  style.textContent = `
    .demo-media-lab{margin:0 0 34px;padding:22px;border:1px solid #343027;border-radius:18px;background:linear-gradient(140deg,#191619,#101015)}
    .demo-media-head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:18px}
    .demo-media-head h2{font:700 25px 'Space Grotesk',sans-serif;margin:8px 0}
    .demo-media-head p,.demo-card-copy p{color:#a3a1ab;line-height:1.55;margin:5px 0 12px;font-size:12px}
    .demo-pill{border:1px solid #5a4930;color:#f4c35d;border-radius:99px;padding:6px 10px;font-size:10px;font-weight:700;letter-spacing:1px}
    .demo-media-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    .demo-media-card{min-width:0;overflow:hidden;border:1px solid #2c2a30;border-radius:14px;background:#121217}
    .demo-art{height:165px;position:relative;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 40%,#5b332d,#241a24 45%,#111116 80%)}
    .demo-disc{width:115px;height:115px;border-radius:50%;display:grid;place-items:center;background:repeating-radial-gradient(circle,#17171d 0 5px,#38313b 6px 7px);border:5px solid #2d2630;box-shadow:0 0 35px #f04f4c44;animation:demo-spin 8s linear infinite}
    .demo-disc span{background:#f4c35d;color:#1b150b;border-radius:50%;width:39px;height:39px;display:grid;place-items:center;font-weight:800;font-size:13px}
    .demo-bars{position:absolute;bottom:16px;display:flex;align-items:center;gap:5px;height:25px}.demo-bars i{display:block;width:4px;height:10px;background:#f4c35d;border-radius:5px;animation:demo-wave .7s ease-in-out infinite alternate}.demo-bars i:nth-child(2n){animation-delay:.2s}.demo-bars i:nth-child(3n){animation-delay:.4s}
    .demo-card-copy{padding:15px}.demo-label{color:#f4c35d;font-size:9px;letter-spacing:1.5px;font-weight:800}.demo-card-copy h3{font:700 18px 'Space Grotesk',sans-serif;margin:8px 0}
    .demo-actions{display:flex;gap:8px;flex-wrap:wrap}.demo-actions .button{padding:9px 12px;font-size:11px}.demo-status{font-size:11px!important;color:#8e8c98!important;margin-top:12px!important}
    .demo-video-frame{position:relative;max-width:280px;margin:auto;background:#09090c;aspect-ratio:9/13;overflow:hidden}.demo-video-frame canvas{display:block;width:100%;height:100%;object-fit:cover}.demo-video-tag{position:absolute;left:12px;top:12px;background:#111c;color:#f4c35d;border:1px solid #ffffff22;border-radius:6px;padding:6px;font-size:9px;letter-spacing:.8px}.visual-toggle{position:absolute;bottom:12px;right:12px;border:1px solid #ffffff45;border-radius:7px;padding:7px 10px;background:#111c;color:white;font-size:10px}
    .demo-media-note{font-size:11px;color:#888691;line-height:1.5;margin:15px 0 0}
    @keyframes demo-spin{to{transform:rotate(360deg)}}@keyframes demo-wave{to{height:23px}}
    @media(max-width:700px){.demo-media-lab{padding:15px}.demo-media-grid{grid-template-columns:1fr}.demo-media-head h2{font-size:22px}}
  `;
  document.head.append(style);
  let ctx=null, master=null, timer=null, beat=0;
  const status=document.getElementById("demo-audio-status");
  function note(freq,duration,when,type="sine",gain=.05){
    const osc=ctx.createOscillator(), amp=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,when);
    amp.gain.setValueAtTime(.0001,when);amp.gain.exponentialRampToValueAtTime(gain,when+.012);amp.gain.exponentialRampToValueAtTime(.0001,when+duration);
    osc.connect(amp);amp.connect(master);osc.start(when);osc.stop(when+duration+.02);
  }
  function tick(){
    if(!ctx||ctx.state!=="running")return;
    const t=ctx.currentTime;
    // Original synthetic Afro-fusion-style pulse: kick, clap-like noise-free tone, and pentatonic notes.
    note(beat%4===0?105:beat%2===0?82:145,.12,t,"sine",beat%2===0?.18:.035);
    if(beat%4===2)note(390,.07,t,"triangle",.035);
    const scale=[261.63,311.13,392,466.16,523.25,392,349.23,311.13];
    note(scale[beat%scale.length],.19,t+.04,"triangle",.045);
    if(beat%2===0)note(scale[(beat+3)%scale.length]/2,.28,t+.02,"sine",.025);
    beat++;
  }
  document.getElementById("demo-audio-play").addEventListener("click",async()=>{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC){status.textContent="Web Audio is not supported in this browser.";return;}
    if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=.65;master.connect(ctx.destination);}
    await ctx.resume();if(timer)clearInterval(timer);beat=0;tick();timer=setInterval(tick,260);status.textContent="Playing original synthesized demo beat.";
  });
  document.getElementById("demo-audio-stop").addEventListener("click",()=>{if(timer)clearInterval(timer);timer=null;if(master&&ctx)master.gain.setTargetAtTime(.0001,ctx.currentTime,.04);status.textContent="Stopped. Press play to generate another demo beat.";setTimeout(()=>{if(master&&ctx)master.gain.setTargetAtTime(.65,ctx.currentTime,.05)},180)});
  const canvas=document.getElementById("demo-visual"), g=canvas.getContext("2d");let paused=false,frame=0;
  function draw(){
    if(!paused){
      frame++;const w=canvas.width,h=canvas.height;g.fillStyle="#0b0b12";g.fillRect(0,0,w,h);
      const grad=g.createLinearGradient(0,0,w,h);grad.addColorStop(0,"#4d2435");grad.addColorStop(.5,"#17172b");grad.addColorStop(1,"#8a5627");g.fillStyle=grad;g.fillRect(0,0,w,h);
      for(let i=0;i<42;i++){const x=(i*47+Math.sin(frame*.015+i)*20)%w,y=(i*83+frame*(.25+(i%4)*.1))%h;g.fillStyle=i%3===0?"#f4c35d55":"#ffffff28";g.beginPath();g.arc(x,y,1+(i%3),0,Math.PI*2);g.fill()}
      const cx=w/2,cy=h*.43;
      for(let r=0;r<7;r++){g.beginPath();g.strokeStyle=r%2?"#f4c35d99":"#f04f4c99";g.lineWidth=1.5;g.ellipse(cx,cy,42+r*12+Math.sin(frame*.04+r)*6,42+r*12,frame*.002*(r%2?1:-1),0,Math.PI*2);g.stroke()}
      g.fillStyle="#f4c35d";g.font="bold 31px sans-serif";g.textAlign="center";g.fillText("MUZI-KE",cx,h*.72);
      g.fillStyle="#ffffff";g.font="13px sans-serif";g.fillText("THE SOUND OF HOME",cx,h*.77);
      g.fillStyle="#ffffffaa";g.font="10px sans-serif";g.fillText("DEMO VISUAL · 254",cx,h*.82);
    }
    requestAnimationFrame(draw);
  }
  document.getElementById("demo-visual-toggle").addEventListener("click",e=>{paused=!paused;e.currentTarget.textContent=paused?"Play visual":"Pause visual"});
  draw();
})();