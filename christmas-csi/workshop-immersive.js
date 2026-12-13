(()=> {
const previous=render;let dispose=null;
const objects=[
{name:"Laptop",x:.512,y:.573,digital:true,icon:"💻",detail:"An open laptop on Santa's desk. Its screen is still lit. The device was found open and should be documented before forensic examination."},
{name:"Mobile phone",x:.546,y:.704,digital:true,icon:"📱",detail:"A smartphone lying face-up on the desk. The screen is dark. Record its location and condition without changing any settings."},
{name:"Smartwatch",x:.621,y:.618,digital:true,icon:"⌚",detail:"A wristwatch with a digital display, resting near the paperwork. It appears to be powered on."},
{name:"USB flash drive",x:.683,y:.718,digital:true,icon:"▰",detail:"A small removable device with a USB connector. Its contents are unknown. Do not plug it into an ordinary computer."},
{name:"CCTV system",x:.813,y:.451,digital:true,icon:"▣",detail:"A bank of security camera screens connected to a recording system. The cameras appear to cover the workshop."},
{name:"Christmas mug",x:.436,y:.638,digital:false,icon:"☕",detail:"A ceramic mug with a snowflake pattern. No screen, ports or electronic components are visible."},
{name:"Paper letters",x:.381,y:.612,digital:false,icon:"✉",detail:"Several handwritten Christmas letters on paper. They may be relevant to a wider investigation, but are not digital storage devices."},
{name:"Teddy bear",x:.178,y:.525,digital:false,icon:"🧸",detail:"A stuffed toy sitting on a bench. No electronics or storage are visible."},
{name:"Wrapped present",x:.061,y:.705,digital:false,icon:"🎁",detail:"A wrapped parcel with a ribbon. Its contents are not established; there is no visible digital device."},
{name:"Overturned chair",x:.254,y:.735,digital:false,icon:"▧",detail:"A wooden chair lying on the floor. Its position should be photographed as physical scene context."}
];
// Object-shaped search regions in normalized panorama coordinates. No visible markers.
const searchRegions=[
[.465,.505,.561,.648], // laptop
[.513,.669,.579,.738], // phone
[.605,.582,.638,.653], // watch
[.651,.687,.719,.752], // USB
[.756,.379,.870,.527], // CCTV
[.410,.599,.463,.679], // mug
[.338,.580,.415,.647], // paper
[.152,.466,.205,.577], // bear
[.025,.628,.100,.784], // present
[.183,.650,.311,.865]  // chair
];
const css=document.createElement("style");
css.textContent=`
body:has(#northScene) main{max-width:1600px}
#challenge.north-active{padding:0;border:0;background:none}
#northScene{position:relative;isolation:isolate;min-height:650px;height:min(76vh,850px);overflow:hidden;border:1px solid #8b765b;border-radius:16px;background:#0b1017;color:#f7f7f7;font:16px system-ui;box-shadow:0 12px 42px #0008}
#northScene:fullscreen{height:100vh;width:100vw;border:0;border-radius:0}
#northScene canvas,#northScene .nflat{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none;outline:none}
#northScene canvas:active{cursor:grabbing}
#northScene .nhud{position:absolute;inset:0;pointer-events:none}
#northScene .nhud>*{pointer-events:auto}
#northScene .nplate{background:rgba(8,14,22,.93);border:1px solid #a0a9b1aa;box-shadow:0 3px 12px #0008;border-radius:12px;padding:12px}
#northScene .nheader{position:absolute;top:12px;left:12px;right:12px;display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:start}
#northScene .nbrand{font-weight:900;letter-spacing:1px;font-size:20px;border-color:#d73a43;white-space:nowrap}
#northScene .nbrand strong{color:#ff646b}
#northScene .ntitle{text-align:center}
#northScene .ntitle b{font-size:clamp(18px,2.2vw,30px);display:block;line-height:1.15}
#northScene .ntitle small{display:block;margin-top:5px}
#northScene .ncounter{text-align:center;white-space:nowrap}
#northScene .ncounter strong{display:block;font-size:22px;color:#ffe5a0}
#northScene .nbrief{position:absolute;left:12px;top:112px;width:240px}
#northScene .nbrief summary{font-weight:800;cursor:pointer}
#northScene .nbrief p{font-size:14px;line-height:1.4;margin:8px 0}
#northScene .nbrief span{color:#ffd97b}
#northScene .nzoom{position:absolute;right:12px;top:43%;display:flex;flex-direction:column;gap:7px}
#northScene button{font:inherit;font-weight:700;cursor:pointer;border-radius:8px;border:1px solid #91a0ad;background:#202b38;color:#fff;padding:9px 13px;margin:0;line-height:1.2}
#northScene button:hover{background:#39495c}
#northScene button:focus-visible{outline:3px solid #ffe47a;outline-offset:2px}
#northScene .nzoom button{font-size:24px;background:#f9fafb;color:#0f1720;width:46px;height:46px;padding:0}
#northScene .nspots{position:absolute;inset:0;pointer-events:none}
#northScene .nspot{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;width:42px;height:42px;padding:0;border:3px solid #ffe34d;border-radius:50%;background:#101820b0;box-shadow:0 0 15px #ffda45;display:grid;place-items:center}
#northScene .nspot:hover,#northScene .nspot:focus-visible{background:#74671c;scale:1.1}
#northScene .nspot.collected{border-color:#58ee91;box-shadow:0 0 12px #58ee91}
#northScene .nspot svg{width:23px;height:23px;stroke:white;fill:none;stroke-width:2.4}
#northScene .nspot[hidden]{display:none}
#northScene .nnotice{position:absolute;left:50%;bottom:132px;transform:translateX(-50%);font-weight:700;max-width:80%;text-align:center;padding:9px 16px}
#northScene .nbottom{position:absolute;bottom:12px;left:12px;right:12px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
#northScene .nbag{display:flex;align-items:center;gap:8px;flex:1;min-width:280px;flex-wrap:wrap}
#northScene .nbag b{white-space:nowrap}
#northScene .nslots{display:flex;gap:5px;flex-wrap:wrap}
#northScene .nslot{width:44px;height:48px;border:1px solid #617080;border-radius:7px;background:#080e15;display:grid;place-items:center;color:#98a5b4;font-size:22px;padding:0}
#northScene .nslot.filled{border-color:#59d991;color:#fff;background:#17382a}
#northScene .nactions{display:flex;gap:7px;flex-wrap:wrap}
#northScene .ncollect{background:#0e613a;border-color:#4bd884}
#northScene .nleave{background:#6c222b;border-color:#fa6775}
#northScene .ninspect{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,88%);z-index:5;border:1px solid #d8b66d}
#northScene .ninspect[hidden]{display:none}
#northScene .ninspect h3{margin:0 0 8px;color:#ffe4a0;font-size:24px}
#northScene .ninspect p{line-height:1.5}
#northScene .nfeedback{position:absolute;right:70px;bottom:140px;max-width:360px;font-size:15px}
#northScene .nfeedback[hidden]{display:none}
#northScene .nfeedback.good{border-color:#57e18f;color:#b1f7c8}
#northScene .nfeedback.bad{border-color:#ffad77;color:#ffe2bd}
#northScene .nlist{position:absolute;inset:110px 75px 145px 270px;overflow:auto;z-index:6}
#northScene .nlist[hidden]{display:none}
#northScene .nlist button{margin:4px}
#northScene .nload{position:absolute;top:48%;left:50%;transform:translate(-50%,-50%);max-width:75%;text-align:center}
#northScene .nload[hidden]{display:none}
@media(max-width:800px){#northScene{min-height:700px;height:85vh}#northScene .nheader{grid-template-columns:1fr auto}#northScene .nbrand{display:none}#northScene .nbrief{top:105px;width:180px}#northScene .nnotice{bottom:180px;font-size:13px}#northScene .nfeedback{bottom:205px;right:10px;max-width:60%}#northScene .nlist{inset:100px 12px 205px 12px}#northScene .nbottom{gap:6px}#northScene .nzoom{top:35%}}

#northScene .ninspect.cctv-open{width:min(780px,92%);max-height:calc(100% - 38px);overflow:auto;padding:12px}
#northScene .cctv-console{background:#080d12;border:1px solid #50616b;padding:9px;border-radius:9px;margin:12px 0;color:#d5e6ec}
#northScene .cctv-console canvas{position:static;width:100%;height:auto;max-height:42vh;object-fit:contain;aspect-ratio:16/9;cursor:default;border:1px solid #56656e;display:block;touch-action:auto}
#northScene .cctv-console .cctv-top,#northScene .cctv-console .cctv-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#northScene .cctv-console .cctv-top{font:700 12px monospace;letter-spacing:1px;padding:6px 0;color:#a0c6ca}
#northScene .cctv-console .cctv-controls{margin-top:8px}
#northScene .cctv-console input[type=range]{width:100%;accent-color:#ffc75a;padding:0;margin:9px 0;cursor:pointer}
#northScene .cctv-console .cctv-readout{font:13px monospace;color:#e4cda2}
#northScene .cctv-console p{font-size:13px;margin:8px 0}

/* Keep object controls available to keyboard and screen-reader users without revealing the hunt. */
#northScene .nspot,#northScene .nspot:hover,#northScene .nspot.collected{pointer-events:none!important;opacity:0;background:transparent!important;border:0!important;box-shadow:none!important;scale:1!important}
#northScene .nspot:focus-visible{opacity:1;outline:3px solid #ffdd68!important;background:#15212bcc!important;border-radius:50%;box-shadow:0 0 0 4px #0008!important}
#northScene .nspot svg{display:none}
#northScene .nspot:focus-visible svg{display:block}
#northScene .nnotice{font-size:14px}
`;document.head.append(css);
function node(tag,cl,html){let n=document.createElement(tag);if(cl)n.className=cl;if(html!==undefined)n.innerHTML=html;return n}
function makeButton(parent,label,action,cl){let b=node("button",cl);b.type="button";b.textContent=label;b.onclick=action;parent.append(b);return b}
function startScene(){
const c=$("challenge");c.classList.add("north-active");c.replaceChildren();const root=node("div");root.id="northScene";c.append(root);
const canvas=node("canvas");canvas.tabIndex=0;canvas.setAttribute("aria-label","Interactive panoramic workshop. Drag to look around and click objects to inspect. Use arrow keys to turn, plus and minus to zoom. Tab to inspectable objects, or use the accessible object list.");root.append(canvas);
const spots=node("div","nspots");root.append(spots);
const hud=node("div","nhud");root.append(hud);
const header=node("div","nheader");hud.append(header);
header.append(node("div","nplate nbrand","❄ CSI: <strong>NORTH POLE</strong>"),node("div","nplate ntitle","<b>Crime Scene – Santa’s Workshop</b><small>Santa is missing. Explore the room, inspect objects and secure digital evidence.</small>"));
const count=node("div","nplate ncounter","Evidence collected<strong>0</strong>");header.append(count);
const brief=node("details","nplate nbrief","<summary>▤ Investigation briefing</summary><p><span>01</span> Search the workshop.</p><p><span>02</span> Inspect objects without altering them.</p><p><span>03</span> Collect devices that may hold digital evidence.</p><p><span>04</span> Submit your evidence bag for review.</p>");brief.open=true;hud.append(brief);
const zoom=node("div","nzoom");hud.append(zoom);
const notice=node("div","nplate nnotice","⤧ Drag to look around · click objects to inspect · scroll to zoom");hud.append(notice);
const bottom=node("div","nplate nbottom");hud.append(bottom);
const bag=node("div","nbag","<b>▣ Evidence bag</b>");bottom.append(bag);
const slots=node("div","nslots");bag.append(slots);
const actions=node("div","nactions");bottom.append(actions);
const inspect=node("div","nplate ninspect");inspect.hidden=true;hud.append(inspect);
const feedback=node("div","nplate nfeedback");feedback.hidden=true;feedback.setAttribute("aria-live","polite");hud.append(feedback);
const list=node("div","nplate nlist");list.hidden=true;hud.append(list);
const load=node("div","nplate nload","Loading crime scene…");hud.append(load);
const state=S.scene360||(S.scene360={picked:[],seen:[],attempts:0,hint:false});let picked=new Set(state.picked||[]),selected=-1;
let yaw=0,pitch=-.12,fov=108*Math.PI/180,ready=false,alive=true,gl=null,ctx=null,program,tex,uniforms,mode="sphere",raf=0;
const im=new Image();
function say(t,cl){feedback.hidden=false;feedback.className="nplate nfeedback "+(cl||"");feedback.textContent=t}
function store(){state.picked=[...picked];save()}
function update(){
count.querySelector("strong").textContent=picked.size;
slots.replaceChildren();let arr=[...picked];for(let j=0;j<Math.max(5,arr.length);j++){let n=arr[j],b=makeButton(slots,n===undefined?"—":objects[n].icon,()=>{if(n!==undefined)openObject(n)}, "nslot"+(n!==undefined?" filled":""));b.disabled=n===undefined;b.title=n===undefined?"Empty evidence slot":objects[n].name}
buttons.forEach((b,i)=>b.classList.toggle("collected",picked.has(i)));
}

function cctvPlayback(){
  const wrap=node("div","cctv-console");inspect.append(wrap);
  const top=node("div","cctv-top","<span>● ARCHIVE / CAM 03</span><span>23 DEC · WORKSHOP WINDOW · UTC</span>");wrap.append(top);
  const screen=node("canvas");screen.width=960;screen.height=540;screen.setAttribute("aria-label","Simulated CCTV recording of the workshop window");wrap.append(screen);
  const g=screen.getContext("2d");const slider=document.createElement("input");slider.type="range";slider.min=0;slider.max=18;slider.step=.1;slider.value=0;slider.setAttribute("aria-label","CCTV recording playback position");wrap.append(slider);
  const controls=node("div","cctv-controls");wrap.append(controls);
  const readout=node("span","cctv-readout");controls.append(readout);
  let t=0,playing=false,last=0,frame=0;
  const toggle=makeButton(controls,"Play",()=>{playing=!playing;last=0;toggle.textContent=playing?"Pause":"Play";if(playing&&t>=18){t=0;paint()}});
  makeButton(controls,"↶ Replay",()=>{t=0;last=0;playing=true;toggle.textContent="Pause";paint()});
  makeButton(controls,"− 1s",()=>{playing=false;toggle.textContent="Play";t=Math.max(0,t-1);paint()});
  makeButton(controls,"+ 1s",()=>{playing=false;toggle.textContent="Play";t=Math.min(18,t+1);paint()});
  const prompt=node("p",null,"Press Play and watch the window. What can you observe, and at what time? A camera image alone does not establish a person's identity.");wrap.append(prompt);
  const record=node("div","cctv-controls");wrap.append(record);
  const observation=document.createElement("input");observation.type="text";observation.maxLength=180;observation.placeholder="Your observation";observation.setAttribute("aria-label","CCTV observation");observation.style.cssText="flex:1;min-width:160px;font:14px system-ui;background:#18232c;color:white;padding:9px;border:1px solid #63747d;border-radius:5px";record.append(observation);
  const note=node("p");wrap.append(note);
  function timeAt(v){let total=18*3600+14*60+54+Math.floor(v);return [Math.floor(total/3600),Math.floor(total/60)%60,total%60].map(x=>String(x).padStart(2,"0")).join(":")}
  function showNote(){note.textContent=state.cctvNote?"Notebook: "+state.cctvNote.time+" UTC — "+state.cctvNote.text:"No CCTV observation recorded yet."}
  showNote();
  makeButton(record,"Record observation",()=>{if(!observation.value.trim()){note.textContent="Enter what you observed first.";return}state.cctvNote={time:timeAt(t),text:observation.value.trim()};store();showNote()});
  slider.oninput=()=>{playing=false;toggle.textContent="Play";t=Number(slider.value);paint()};
  function silhouette(x,y,step){
    g.save();g.translate(x,y);g.scale(.78,.78);
    const swing=Math.sin(step)*8;g.translate(0,Math.cos(step*2)*.9);g.lineCap="round";g.lineJoin="round";
    g.strokeStyle="#12271e";g.lineWidth=8;
    for(const k of [-1,1]){let a=k*swing;g.beginPath();g.moveTo(k*5,-26);g.lineTo(k*4+a*.6,-13);g.lineTo(k*5+a,0);g.lineTo(k*5+a+4,1);g.stroke()}
    const shape=new Path2D("M -5 -63 Q -8 -72 0 -77 L 5 -80 L 6 -76 L 10 -78 L 12 -73 L 15 -72 Q 21 -65 16 -61 L 20 -58 L 15 -55 L 12 -50 Q 13 -44 19 -38 L 16 -26 L 10 -23 L 9 -20 L 3 -22 L 0 -20 L -5 -23 L -10 -22 L -14 -26 Q -17 -36 -13 -44 L -17 -42 L -16 -50 Q -12 -59 -5 -63 Z");
    const grad=g.createLinearGradient(-20,0,20,0);grad.addColorStop(0,"#304b38");grad.addColorStop(.4,"#172a20");grad.addColorStop(1,"#0c2019");g.fillStyle=grad;g.fill(shape);
    g.save();g.clip(shape);g.strokeStyle="rgba(105,145,104,.20)";g.lineWidth=.7;for(let j=0;j<100;j++){let xx=-20+(j*17.3)%42,yy=-80+(j*13.2)%60;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+1.8,yy+3.8);g.stroke()}g.restore();
    g.strokeStyle="rgba(124,167,124,.64)";g.lineWidth=1.1;g.stroke(shape);
    g.strokeStyle="#183025";g.lineWidth=6;g.beginPath();g.moveTo(10,-48);g.lineTo(13+swing*.4,-37);g.lineTo(16+swing*.7,-25);g.stroke();g.restore();
  }
  function paint(){
    const W=screen.width,H=screen.height;g.fillStyle="#182120";g.fillRect(0,0,W,H);
    if(im.complete&&im.naturalWidth){let iw=im.naturalWidth,ih=im.naturalHeight;
      g.save();g.filter="saturate(69%) brightness(85%) contrast(110%)";g.drawImage(im,iw*145/960,ih*115/480,iw*480/960,ih*270/480,0,0,W,H);g.restore();
      g.save();g.scale(W/480,H/270);g.translate(-145,-115);
      // Draw exclusively inside glass panes of the left arched window.
      g.beginPath();
      for(const p of [[[199,175],[201,165],[208,156],[225,151],[225,176]],[[230,152],[243,157],[255,166],[259,177],[230,177]],[[198,181],[225,181],[225,199],[198,199]],[[230,182],[259,182],[259,200],[230,200]],[[198,204],[225,204],[225,222],[198,222]],[[230,205],[259,205],[258,222],[230,222]]]){g.moveTo(p[0][0],p[0][1]);for(const v of p.slice(1))g.lineTo(v[0],v[1]);g.closePath()}g.clip();
      if(t>=6&&t<=13.5){let q=(t-6)/7.5;silhouette(184+90*q,223,q*25)}
      for(let i=0;i<40;i++){let x=197+((i*17.31+t*(2+i%3))%65),y=150+((i*11.7+t*(5+i%4))%74);g.fillStyle=i%3?"rgba(218,235,250,.52)":"rgba(236,245,255,.83)";g.beginPath();g.arc(x,y,.35+i%3*.2,0,Math.PI*2);g.fill()}g.restore();
    }
    g.fillStyle="rgba(64,105,93,.04)";g.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=4){g.fillStyle="rgba(0,0,0,.07)";g.fillRect(0,y,W,1)}
    let seed=Math.floor(t*12)+17;
    for(let i=0;i<250;i++){seed=(seed*1664525+1013904223)>>>0;let x=seed%W;seed=(seed*1664525+1013904223)>>>0;let y=seed%H;g.fillStyle=i%2?"rgba(255,255,255,.10)":"rgba(0,0,0,.15)";g.fillRect(x,y,2,1)}
    let shade=g.createRadialGradient(W/2,H/2,H*.15,W/2,H/2,W*.63);shade.addColorStop(0,"transparent");shade.addColorStop(1,"rgba(0,0,0,.32)");g.fillStyle=shade;g.fillRect(0,0,W,H);
    g.fillStyle="rgba(0,0,0,.65)";g.fillRect(0,0,W,41);g.fillRect(0,H-34,W,34);
    g.font="bold 22px monospace";g.fillStyle="#e8eee8";g.fillText("CAM 03  |  WORKSHOP WINDOW",15,28);g.textAlign="right";g.fillText("23/12  "+timeAt(t)+" UTC",W-15,28);g.textAlign="left";g.font="15px monospace";g.fillText("ARCHIVE PLAYBACK • SIMULATED EVIDENCE",15,H-11);
    readout.textContent=timeAt(t)+" UTC  |  "+Math.floor(t)+"/18s";slider.value=t;
  }
  function loop(now){if(!alive||!wrap.isConnected||inspect.hidden){return}if(playing){if(last)t=Math.min(18,t+Math.min(.15,(now-last)/1000));if(t>=18){playing=false;toggle.textContent="Play"}paint()}last=now;frame=requestAnimationFrame(loop)}
  paint();frame=requestAnimationFrame(loop);
}

function openObject(i){selected=i;if(!state.seen.includes(i)){state.seen.push(i);store()}let o=objects[i];inspect.hidden=false;inspect.classList.toggle("cctv-open",o.name==="CCTV system");inspect.replaceChildren();let h=node("h3");h.textContent=o.icon+" "+o.name;let p=node("p");p.textContent=o.detail;inspect.append(h,p);if(o.name==="CCTV system")cctvPlayback();let a=node("div","nactions");inspect.append(a);makeButton(a,picked.has(i)?"Remove from bag":"+ Collect",()=>{if(picked.has(i))picked.delete(i);else picked.add(i);store();update();inspect.hidden=true;say(picked.has(i)?"Evidence bag updated: "+o.name:"Removed: "+o.name)},"ncollect");makeButton(a,"× Leave",()=>{inspect.hidden=true;selected=-1},"nleave")}
const buttons=objects.map((o,i)=>{let b=node("button","nspot");b.type="button";b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>';b.setAttribute("aria-label","Inspect "+o.name);b.onclick=()=>openObject(i);spots.append(b);return b});
makeButton(actions,"Inspect",()=>{if(selected>=0)openObject(selected);else say("Click directly on an object in the workshop to inspect it.")});
makeButton(actions,"+ Collect",()=>{if(selected<0){say("Inspect an object first.");return}picked.add(selected);store();update();inspect.hidden=true;say("Evidence bag updated: "+objects[selected].name)},"ncollect");
makeButton(actions,"× Leave",()=>{inspect.hidden=true;selected=-1},"nleave");
makeButton(actions,"Hint",()=>{state.hint=true;store();say("Look for objects that can store, record or transmit digital information. Do not switch on or connect devices.")});
makeButton(actions,"Submit bag",submit,"ncollect");

makeButton(zoom,"+",()=>{fov=Math.max(.48,fov-.18);draw()}).setAttribute("aria-label","Zoom in");
makeButton(zoom,"−",()=>{fov=Math.min(2.1,fov+.18);draw()}).setAttribute("aria-label","Zoom out");
makeButton(zoom,"⛶",()=>{if(document.fullscreenElement)document.exitFullscreen?.();else root.requestFullscreen?.().catch(()=>say("Fullscreen is unavailable on this device."))}).setAttribute("aria-label","Fullscreen");
makeButton(zoom,"↺",()=>{yaw=0;pitch=-.12;fov=108*Math.PI/180;draw()}).setAttribute("aria-label","Reset view");
makeButton(zoom,"☰",()=>{list.hidden=!list.hidden;if(!list.hidden){list.replaceChildren(node("h3",null,"Accessible object list"));objects.forEach((o,i)=>makeButton(list,o.name,()=>{list.hidden=true;openObject(i)}));makeButton(list,"Close",()=>list.hidden=true)}}).setAttribute("aria-label","Accessible object list");
function submit(){if(caseState()[0]){say("Crime scene already completed. No extra points awarded.","good");return}if(!picked.size){say("Inspect objects and collect some evidence before submitting.","bad");return}state.attempts++;let correct=[...picked].filter(i=>objects[i].digital).length,wrong=picked.size-correct;if(correct!==objects.filter(o=>o.digital).length||wrong){store();recordCaseFailure(0);say("Evidence review: "+(wrong?"Some items do not contain identifiable digital evidence. ":"")+(correct<5?"There are still digital devices to find.":"")+" Review your bag, then submit again.","bad");return}let pts=state.hint?25:state.attempts===1?100:state.attempts===2?75:50;caseState()[0]=true;S.done[0]=Math.max(S.done[0]||0,pts);store();$("score").textContent=S.id+" • "+total()+" points";$("progress").value=Object.keys(caseState()).length;say("Evidence verified! +"+pts+" points. Open Santa’s phone investigation next.","good");notice.replaceChildren(document.createTextNode("CASE FILE 01 COMPLETE · "));makeButton(notice,"NEXT: EXAMINE SANTA’S PHONE →",()=>advanceMission(0),"ncollect");refreshMissionGates();for(let i=0;i<24;i++){let q=node("span");q.textContent="✦";q.style.cssText="position:absolute;pointer-events:none;z-index:8;color:#ffe36a;left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;font-size:24px";root.append(q);setTimeout(()=>q.remove(),900)}}
function initGL(){
gl=canvas.getContext("webgl",{alpha:false,antialias:true});if(!gl)throw Error("WebGL unavailable");
const v="attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}";
const f="precision mediump float;uniform vec2 size;uniform float yaw,pitch,fov;uniform sampler2D pano;void main(){vec2 p=2.*gl_FragCoord.xy/size-1.;float t=tan(fov*.5);vec3 d=normalize(vec3(p.x*t,p.y*t*size.y/size.x,1.));float fw=cos(pitch)*d.z-sin(pitch)*d.y;float y=sin(pitch)*d.z+cos(pitch)*d.y;float x=cos(yaw)*d.x+sin(yaw)*fw;float z=-sin(yaw)*d.x+cos(yaw)*fw;vec2 uv=vec2(fract(atan(x,z)/6.2831853+.5),.5-asin(clamp(y,-1.,1.))/3.14159265);gl_FragColor=texture2D(pano,uv);}";
function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,v));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,f));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("Viewer shader link failed");gl.useProgram(program);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);let a=gl.getAttribLocation(program,"pos");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);uniforms=Object.fromEntries(["size","yaw","pitch","fov"].map(n=>[n,gl.getUniformLocation(program,n)]));
}
let fallback=null;
function initFlat(){mode="flat";canvas.style.visibility="hidden";fallback=node("canvas","nflat");fallback.tabIndex=0;fallback.setAttribute("aria-label","Panoramic compatibility view");root.insertBefore(fallback,spots);ctx=fallback.getContext("2d");bindInput(fallback);notice.textContent="Compatibility view · drag to explore and click objects";}
function draw(){if(!alive||!ready)return;let w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;let d=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*d),ch=Math.round(h*d),t=Math.tan(fov/2);
if(mode==="sphere"){if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}gl.viewport(0,0,cw,ch);gl.uniform2f(uniforms.size,cw,ch);gl.uniform1f(uniforms.yaw,yaw);gl.uniform1f(uniforms.pitch,pitch);gl.uniform1f(uniforms.fov,fov);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
else{if(fallback.width!==cw||fallback.height!==ch){fallback.width=cw;fallback.height=ch}let span=fov/(2*Math.PI),vspan=Math.min(1,span*2*h/w),center=((yaw/(2*Math.PI)+.5)%1+1)%1,cy=.5-pitch/Math.PI;let sy=Math.max(0,Math.min(1-vspan,cy-vspan/2));for(let k=-1;k<=1;k++){let dx=(k-center+span/2)/span*cw;ctx.drawImage(im,0,sy*im.height,im.width,vspan*im.height,dx,0,cw/span,ch)}}
objects.forEach((o,i)=>{let a=(o.x-.5)*2*Math.PI,b=(.5-o.y)*Math.PI,wx=Math.sin(a)*Math.cos(b),wy=Math.sin(b),wz=Math.cos(a)*Math.cos(b),rx=Math.cos(yaw)*wx-Math.sin(yaw)*wz,fw=Math.sin(yaw)*wx+Math.cos(yaw)*wz,ry=Math.cos(pitch)*wy-Math.sin(pitch)*fw,rz=Math.sin(pitch)*wy+Math.cos(pitch)*fw;let px,py,visible;if(mode==="sphere"){px=.5+.5*rx/(rz*t);py=.5-.5*ry/(rz*t*h/w);visible=rz>0}else{let span=fov/(2*Math.PI),vspan=Math.min(1,span*2*h/w),center=((yaw/(2*Math.PI)+.5)%1+1)%1,sy=Math.max(0,Math.min(1-vspan,.5-pitch/Math.PI-vspan/2));let off=((o.x-center+.5)%1+1)%1-.5;px=.5+off/span;py=(o.y-sy)/vspan;visible=true}let n=buttons[i];n.hidden=!(visible&&px>.025&&px<.975&&py>.025&&py<.975);if(!n.hidden){n.style.left=px*100+"%";n.style.top=py*100+"%"}})}
function searchAt(clientX,clientY){
if(!ready||!inspect.hidden||!list.hidden)return;
const r=root.getBoundingClientRect(),w=root.clientWidth,h=root.clientHeight;
if(!w||!h)return;
const px=(clientX-r.left-root.clientLeft)/w,py=(clientY-r.top-root.clientTop)/h;
let u,v;
if(mode==="sphere"){
 const t=Math.tan(fov/2),x=(px*2-1)*t,y=(1-py*2)*t*h/w;
 const norm=Math.hypot(x,y,1),dx=x/norm,dy=y/norm,dz=1/norm;
 const fw=Math.cos(pitch)*dz-Math.sin(pitch)*dy;
 const wy=Math.sin(pitch)*dz+Math.cos(pitch)*dy;
 const wx=Math.cos(yaw)*dx+Math.sin(yaw)*fw,wz=-Math.sin(yaw)*dx+Math.cos(yaw)*fw;
 u=((Math.atan2(wx,wz)/(2*Math.PI)+.5)%1+1)%1;v=.5-Math.asin(Math.max(-1,Math.min(1,wy)))/Math.PI;
}else{
 const span=fov/(2*Math.PI),vspan=Math.min(1,span*2*h/w),center=((yaw/(2*Math.PI)+.5)%1+1)%1,sy=Math.max(0,Math.min(1-vspan,.5-pitch/Math.PI-vspan/2));
 u=((center+(px-.5)*span)%1+1)%1;v=sy+py*vspan;
}
let best=-1,distance=Infinity;
searchRegions.forEach((box,i)=>{if(u<box[0]||u>box[2]||v<box[1]||v>box[3])return;const o=objects[i],score=((u-o.x)/(box[2]-box[0]))**2+((v-o.y)/(box[3]-box[1]))**2;if(score<distance){distance=score;best=i}});
if(best>=0)openObject(best);
else say("Nothing to inspect at that point. Keep exploring the room.");
}
function bindInput(el){
 let drag=null;
 el.addEventListener("pointerdown",e=>{if(e.button!==0||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false};el.setPointerCapture?.(e.pointerId)});
 el.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>6)drag.moved=true;if(drag.moved){yaw-=dx*fov/root.clientWidth;pitch=Math.max(-1.35,Math.min(1.35,pitch+dy*fov/root.clientWidth));draw()}drag.x=e.clientX;drag.y=e.clientY});
 el.addEventListener("pointerup",e=>{if(!drag||drag.id!==e.pointerId)return;const isClick=!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<=6;drag=null;if(isClick)searchAt(e.clientX,e.clientY)});
 for(const name of ["pointercancel","lostpointercapture"])el.addEventListener(name,()=>drag=null);
 el.addEventListener("wheel",e=>{e.preventDefault();fov=Math.max(.48,Math.min(2.1,fov+Math.sign(e.deltaY)*.12));draw()},{passive:false});
 el.addEventListener("keydown",e=>{let used=true;switch(e.key){case"ArrowLeft":yaw-=.12;break;case"ArrowRight":yaw+=.12;break;case"ArrowUp":pitch=Math.min(1.35,pitch+.12);break;case"ArrowDown":pitch=Math.max(-1.35,pitch-.12);break;case"+":case"=":fov=Math.max(.48,fov-.12);break;case"-":fov=Math.min(2.1,fov+.12);break;default:used=false}if(used){e.preventDefault();draw()}});
}
bindInput(canvas);const observer=new ResizeObserver(()=>draw());observer.observe(root);buttons.forEach(b=>b.hidden=true);update();
im.onload=()=>{if(!alive)return;try{initGL()}catch(e){initFlat()}ready=true;load.hidden=true;draw()};
im.onerror=()=>{if(!alive)return;load.textContent="The workshop panorama could not load. Use the accessible object list to continue, or ask your teacher to check the image upload.";say("Panorama image unavailable. Other investigation stages remain available.","bad")};
im.src=new URL("workshop-360.jpg",document.baseURI).href;
if(caseState()[0])say("This case file is complete. You can review your evidence or continue.","good");
let nav=node("div");nav.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";c.append(nav);let next=makeButton(nav,caseState()[0]?"NEXT: EXAMINE SANTA’S PHONE →":"Skip to Santa’s phone →",()=>goCase(1));next.className="mission-next";bindMissionAdvance(next,0,"NEXT: EXAMINE SANTA’S PHONE →","Skip to Santa’s phone →");if(caseState()[0]){notice.replaceChildren();makeButton(notice,"NEXT: EXAMINE SANTA’S PHONE →",()=>advanceMission(0),"ncollect")}makeButton(nav,"Read briefing aloud",()=>speak("Santa is missing. Search the workshop and secure digital evidence. Inspect objects before collecting them."));makeButton(nav,"Evidence notebook",()=>{alert(([...picked].map(i=>objects[i].name+": "+objects[i].detail).join("\n\n")||"Evidence bag is empty.")+(state.cctvNote?"\n\nCCTV observation: "+state.cctvNote.time+" UTC — "+state.cctvNote.text:""))});return ()=>{alive=false;observer.disconnect();if(gl){gl.getExtension("WEBGL_lose_context")?.loseContext()}c.classList.remove("north-active")};
}
render=function(){if(dispose){dispose();dispose=null}previous();if(caseIndex===0)dispose=startScene()};
})();