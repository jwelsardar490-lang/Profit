(() => {
  "use strict";

  const APP_ID = "ra-rgb-bot";
  const ACCESS_KEY = "RA@@10478YAHKTRNOQX";
  const API_URL = "https://api.quantexbot.pro/v1/status";
  const LOGO_URL = new URL("./assets/ra-rgb-logo.jpg", document.currentScript?.src || location.href).href;

  // Clean up an earlier injection before mounting this version.
  document.getElementById(APP_ID)?.remove();
  document.getElementById("ra-rgb-border")?.remove();
  document.getElementById("ra-rgb-style")?.remove();

  const style = document.createElement("style");
  style.id = "ra-rgb-style";
  style.textContent = `
    #ra-rgb-border {
      position:fixed; inset:0; z-index:2147483000; pointer-events:none;
      border:5px solid transparent; border-radius:3px;
      background:linear-gradient(#0000,#0000) padding-box,
        conic-gradient(from 0deg,#ff003c,#ffb000,#b6ff00,#00ffd5,#0077ff,#b000ff,#ff003c) border-box;
      animation:raRgbHue 4s linear infinite;
      box-shadow:inset 0 0 14px #00ffd566, 0 0 12px #00ffd566;
    }
    @keyframes raRgbHue { to { filter:hue-rotate(360deg); } }
    #ra-rgb-root { position:fixed; z-index:2147483001; width:112px; height:112px; }
    #ra-rgb-trigger {
      width:100%; height:100%; padding:0; border:2px solid #00ff9d; border-radius:50%;
      background:#090d12 url("${LOGO_URL}") center/cover no-repeat; cursor:pointer;
      box-shadow:0 0 10px #00ff9d,0 0 24px #00ff9d99, inset 0 0 14px #ff003c88;
      touch-action:none; position:relative; overflow:hidden;
    }
    #ra-rgb-trigger:after { content:""; position:absolute; inset:-5px; border-radius:50%;
      border:3px solid transparent; border-top-color:#00ff9d; border-right-color:#168bff;
      animation:raSpin 2s linear infinite; }
    @keyframes raSpin { to { transform:rotate(360deg); } }
    #ra-rgb-tag { position:absolute; left:50%; bottom:-19px; transform:translateX(-50%);
      color:#00ff9d; font:800 10px Arial,sans-serif; letter-spacing:1.4px;
      text-shadow:0 0 8px #00ff9d; white-space:nowrap; }
    #ra-rgb-panel { display:none; position:fixed; inset:0; z-index:2147483002;
      align-items:center; justify-content:center; background:#02070bd9;
      font-family:Arial,sans-serif; color:#eafff5; }
    #ra-rgb-card { width:min(330px,86vw); padding:22px; border:1px solid #00ff9d;
      border-radius:17px; background:linear-gradient(145deg,#111923,#070b10);
      box-shadow:0 0 24px #00ff9d55; text-align:center; }
    #ra-rgb-card h3 { margin:0 0 8px; color:#ff263f; letter-spacing:2px; }
    #ra-rgb-card p { color:#a7b9c7; font-size:12px; }
    #ra-rgb-key { box-sizing:border-box; width:100%; padding:12px; border-radius:8px;
      border:1px solid #344451; background:#080e14; color:white; text-align:center; }
    #ra-rgb-enter { width:100%; margin-top:10px; padding:11px; border:0; border-radius:8px;
      color:#00140c; background:linear-gradient(90deg,#00ff9d,#00aaff); font-weight:900; }
    #ra-rgb-analysis { display:none; position:fixed; inset:0; z-index:2147483003;
      pointer-events:none; overflow:hidden; background:#00120a30; }
    .ra-green-scan,.ra-blue-scan { position:absolute; left:0; width:100%; height:3px;
      opacity:0; box-shadow:0 0 12px currentColor,0 0 25px currentColor; }
    .ra-green-scan { color:#00ff55; background:#00ff55; animation:raDown 1.15s linear infinite; }
    .ra-blue-scan { color:#168bff; background:#168bff; animation:raUp 1.15s linear infinite; }
    @keyframes raDown { from { top:-2px; opacity:0; } 10%,90% { opacity:1; } to { top:100%; opacity:0; } }
    @keyframes raUp { from { top:100%; opacity:0; } 10%,90% { opacity:1; } to { top:-2px; opacity:0; } }
    #ra-rgb-hackline { position:absolute; top:50%; right:-100%; height:2px; width:100%;
      background:#00ff65; box-shadow:0 0 20px #00ff65; animation:raHack 1.1s linear infinite; }
    @keyframes raHack { to { right:100%; } }
    #ra-rgb-laser { position:absolute; top:50%; right:-100%; width:100%; height:5px;
      background:linear-gradient(90deg,transparent,#00ff66,transparent);
      box-shadow:0 0 24px #00ff66; animation:raLaser 1.8s ease-in-out infinite; }
    @keyframes raLaser { 0% { right:-100%; } 100% { right:100%; } }
    #ra-rgb-count { position:absolute; top:calc(50% + 20px); left:0; width:100%;
      text-align:center; color:#00ff8c; font:900 20px Arial; text-shadow:0 0 12px #00ff8c; }
    #ra-rgb-result { position:fixed; z-index:2147483004; left:50%; top:42%;
      transform:translate(-50%,-50%); display:none; padding:13px 22px;
      border:1px solid #00ff9d; border-radius:12px; background:#07120fee;
      color:#00ff9d; font:bold 20px Arial; box-shadow:0 0 20px #00ff9d88; }
    @media (max-width:480px) { #ra-rgb-root { width:88px;height:88px; } }
  `;
  document.head.appendChild(style);

  const border = document.createElement("div");
  border.id = "ra-rgb-border";
  document.documentElement.appendChild(border);

  const root = document.createElement("div");
  root.id = "ra-rgb-root";
  root.innerHTML = `<button id="ra-rgb-trigger" aria-label="RA RGB analysis"></button>
    <div id="ra-rgb-tag">RA RGB</div>`;
  document.documentElement.appendChild(root);

  const panel = document.createElement("div");
  panel.id = "ra-rgb-panel";
  panel.innerHTML = `<div id="ra-rgb-card"><h3>RA RGB</h3>
    <p>SECURE ACCESS GATEWAY</p>
    <input id="ra-rgb-key" type="password" placeholder="Enter Access Key" autocomplete="off">
    <button id="ra-rgb-enter">UNLOCK BOT</button></div>`;
  document.documentElement.appendChild(panel);

  const analysis = document.createElement("div");
  analysis.id = "ra-rgb-analysis";
  for (let i=0;i<6;i++) {
    const g=document.createElement("i"); g.className="ra-green-scan";
    g.style.animationDelay=(i*.17)+"s"; analysis.appendChild(g);
    const b=document.createElement("i"); b.className="ra-blue-scan";
    b.style.animationDelay=(i*.17)+"s"; analysis.appendChild(b);
  }
  analysis.insertAdjacentHTML("beforeend",
    '<div id="ra-rgb-hackline"></div><div id="ra-rgb-laser"></div><div id="ra-rgb-count">ANALYZING · 6</div>');
  document.documentElement.appendChild(analysis);

  const result = document.createElement("div");
  result.id = "ra-rgb-result";
  document.documentElement.appendChild(result);

  let unlocked=false, busy=false, drag=null;

  function placeNearTimeframes() {
    // Locate the timeframe selector by its visible labels; otherwise use a safe lower-center position.
    const candidates=[...document.querySelectorAll("button, [role='button'], div, span")];
    const el=candidates.find(n=>{
      const t=(n.innerText||"").trim().replace(/\s+/g," ");
      const r=n.getBoundingClientRect();
      return r.width>100 && r.width<600 && r.height>20 && r.height<100 &&
        /5s/.test(t) && /10s/.test(t) && (/15s/.test(t)||/30s/.test(t));
    });
    if(el) {
      const r=el.getBoundingClientRect();
      root.style.left=Math.max(8,Math.min(innerWidth-120,r.left+r.width/2-56))+"px";
      root.style.top=Math.max(70,r.top-150)+"px";
    } else {
      root.style.left=(innerWidth/2-56)+"px";
      root.style.top=Math.max(90,innerHeight*.48-56)+"px";
    }
  }
  placeNearTimeframes();
  window.addEventListener("resize",placeNearTimeframes);
  const observer=new MutationObserver(()=>{ if(!drag) placeNearTimeframes(); });
  observer.observe(document.body,{childList:true,subtree:true});

  root.querySelector("button").addEventListener("pointerdown",e=>{
    const r=root.getBoundingClientRect();
    drag={x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false};
    root.setPointerCapture?.(e.pointerId);
  });
  root.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(Math.abs(e.clientX-drag.x)>5||Math.abs(e.clientY-drag.y)>5)drag.moved=true;
    if(drag.moved){
      root.style.left=Math.max(0,Math.min(innerWidth-90,drag.left+e.clientX-drag.x))+"px";
      root.style.top=Math.max(0,Math.min(innerHeight-90,drag.top+e.clientY-drag.y))+"px";
    }
  });
  root.addEventListener("pointerup",()=>{ if(drag) setTimeout(()=>drag=null,0); });

  root.querySelector("button").addEventListener("click",()=>{
    if(drag?.moved)return;
    if(!unlocked){panel.style.display="flex";return;}
    runAnalysis();
  });
  panel.querySelector("#ra-rgb-enter").addEventListener("click",()=>{
    const value=panel.querySelector("#ra-rgb-key").value;
    if(value===ACCESS_KEY){unlocked=true;panel.style.display="none";}
    else alert("Incorrect Access Key");
  });
  panel.querySelector("#ra-rgb-key").addEventListener("keydown",e=>{
    if(e.key==="Enter")panel.querySelector("#ra-rgb-enter").click();
  });

  async function getSignal() {
    try {
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),4500);
      const response=await fetch(API_URL,{cache:"no-store",signal:controller.signal,mode:"cors"});
      clearTimeout(timeout);
      if(!response.ok) throw new Error("API HTTP "+response.status);
      const data=await response.json();
      const txt=JSON.stringify(data.data||data).toUpperCase();
      const call=/CALL|BUY|UP|BULLISH/.test(txt);
      const put=/PUT|SELL|DOWN|BEARISH/.test(txt);
      if(call&&!put)return "CALL";
      if(put&&!call)return "PUT";
      return "NO CLEAR SIGNAL";
    } catch(e) { return "API UNAVAILABLE"; }
  }

  async function runAnalysis() {
    if(busy)return;
    busy=true;
    result.style.display="none";
    analysis.style.display="block";
    const started=Date.now();
    const signalPromise=getSignal();
    let remaining=6;
    const counter=analysis.querySelector("#ra-rgb-count");
    const tick=setInterval(()=>{
      remaining=Math.max(0,6-Math.floor((Date.now()-started)/1000));
      counter.textContent="ANALYZING · "+remaining;
    },100);
    const signal=await signalPromise;
    const wait=Math.max(0,6000-(Date.now()-started));
    await new Promise(resolve=>setTimeout(resolve,wait));
    clearInterval(tick);
    analysis.style.display="none";
    result.textContent=signal;
    result.style.display="block";
    setTimeout(()=>{result.style.display="none";},3500);
    busy=false;
  }
})();