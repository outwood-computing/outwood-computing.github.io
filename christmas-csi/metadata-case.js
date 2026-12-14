(()=>{
const prior=render;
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
.meta-picture{display:block;aspect-ratio:3/2;width:100%;background-size:300% 300%;background-repeat:no-repeat;border-radius:5px;margin-bottom:5px}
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
{name:"Workshop.jpg",time:"17:55",device:"EL-02",location:"Workshop",desc:"Santa wearing his red, white-trimmed hat and reading a delivery list in the workshop."},
{name:"Mountain.jpg",time:"18:42",device:"GG-01",location:"North Cave",desc:"A dark green van parked near a snowy cave entrance. A red, white-trimmed Santa-style hat lies in the snow. Footprints lead towards the cave."},
{name:"Tree.jpg",time:"16:30",device:"EL-02",location:"Village square",desc:"Elves celebrating around the decorated village Christmas tree. No van or abandoned hat is visible."}
];
function e(tag,cl,t){const a=document.createElement(tag);if(cl)a.className=cl;if(t!==undefined)a.textContent=t;return a}
function b(parent,t,fn,cl){const x=e("button",cl,t);x.type="button";x.onclick=fn;parent.append(x);return x}
function metadata(){
 const c=$("challenge"),nav=c.querySelector(".casebar");c.replaceChildren();if(nav)c.append(nav);const state=caseState(),p=S.metadataV1||(S.metadataV1={seen:[],selected:"",location:"",device:"",hint:false,attempts:0});
 const persist=()=>localStorage.setItem(key,JSON.stringify(S));
 c.append(e("p","case-tag","CLASSIFIED · CASE FILE 04"),e("h2",null,"Inspect photo metadata"),e("p",null,"Three photos were recovered from the North Pole’s shared photo archive. Look for visible clues, then use metadata to check when and where they were taken."));
 const facts=e("div","meta-brief");c.append(facts);for(const [t,d] of [["18:20 UTC","Santa’s phone disconnected."],["EL-02","Known workshop camera."],["Your mission","Look for evidence of Santa’s disappearance."]]){const f=e("div","meta-fact");f.append(e("strong",null,t),e("span",null,d));facts.append(f)}
 const layout=e("div","meta-layout"),lab=e("div","meta-lab"),side=e("div","meta-task");c.append(layout);layout.append(lab,side);
 lab.append(e("h3",null,"1. Inspect all three photographs"),e("p",null,"Look at the photo first. Then read its properties."));const gallery=e("div","meta-gallery"),viewer=e("div"),progress=e("p","meta-progress");lab.append(gallery,progress,viewer);
 side.append(e("h3",null,"2. Collect your clue"),e("p",null,"Metadata is information stored with a photo: when it was taken, where, and which device took it."),e("p",null,"Find a photo with a visible clue that was taken after 18:20 by a different device."));
 const form=e("div");side.append(form);const note=e("p","meta-feedback");note.setAttribute("aria-live","polite");
 function field(title,key,options){const l=e("label",null,title),x=e("select");for(const t of ["Choose an answer",...options]){const o=e("option",null,t);o.value=t==="Choose an answer"?"":t;x.append(o)}x.value=p[key]||"";x.disabled=!!state[3];x.onchange=()=>{p[key]=x.value;persist();refresh()};l.append(x);form.append(l);return x}
 field("Which photo is useful?","selected",photos.map(x=>x.name));
 field("What can you actually see?","observation",["Santa checking his delivery list","A van, a red Santa-style hat and footprints near a cave","Elves celebrating beside a Christmas tree"]);
 field("When was it taken? (UTC)","time",["16:30","17:55","18:42"]);
 field("Where was it taken?","location",["Workshop","Village square","North Cave"]);
 field("Which device took it?","device",["EL-02","GG-01","PX-04"]);
 const submit=b(form,"Submit photo evidence",()=>{if(state[3]||p.seen.length!==3||!p.selected||!p.location||!p.device||!p.observation||!p.time)return;p.attempts++;if(p.selected!=="Mountain.jpg"||p.observation!=="A van, a red Santa-style hat and footprints near a cave"||p.time!=="18:42"||p.location!=="North Cave"||p.device!=="GG-01"){recordCaseFailure(3);note.className="meta-feedback bad";note.textContent=p.selected!=="Mountain.jpg"?"Look for a possible clue to Santa in the photo itself, then check when it was taken.":p.observation!=="A van, a red Santa-style hat and footprints near a cave"?"Look closely at the objects and tracks in your chosen photo.":p.time!=="18:42"?"Read the capture time in the photo properties.":p.location!=="North Cave"?"Read the location field on your chosen photo.":"Read the device ID in the photo properties.";return}const pts=p.hint?25:p.attempts===1?100:p.attempts===2?75:50;state[3]=true;S.done[3]=pts;p.verified={photo:p.selected,observation:p.observation,time:p.time,location:p.location,device:p.device};save();$("score").textContent=S.id+" • "+total()+" points • "+Object.keys(state).length+"/8 case files";$("progress").value=Object.keys(state).length;note.className="meta-feedback good";note.textContent="Evidence verified! +"+pts+" points.";refresh();refreshMissionGates()},"mission-next");
 b(side,"Help me",()=>{if(!state[3]){p.hint=true;persist()}note.textContent="Compare Santa’s hat in the workshop photo with the objects in the other photographs. Which clue appears after 18:20?"});b(side,"Read instructions aloud",()=>speak("Open all three photos. Look for a visible clue connected to Santa. Find a photo taken after eighteen twenty by a different device. Record what you see, the time, location and device ID."));side.append(note);
 const takeaway=e("div","meta-fact");side.append(takeaway);takeaway.hidden=true;
 const route=e("div","mission-route");c.append(route);b(route,"← Santa’s computer",()=>goCase(2));route.append(e("strong",null,"Next: Track the vehicle"));bindMissionAdvance(b(route,"",()=>{},"mission-next"),3,"NEXT: TRACK THE VEHICLE →","Skip to vehicle tracking →");
 let active=-1;
 function image(i){return window.csiEvidencePhoto(i,photos[i].desc,"meta-picture")}
 function draw(){gallery.replaceChildren();photos.forEach((ph,i)=>{const card=b(gallery,"",()=>{active=i;if(!p.seen.includes(i)){p.seen.push(i);persist()}draw();refresh()},"meta-card"+(active===i?" active":""));card.append(image(i),e("strong",null,ph.name),e("div",null,p.seen.includes(i)?"✓ Inspected":"Open properties"))});viewer.replaceChildren();if(active<0){viewer.append(e("p",null,"Choose a photo above to view its properties."));return}const ph=photos[active],large=image(active);large.classList.add("meta-large");viewer.append(large);const zoom=b(viewer,"Enlarge photograph",()=>window.csiEnlargePhoto(active,ph.desc));const description=e("details","meta-description");description.append(e("summary",null,"Read photo description"),e("p",null,ph.desc));viewer.append(description,e("h3",null,"Photo properties"));const props=e("div","meta-props");for(const [k,v] of [["File",ph.name],["Capture date","23 December"],["Capture time",ph.time+" UTC"],["Device ID",ph.device],["GPS location (fictional)",ph.location]])props.append(e("span",null,k),e("span",null,v));viewer.append(props)}
 function refresh(){progress.textContent=p.seen.length+" / 3 photos inspected";form.hidden=p.seen.length!==3&&!state[3];submit.disabled=p.seen.length!==3||!p.selected||!p.location||!p.device||!p.observation||!p.time||!!state[3];if(state[3]){submit.textContent="EVIDENCE VERIFIED";form.querySelectorAll("select").forEach(x=>x.disabled=true);takeaway.hidden=false;takeaway.replaceChildren(e("strong",null,"Clue added to the case"),e("p",null,"VISIBLE CLUE: a van, a Santa-style hat and footprints near a cave."),e("p",null,"METADATA: 18:42 · North Cave · GG-01."),e("p",null,"NEXT: check whether tracker TR-07 stopped at North Cave."),e("p",null,"The hat resembles Santa’s, but the photo does not prove that it is his, that Santa is inside, or who took the photograph."))}}
 if(state[3]){Object.assign(p,{selected:"Mountain.jpg",observation:"A van, a red Santa-style hat and footprints near a cave",time:"18:42",location:"North Cave",device:"GG-01"});form.querySelectorAll("select").forEach((x,i)=>x.value=[p.selected,p.observation,p.time,p.location,p.device][i])}draw();refresh();
}
render=function(){prior();if(caseIndex===3)metadata()};
})();