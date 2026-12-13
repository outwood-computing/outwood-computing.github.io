(()=>{
const prior=render;
const thumb="data:image/webp;base64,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";
const style=document.createElement("style");style.textContent=
`
.meta-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(260px,1fr);gap:18px;align-items:start}
.meta-lab,.meta-task{background:#102638;border:1px solid #4b6b80;border-radius:12px;padding:14px;min-width:0}
.meta-task h3,.meta-lab h3{color:#ffdf98;margin:4px 0 12px}
.meta-brief{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.meta-fact{background:#1b384a;border:1px solid #537589;border-radius:8px;padding:10px;flex:1;min-width:150px;font-size:13px}
.meta-fact strong{display:block;color:#ffdf98;font-size:17px;margin-bottom:4px}
.meta-gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#challenge .meta-card{display:block;width:100%;background:#1e3b4b;color:white;border:1px solid #54798d;border-radius:7px;padding:6px;margin:0;text-align:left;font-size:12px}
#challenge .meta-card.active{border:2px solid #ffdb83}
.meta-picture{display:block;aspect-ratio:4/3;width:100%;background-size:300% 100%;background-repeat:no-repeat;border-radius:5px;margin-bottom:5px}
.meta-large{margin:12px 0;max-width:520px}
.meta-props{display:grid;grid-template-columns:1fr 1.2fr;border:1px solid #587689;border-radius:7px;overflow:hidden;font-size:13px}
.meta-props span{padding:9px;border-bottom:1px solid #385568}
.meta-props span:nth-child(odd){background:#1c3a4c;color:#c0d8e5}
.meta-props span:nth-child(even){background:#122838;font-weight:650;color:#fff}
.meta-task p{font-size:14px;line-height:1.4;margin:8px 0}
.meta-task label{display:block;font-size:14px;font-weight:650;margin:12px 0 5px}
.meta-task select{width:100%;background:#f5f9fc;color:#203848;padding:9px;font-size:14px}
.meta-task button{margin:6px 4px 0 0}
.meta-task [hidden]{display:none!important}
.meta-feedback{font-weight:bold;min-height:1.5em}
.meta-progress{color:#c5e7f7;font-size:13px;margin-top:8px}
@media(max-width:850px){.meta-layout{grid-template-columns:1fr}}
`;document.head.append(style);
const photos=[
{name:"Workshop.jpg",time:"17:55",device:"EL-02",location:"Workshop",desc:"Inside the Christmas workshop"},
{name:"Mountain.jpg",time:"18:42",device:"GG-01",location:"North Cave",desc:"Snowy mountain valley near North Cave"},
{name:"Tree.jpg",time:"16:30",device:"EL-02",location:"Village square",desc:"Christmas tree in the snow"}
];
function e(tag,cl,t){const a=document.createElement(tag);if(cl)a.className=cl;if(t!==undefined)a.textContent=t;return a}
function b(parent,t,fn,cl){const x=e("button",cl,t);x.type="button";x.onclick=fn;parent.append(x);return x}
function metadata(){
 const c=$("challenge"),nav=c.querySelector(".casebar");c.replaceChildren();if(nav)c.append(nav);const state=caseState(),p=S.metadataV1||(S.metadataV1={seen:[],selected:"",location:"",device:"",hint:false,attempts:0});
 const persist=()=>localStorage.setItem(key,JSON.stringify(S));
 c.append(e("p","case-tag","CLASSIFIED · CASE FILE 04"),e("h2",null,"Inspect photo metadata"),e("p",null,"Find a clue to where Santa may have been taken."));
 const facts=e("div","meta-brief");c.append(facts);for(const [t,d] of [["18:20 UTC","Santa’s phone disconnected."],["EL-02","Known workshop camera."],["Your mission","Find a later photo from a different device."]]){const f=e("div","meta-fact");f.append(e("strong",null,t),e("span",null,d));facts.append(f)}
 const layout=e("div","meta-layout"),lab=e("div","meta-lab"),side=e("div","meta-task");c.append(layout);layout.append(lab,side);
 lab.append(e("h3",null,"1. Open all three photos"));const gallery=e("div","meta-gallery"),viewer=e("div"),progress=e("p","meta-progress");lab.append(gallery,progress,viewer);
 side.append(e("h3",null,"2. Collect your clue"),e("p",null,"Metadata is information stored with a photo: when it was taken, where, and which device took it."),e("p",null,"Find the photo taken after 18:20 by a device other than EL-02."));
 const form=e("div");side.append(form);const note=e("p","meta-feedback");note.setAttribute("aria-live","polite");
 function field(title,key,options){const l=e("label",null,title),x=e("select");for(const t of ["Choose an answer",...options]){const o=e("option",null,t);o.value=t==="Choose an answer"?"":t;x.append(o)}x.value=p[key]||"";x.disabled=!!state[3];x.onchange=()=>{p[key]=x.value;persist();refresh()};l.append(x);form.append(l);return x}
 field("Which photo is useful?","selected",photos.map(x=>x.name));
 field("Where was it taken?","location",["Workshop","Village square","North Cave"]);
 field("Which device took it?","device",["EL-02","GG-01","PX-04"]);
 const submit=b(form,"Submit photo evidence",()=>{if(state[3]||p.seen.length!==3||!p.selected||!p.location||!p.device)return;p.attempts++;if(p.selected!=="Mountain.jpg"||p.location!=="North Cave"||p.device!=="GG-01"){recordCaseFailure(3);note.className="meta-feedback bad";note.textContent=p.selected!=="Mountain.jpg"?"Check the capture time and device ID.":p.location!=="North Cave"?"Read the location field on your chosen photo.":"Read the camera device ID on your chosen photo.";return}const pts=p.hint?25:p.attempts===1?100:p.attempts===2?75:50;state[3]=true;S.done[3]=pts;p.verified={photo:p.selected,time:"18:42",location:p.location,device:p.device};save();$("score").textContent=S.id+" • "+total()+" points • "+Object.keys(state).length+"/8 case files";$("progress").value=Object.keys(state).length;note.className="meta-feedback good";note.textContent="Evidence verified! +"+pts+" points.";refresh();refreshMissionGates()},"mission-next");
 b(side,"Help me",()=>{if(!state[3]){p.hint=true;persist()}note.textContent="18:42 is later than 18:20. Compare the photo's device ID with EL-02."});b(side,"Read instructions aloud",()=>speak("Open all three photos. Find the photo taken after eighteen twenty by a device other than E L zero two. Record its location and device ID."));side.append(note);
 const takeaway=e("div","meta-fact");side.append(takeaway);takeaway.hidden=true;
 const route=e("div","mission-route");c.append(route);b(route,"← Santa’s computer",()=>goCase(2));route.append(e("strong",null,"Next: Track the vehicle"));bindMissionAdvance(b(route,"",()=>{},"mission-next"),3,"NEXT: TRACK THE VEHICLE →","Skip to vehicle tracking →");
 let active=-1;
 function image(i){const d=e("div","meta-picture");d.style.backgroundImage='url("csi-metadata-photos.webp"),url("'+thumb+'")';d.style.backgroundPosition=(i*50)+"% 50%";d.setAttribute("role","img");d.setAttribute("aria-label",photos[i].desc);return d}
 function draw(){gallery.replaceChildren();photos.forEach((ph,i)=>{const card=b(gallery,"",()=>{active=i;if(!p.seen.includes(i)){p.seen.push(i);persist()}draw();refresh()},"meta-card"+(active===i?" active":""));card.append(image(i),e("strong",null,ph.name),e("div",null,p.seen.includes(i)?"✓ Inspected":"Open properties"))});viewer.replaceChildren();if(active<0){viewer.append(e("p",null,"Choose a photo above to view its properties."));return}const ph=photos[active],large=image(active);large.classList.add("meta-large");viewer.append(large,e("h3",null,"Photo properties"));const props=e("div","meta-props");for(const [k,v] of [["File",ph.name],["Capture date","23 December"],["Capture time",ph.time+" UTC"],["Device ID",ph.device],["GPS location (fictional)",ph.location]])props.append(e("span",null,k),e("span",null,v));viewer.append(props)}
 function refresh(){progress.textContent=p.seen.length+" / 3 photos inspected";form.hidden=p.seen.length!==3&&!state[3];submit.disabled=p.seen.length!==3||!p.selected||!p.location||!p.device||!!state[3];if(state[3]){submit.textContent="EVIDENCE VERIFIED";form.querySelectorAll("select").forEach(x=>x.disabled=true);takeaway.hidden=false;takeaway.replaceChildren(e("strong",null,"Clue added to the case"),e("p",null,"18:42 · North Cave · GG-01"),e("p",null,"Next: check whether tracker TR-07 stopped at the same location. Then reconstruct the timeline."),e("p",null,"Metadata supports a lead. It does not prove who took the photo or that Santa is there."))}}
 draw();refresh();
}
render=function(){prior();if(caseIndex===3)metadata()};
})();