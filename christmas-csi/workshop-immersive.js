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
`;document.head.append(css);
function node(tag,cl,html){let n=document.createElement(tag);if(cl)n.className=cl;if(html!==undefined)n.innerHTML=html;return n}
function makeButton(parent,label,action,cl){let b=node("button",cl);b.type="button";b.textContent=label;b.onclick=action;parent.append(b);return b}
function startScene(){
const c=$("challenge");c.classList.add("north-active");c.replaceChildren();const root=node("div");root.id="northScene";c.append(root);
const canvas=node("canvas");canvas.tabIndex=0;canvas.setAttribute("aria-label","Interactive panoramic workshop. Drag to look around, or use arrow keys to turn, plus and minus to zoom.");root.append(canvas);
const spots=node("div","nspots");root.append(spots);
const hud=node("div","nhud");root.append(hud);
const header=node("div","nheader");hud.append(header);
header.append(node("div","nplate nbrand","❄ CSI: <strong>NORTH POLE</strong>"),node("div","nplate ntitle","<b>Crime Scene – Santa’s Workshop</b><small>Santa is missing. Explore the room, inspect objects and secure digital evidence.</small>"));
const count=node("div","nplate ncounter","Evidence collected<strong>0</strong>");header.append(count);
const brief=node("details","nplate nbrief","<summary>▤ Investigation briefing</summary><p><span>01</span> Search the workshop.</p><p><span>02</span> Inspect objects without altering them.</p><p><span>03</span> Collect devices that may hold digital evidence.</p><p><span>04</span> Submit your evidence bag for review.</p>");brief.open=true;hud.append(brief);
const zoom=node("div","nzoom");hud.append(zoom);
const notice=node("div","nplate nnotice","⤧ Drag to look around · scroll to zoom");hud.append(notice);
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
function openObject(i){selected=i;if(!state.seen.includes(i)){state.seen.push(i);store()}let o=objects[i];inspect.hidden=false;inspect.replaceChildren();let h=node("h3");h.textContent=o.icon+" "+o.name;let p=node("p");p.textContent=o.detail;inspect.append(h,p);let a=node("div","nactions");inspect.append(a);makeButton(a,picked.has(i)?"Remove from bag":"+ Collect",()=>{if(picked.has(i))picked.delete(i);else picked.add(i);store();update();inspect.hidden=true;say(picked.has(i)?"Evidence bag updated: "+o.name:"Removed: "+o.name)},"ncollect");makeButton(a,"× Leave",()=>{inspect.hidden=true;selected=-1},"nleave")}
const buttons=objects.map((o,i)=>{let b=node("button","nspot");b.type="button";b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>';b.setAttribute("aria-label","Inspect "+o.name);b.onclick=()=>openObject(i);spots.append(b);return b});
makeButton(actions,"Inspect",()=>{if(selected>=0)openObject(selected);else say("Click a glowing magnifying glass to inspect an object.")});
makeButton(actions,"+ Collect",()=>{if(selected<0){say("Inspect an object first.");return}picked.add(selected);store();update();inspect.hidden=true;say("Evidence bag updated: "+objects[selected].name)},"ncollect");
makeButton(actions,"× Leave",()=>{inspect.hidden=true;selected=-1},"nleave");
makeButton(actions,"Hint",()=>{state.hint=true;store();say("Look for objects that can store, record or transmit digital information. Do not switch on or connect devices.")});
makeButton(actions,"Submit bag",submit,"ncollect");
makeButton(actions,"Next / skip",()=>goCase(1));
makeButton(zoom,"+",()=>{fov=Math.max(.48,fov-.18);draw()}).setAttribute("aria-label","Zoom in");
makeButton(zoom,"−",()=>{fov=Math.min(2.1,fov+.18);draw()}).setAttribute("aria-label","Zoom out");
makeButton(zoom,"⛶",()=>{if(document.fullscreenElement)document.exitFullscreen?.();else root.requestFullscreen?.().catch(()=>say("Fullscreen is unavailable on this device."))}).setAttribute("aria-label","Fullscreen");
makeButton(zoom,"↺",()=>{yaw=0;pitch=-.12;fov=108*Math.PI/180;draw()}).setAttribute("aria-label","Reset view");
makeButton(zoom,"☰",()=>{list.hidden=!list.hidden;if(!list.hidden){list.replaceChildren(node("h3",null,"Accessible object list"));objects.forEach((o,i)=>makeButton(list,o.name,()=>{list.hidden=true;openObject(i)}));makeButton(list,"Close",()=>list.hidden=true)}}).setAttribute("aria-label","Accessible object list");
function submit(){if(caseState()[0]){say("Crime scene already completed. No extra points awarded.","good");return}state.attempts++;let correct=[...picked].filter(i=>objects[i].digital).length,wrong=picked.size-correct;if(correct!==objects.filter(o=>o.digital).length||wrong){store();say("Evidence review: "+(wrong?"Some items do not contain identifiable digital evidence. ":"")+(correct<5?"There are still digital devices to find.":"")+" Review your bag, then submit again.","bad");return}let pts=state.hint?25:state.attempts===1?100:state.attempts===2?75:50;caseState()[0]=true;S.done[0]=Math.max(S.done[0]||0,pts);store();$("score").textContent=S.id+" • "+total()+" points";$("progress").value=Object.keys(caseState()).length;say("Evidence verified! +"+pts+" points. Open Santa’s phone investigation next.","good");notice.textContent="CASE FILE 01 COMPLETE — evidence secured";for(let i=0;i<24;i++){let q=node("span");q.textContent="✦";q.style.cssText="position:absolute;pointer-events:none;z-index:8;color:#ffe36a;left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;font-size:24px";root.append(q);setTimeout(()=>q.remove(),900)}}
function initGL(){
gl=canvas.getContext("webgl",{alpha:false,antialias:true});if(!gl)throw Error("WebGL unavailable");
const v="attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}";
const f="precision mediump float;uniform vec2 size;uniform float yaw,pitch,fov;uniform sampler2D pano;void main(){vec2 p=2.*gl_FragCoord.xy/size-1.;float t=tan(fov*.5);vec3 d=normalize(vec3(p.x*t,p.y*t*size.y/size.x,1.));float fw=cos(pitch)*d.z-sin(pitch)*d.y;float y=sin(pitch)*d.z+cos(pitch)*d.y;float x=cos(yaw)*d.x+sin(yaw)*fw;float z=-sin(yaw)*d.x+cos(yaw)*fw;vec2 uv=vec2(fract(atan(x,z)/6.2831853+.5),.5-asin(clamp(y,-1.,1.))/3.14159265);gl_FragColor=texture2D(pano,uv);}";
function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,v));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,f));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("Viewer shader link failed");gl.useProgram(program);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);let a=gl.getAttribLocation(program,"pos");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);uniforms=Object.fromEntries(["size","yaw","pitch","fov"].map(n=>[n,gl.getUniformLocation(program,n)]));
}
let fallback=null;
function initFlat(){mode="flat";canvas.style.visibility="hidden";fallback=node("canvas","nflat");fallback.tabIndex=0;fallback.setAttribute("aria-label","Panoramic compatibility view");root.insertBefore(fallback,spots);ctx=fallback.getContext("2d");bindInput(fallback);notice.textContent="Compatibility view · drag around the panorama";}
function draw(){if(!alive||!ready)return;let w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;let d=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*d),ch=Math.round(h*d),t=Math.tan(fov/2);
if(mode==="sphere"){if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}gl.viewport(0,0,cw,ch);gl.uniform2f(uniforms.size,cw,ch);gl.uniform1f(uniforms.yaw,yaw);gl.uniform1f(uniforms.pitch,pitch);gl.uniform1f(uniforms.fov,fov);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
else{if(fallback.width!==cw||fallback.height!==ch){fallback.width=cw;fallback.height=ch}let span=fov/(2*Math.PI),vspan=Math.min(1,span*2*h/w),center=((yaw/(2*Math.PI)+.5)%1+1)%1,cy=.5-pitch/Math.PI;let sy=Math.max(0,Math.min(1-vspan,cy-vspan/2));for(let k=-1;k<=1;k++){let dx=(k-center+span/2)/span*cw;ctx.drawImage(im,0,sy*im.height,im.width,vspan*im.height,dx,0,cw/span,ch)}}
objects.forEach((o,i)=>{let a=(o.x-.5)*2*Math.PI,b=(.5-o.y)*Math.PI,wx=Math.sin(a)*Math.cos(b),wy=Math.sin(b),wz=Math.cos(a)*Math.cos(b),rx=Math.cos(yaw)*wx-Math.sin(yaw)*wz,fw=Math.sin(yaw)*wx+Math.cos(yaw)*wz,ry=Math.cos(pitch)*wy-Math.sin(pitch)*fw,rz=Math.sin(pitch)*wy+Math.cos(pitch)*fw;let px,py,visible;if(mode==="sphere"){px=.5+.5*rx/(rz*t);py=.5-.5*ry/(rz*t*h/w);visible=rz>0}else{let span=fov/(2*Math.PI),vspan=Math.min(1,span*2*h/w),center=((yaw/(2*Math.PI)+.5)%1+1)%1,sy=Math.max(0,Math.min(1-vspan,.5-pitch/Math.PI-vspan/2));let off=((o.x-center+.5)%1+1)%1-.5;px=.5+off/span;py=(o.y-sy)/vspan;visible=true}let n=buttons[i];n.hidden=!(visible&&px>.025&&px<.975&&py>.025&&py<.975);if(!n.hidden){n.style.left=px*100+"%";n.style.top=py*100+"%"}})}
function bindInput(el){let drag=null;el.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY};el.setPointerCapture?.(e.pointerId)});el.addEventListener("pointermove",e=>{if(!drag)return;yaw-=(e.clientX-drag.x)*fov/root.clientWidth;pitch=Math.max(-1.35,Math.min(1.35,pitch+(e.clientY-drag.y)*fov/root.clientWidth));drag={x:e.clientX,y:e.clientY};draw()});for(let name of ["pointerup","pointercancel","lostpointercapture"])el.addEventListener(name,()=>drag=null);el.addEventListener("wheel",e=>{e.preventDefault();fov=Math.max(.48,Math.min(2.1,fov+Math.sign(e.deltaY)*.12));draw()},{passive:false});el.addEventListener("keydown",e=>{let used=true;switch(e.key){case"ArrowLeft":yaw-=.12;break;case"ArrowRight":yaw+=.12;break;case"ArrowUp":pitch=Math.min(1.35,pitch+.12);break;case"ArrowDown":pitch=Math.max(-1.35,pitch-.12);break;case"+":case"=":fov=Math.max(.48,fov-.12);break;case"-":fov=Math.min(2.1,fov+.12);break;default:used=false}if(used){e.preventDefault();draw()}})}
bindInput(canvas);const observer=new ResizeObserver(()=>draw());observer.observe(root);buttons.forEach(b=>b.hidden=true);update();
im.onload=()=>{if(!alive)return;try{initGL()}catch(e){initFlat()}ready=true;load.hidden=true;draw()};
im.onerror=()=>{if(!alive)return;load.textContent="The workshop panorama could not load. Use the accessible object list to continue, or ask your teacher to check the image upload.";say("Panorama image unavailable. Other investigation stages remain available.","bad")};
im.src=new URL("workshop-360.jpg",document.baseURI).href;
if(caseState()[0])say("This case file is complete. You can review your evidence or continue.","good");
let nav=node("div");nav.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";c.append(nav);makeButton(nav,"Next: Santa’s phone",()=>goCase(1));makeButton(nav,"Read briefing aloud",()=>speak("Santa is missing. Search the workshop and secure digital evidence. Inspect objects before collecting them."));makeButton(nav,"Evidence notebook",()=>{alert([...picked].map(i=>objects[i].name+": "+objects[i].detail).join("\n\n")||"Evidence bag is empty.")});return ()=>{alive=false;observer.disconnect();if(gl){gl.getExtension("WEBGL_lose_context")?.loseContext()}c.classList.remove("north-active")};
}
render=function(){if(dispose){dispose();dispose=null}previous();if(caseIndex===0)dispose=startScene()};
})();