(()=>{
const prior=render;
const css=document.createElement("style");
css.textContent=`
body:has(.forensic-computer) main{max-width:1420px}
#challenge:has(.forensic-computer){padding:clamp(12px,2vw,24px)}
.pc-layout{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(280px,1fr);gap:18px;align-items:start}
.forensic-computer{border:7px solid #35414d;border-bottom:16px solid #283440;border-radius:17px;box-shadow:0 12px 40px #0008;background:#122838;overflow:hidden;color:#202d39;min-width:0}
.pc-top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 13px;background:#122331;color:#edf4f8;font:600 12px system-ui;letter-spacing:.04em}
.pc-desktop{min-height:560px;position:relative;display:flex;flex-direction:column;background:linear-gradient(125deg,#0d203ab0,#0d203a35),url("workshop-360.jpg") center/cover}
.pc-icons{display:flex;gap:10px;flex-wrap:wrap;padding:13px}
#challenge .pc-icon{width:86px;min-height:76px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;color:white;text-shadow:0 2px 5px #000;background:#0b182d5c;border:1px solid #ffffff30;border-radius:7px;margin:0;padding:6px;font:600 12px system-ui}
#challenge .pc-icon:hover{background:#bce6ff30;border-color:#d4f0ff}
.pc-icon span{font-size:30px;line-height:1.1}
.pc-window{margin:0 10px 12px;min-height:425px;background:#f8fafc;border:1px solid #91a7b9;border-radius:9px;overflow:hidden;box-shadow:0 7px 23px #0006}
.pc-titlebar{display:flex;align-items:center;justify-content:space-between;background:#e7eef5;padding:8px 12px;color:#263b4b;font-size:13px;font-weight:bold}
#challenge .pc-titlebar button{border:none;background:transparent;color:#263b4b;font-size:20px;line-height:1;padding:0 8px;margin:0}
.pc-address{padding:8px 12px;border-bottom:1px solid #c9d5df;background:white;font:12px monospace;overflow-wrap:anywhere}
.pc-files{display:grid;grid-template-columns:130px minmax(0,1fr);min-height:380px}
.pc-sidebar{background:#eaf0f6;border-right:1px solid #d3dee8;padding:7px}
#challenge .pc-sidebar button{display:block;text-align:left;width:100%;font-size:12px;padding:8px 5px;background:transparent;border:0;color:#2a4156;margin:2px 0;border-radius:5px}
#challenge .pc-sidebar button.active{background:#c7e0f6;font-weight:800}
.pc-main{padding:12px;overflow:auto;max-height:545px;min-width:0}
.pc-main h3,.pc-main h4{color:#1a3146;margin:4px 0 10px}
.pc-main p{font-size:13px;line-height:1.45;color:#35485b}
.pc-table{width:100%;border-collapse:collapse;font-size:12px}
.pc-table th{background:#e9eff4;color:#435a6b;text-align:left;padding:7px;border-bottom:1px solid #d5e1eb}
.pc-table td{padding:4px;border-bottom:1px solid #e2e9ef;vertical-align:middle}
#challenge .pc-file{border:0;background:transparent;color:#163c5c;text-align:left;font-size:13px;padding:7px 3px;margin:0;display:flex;align-items:center;gap:6px;max-width:100%;overflow-wrap:anywhere}
#challenge .pc-file:hover{background:#dbeaf6}
.pc-file span{font-size:20px;flex-shrink:0}
.pc-file-status{font-size:11px;color:#536c7b}
.pc-taskbar{margin-top:auto;background:#15283beb;color:white;display:flex;justify-content:space-between;gap:12px;padding:11px 13px;font:12px system-ui}
.pc-taskbar b{color:#aee8ff}
.pc-home{margin:auto;padding:20px;color:white;text-align:center;background:#102c42b8;border-radius:12px;max-width:80%}
.pc-home h3{color:white;margin-top:0}
.pc-side{background:#102638;border:1px solid #48687b;border-radius:14px;padding:17px}
.pc-side h3{color:#ffdf98;margin:0 0 10px}
.pc-side p{font-size:14px;line-height:1.5}
.pc-phase{font-size:12px;letter-spacing:.09em;color:#94c9dd;font-weight:bold}
.pc-checks{background:#1b3a4a;padding:12px;border-radius:9px;font-size:13px;line-height:1.65;color:#d0dce5}
.pc-checks .done{color:#a4f8bc}
.pc-preview-meta{font-size:11px;color:#526477;padding:10px;background:#e5edf4;border:1px solid #c6d3df;border-radius:7px;overflow-wrap:anywhere;line-height:1.5}
.pc-preview-content{margin:12px 0;padding:13px;background:white;border:1px solid #d3dee7;border-radius:6px;overflow-wrap:anywhere}
.pc-preview-content pre{white-space:pre-wrap;background:#eef3f8;color:#1e384e;font:12px/1.6 monospace;padding:12px}
#challenge .pc-main button.pc-action{font-size:13px;background:#205f90;color:white;border:1px solid #1a507e;padding:9px 12px;margin:5px 3px}
#challenge .pc-main button.pc-action.collect{background:#13794c;border-color:#0d6940}
.pc-album{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
#challenge .pc-photo-file{display:block;margin:0;padding:5px;width:100%;background:white;color:#233b4d;border:1px solid #d2dee8;border-radius:6px;font-size:11px;font-weight:600;text-align:left;overflow-wrap:anywhere}
.pc-photo-tile{width:100%;aspect-ratio:1;display:block;background-image:url("santa-photo-album.webp");background-size:300% 200%;background-repeat:no-repeat;background-color:#e3e9ed;border-radius:5px}
.pc-photo-large{max-width:360px;margin:0 auto 12px}
.pc-ransom{padding:20px 12px;background:repeating-linear-gradient(0deg,#e5d8be 0 2px,#ede2cd 2px 6px);color:#211c16;border:1px solid #c6b38e;box-shadow:1px 4px 9px #0002;text-align:center;font-family:Georgia,serif}
.pc-ransom .word{display:inline-block;white-space:nowrap;margin:4px 3px}
.pc-ransom .letter{display:inline-block;padding:2px 3px;margin:1px;background:#fdfaf2;color:#151515;font-size:clamp(17px,2vw,28px);font-weight:900;box-shadow:1px 2px 2px #0004}
.pc-receipt{background:#fff;color:#273847;box-shadow:0 3px 10px #0002;border:1px solid #dae1e6;padding:18px;font:13px/1.55 system-ui}
.pc-receipt .merchant{font-weight:900;font-size:20px;color:#234c6a;border-bottom:2px solid #cddde7;padding-bottom:9px;margin-bottom:12px}
.pc-receipt .receipt-total{font-size:18px;font-weight:800;border-top:1px dashed #8295a5;padding-top:10px}
.pc-evidence{background:#1a3948;padding:9px 12px;border-radius:8px;margin:10px 0}
.pc-evidence p{margin:7px 0}
.pc-evidence button{font-size:12px;padding:5px 9px}
.pc-questions{margin-top:13px;border-top:1px solid #49687b;padding-top:10px}
.pc-questions label{font-size:13px;line-height:1.4;margin:9px 0}
.pc-questions select{width:100%;font-size:13px;padding:9px;color:#192d3d;background:#f3f7f9}
.pc-side [hidden]{display:none!important}
.pc-feedback{min-height:30px;font-weight:650}
#challenge .pc-side .mission-next{width:100%;white-space:normal;font-size:16px!important}
#challenge .pc-side button{font-size:13px}
@media(max-width:960px){.pc-layout{grid-template-columns:1fr}.pc-side{order:2}}
@media(max-width:570px){.pc-files{grid-template-columns:1fr}.pc-sidebar{display:flex;flex-wrap:wrap}.pc-sidebar button{width:auto!important}.pc-album{grid-template-columns:repeat(2,minmax(0,1fr))}.pc-table th:nth-child(2),.pc-table td:nth-child(2){display:none}}
`;
css.textContent+=`
.disk-lab{border:1px solid #98afc0;background:#e9f0f5;padding:12px;border-radius:8px;color:#223b50;margin:12px 0}
.disk-lab h4{margin:0 0 8px;font-size:17px}
.disk-chain{font:700 14px monospace;background:#fff;border:1px solid #b7c9d7;padding:10px;border-radius:6px}
.disk-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:10px 0}
#challenge .disk-block{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-height:76px;padding:6px;margin:0;border-radius:5px;font-size:11px;line-height:1.25;text-align:left;color:#263b50;background:#f9fcff;border:1px solid #a5bacb}
#challenge .disk-block.reused{background:#f7dce0;border-color:#bd7780;color:#722c36}
#challenge .disk-block.allocated{background:#d9dfe5;border-color:#9ba9b6;color:#3c4f5f}
#challenge .disk-block.residual{background:#d8efe1;border-color:#79b297}
#challenge .disk-block.blank{background:#f8fafc;color:#5b6b76}
#challenge .disk-block.selected{outline:3px solid #176da0;outline-offset:-3px;box-shadow:0 0 0 2px #b8e1ff}
.disk-block strong{font:800 15px monospace}
.disk-order{min-height:32px;background:white;padding:8px;border:1px solid #b7c9d7;border-radius:5px;font:700 13px monospace;overflow-wrap:anywhere}
.disk-lab label{font-size:13px;font-weight:700;margin:9px 0}
.disk-lab select{width:100%;font-size:13px;padding:8px}
.disk-result{font-weight:bold;min-height:20px}
.disk-result.bad{color:#922b35}.disk-result.good{color:#136138}
.pc-partial{background:#fff2cd;color:#6c4805;padding:10px;border:1px solid #c7a55d;border-radius:6px;font-size:13px}
@media(max-width:520px){.disk-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
`;css.textContent+="\n.pc-main:has(.disk-lab){max-height:none;overflow:visible}\n.disk-lab{padding:12px;background:#eef4f8}\n.disk-lab h4{font-size:20px}\n.disk-lab .disk-lead{font-size:14px;margin:4px 0 10px}\n.disk-step{background:white;border:1px solid #c6d4df;border-radius:8px;padding:10px;margin:10px 0}\n.disk-step-title{display:flex;align-items:center;gap:8px;font-size:15px;color:#123a56}\n.disk-step-number{border-radius:50%;background:#205f90;color:white;display:grid;place-items:center;width:25px;height:25px;flex:0 0 25px;font-weight:800}\n.disk-step p{margin:6px 0;font-size:13px;line-height:1.4}\n.disk-chain{display:flex;gap:7px;align-items:center;flex-wrap:wrap;padding:7px;background:#edf3f8}\n.disk-chain-chip{background:white;border:1px solid #90afc6;border-radius:5px;padding:6px 10px;font-size:17px}\n.disk-chain-chip.chosen{outline:2px solid #176da0}\n.disk-arrow{color:#5c788c}\n.disk-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin:8px 0}\n#challenge .disk-block{min-height:55px;padding:5px;font-size:10px;gap:3px}\n.disk-block strong{font-size:14px}\n.disk-block .disk-pick-number{font-size:10px;font-weight:800;color:#105784}\n.disk-legend{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}\n.disk-key,.disk-example-tile{font-size:11px;border-radius:4px;padding:4px 6px;border:1px solid #a5bacb}\n.disk-key.residual,.disk-example-tile.residual{background:#d8efe1;color:#24513b}\n.disk-key.reused,.disk-example-tile.reused{background:#f7dce0;color:#722c36}\n.disk-key.allocated{background:#d9dfe5;color:#3c4f5f}\n.disk-key.blank{background:#f8fafc;color:#536477}\n.disk-controls{display:flex;flex-wrap:wrap;gap:4px}\n#challenge .disk-controls .pc-action{font-size:12px;padding:8px;margin:4px 0}\n.disk-example{background:#dce9f2;border-radius:6px;padding:8px 10px;font-size:13px;color:#1b405c}\n.disk-example summary{cursor:pointer;font-weight:750}\n.disk-example-row{display:flex;gap:5px;flex-wrap:wrap}\n.disk-example-tile{display:flex;flex-direction:column;gap:4px;padding:8px;min-width:70px}\n.disk-answers{display:grid;gap:5px}\n.disk-lab .disk-answer{display:flex;align-items:center;gap:8px;border:1px solid #c5d3df;border-radius:6px;padding:7px;margin:0;cursor:pointer;font-size:13px}\n.disk-answer input{accent-color:#205f90;width:17px;height:17px;flex-shrink:0}\n.disk-answer span{display:flex;flex-direction:column;gap:2px}\n.disk-answer small{color:#4b6171;font-weight:400}\n.disk-answer:has(input:checked){background:#e3f0fa;border-color:#2b76a8}\n.disk-order{padding:6px;margin-top:5px;min-height:0}\n@media(max-width:1100px){.disk-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:480px){.disk-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}\n";document.head.append(css);
const files=[
{id:"schedule",folder:"Documents",name:"Christmas_delivery_schedule.pdf",type:"PDF document",modified:"23 Dec · 16:50",size:"88 KB",text:"CHRISTMAS EVE DELIVERY SCHEDULE\n24 December\n19:00 Final sleigh inspection\n20:00 Load presents\n21:30 Reindeer harness check\n22:00 Departure\nAll teams: keep the route map in the secure office."},
{id:"inventory",folder:"Documents",name:"Toy_inventory.csv",type:"CSV spreadsheet",modified:"23 Dec · 17:27",size:"12 KB",text:"Toy type, Packed, Remaining\nTrain sets, 600, 0\nTeddy bears, 800, 0\nBuilding blocks, 500, 0\nBooks, 500, 0\nTOTAL, 2400, 0"},
{id:"letterMrs",folder:"Documents",name:"Christmas_dinner.txt",type:"Text document",modified:"22 Dec · 14:10",size:"1 KB",text:"Dinner with Mrs Claus at 19:00 on 23 December.\nRemember: scarf, gloves, hot chocolate, and absolutely no more checking the toy list at dinner!"},
{id:"log",folder:"System logs",name:"workshop_activity.log",type:"System log",modified:"23 Dec · 18:20",size:"4 KB",text:"WORKSHOP SYSTEM ACTIVITY — 23 DECEMBER UTC\n18:00  LOGIN        account=SANTA  status=success\n18:12  FILE_EXPORT  account=SANTA  file=delivery_map.pdf\n18:20  DEVICE_EVENT  device=Santa_phone  status=disconnected\n\nAccount records show which account was used, not who physically used it."},
{id:"market",folder:"Pictures",name:"Christmas_market.jpg",type:"JPEG image",modified:"10 Dec · 18:35",size:"2.4 MB",photo:0,desc:"Santa and the Grinch smiling together at the Christmas market.",captured:"10 December · 18:35 UTC",device:"EL-02"},
{id:"cocoa",folder:"Pictures",name:"Cocoa_with_Mrs_Claus.jpg",type:"JPEG image",modified:"21 Dec · 19:10",size:"1.8 MB",photo:1,desc:"Santa and Mrs Claus enjoying hot chocolate.",captured:"21 December · 19:10 UTC",device:"SANTA"},
{id:"calves",folder:"Pictures",name:"Reindeer_nursery.jpg",type:"JPEG image",modified:"23 Dec · 16:56",size:"2.1 MB",photo:2,desc:"Two young reindeer in the snowy stable.",captured:"23 December · 16:56 UTC",device:"EL-02"},
{id:"elves",folder:"Pictures",name:"Wrapping_team.jpg",type:"JPEG image",modified:"23 Dec · 16:45",size:"2.8 MB",photo:3,desc:"The elves wrapping presents in the workshop.",captured:"23 December · 16:45 UTC",device:"EL-02"},
{id:"sleigh",folder:"Pictures",name:"Sleigh_open_day.jpg",type:"JPEG image",modified:"14 Dec · 12:20",size:"2.6 MB",photo:4,desc:"Santa shaking hands with the Grinch beside the sleigh.",captured:"14 December · 12:20 UTC",device:"EL-02"},
{id:"village",folder:"Pictures",name:"North_Pole_lights.jpg",type:"JPEG image",modified:"22 Dec · 20:18",size:"3.1 MB",photo:5,desc:"The Christmas tree and Northern Lights in the village square.",captured:"22 December · 20:18 UTC",device:"SANTA"},
{id:"tracker",folder:"Recycle Bin",name:"route_backup.txt",type:"Text document",modified:"23 Dec · 18:12",deleted:"23 Dec · 18:13",original:"Documents / Vehicle tracking",size:"2 KB",text:"NORTH POLE VEHICLE TRACKING — ROUTE BACKUP\nBackup date: 23 December, 18:12 UTC\nVehicle: Workshop transport van\nTracker ID: TR-07\nStatus at backup: active\nTracking service: North Pole Fleet\nUse the tracker ID to query later location records.\n\nThis backup identifies the tracker. It does not establish who was driving or where Santa is now."},
{id:"angry",folder:"Recycle Bin",name:"scan_0047.png",type:"PNG image",modified:"23 Dec · 15:45",deleted:"23 Dec · 15:51",original:"Pictures / Scans",size:"820 KB",letter:"YOU HAVE RUINED EVERYTHING. CHRISTMAS SHOULD BE CANCELLED. YOU WILL REGRET THIS.",desc:"Scanned anonymous letter made from cut-out newspaper lettering. No signature. No verified sender."},
{id:"order1",folder:"Recycle Bin",name:"Order_10472.pdf",type:"PDF receipt",modified:"20 Dec · 11:15",deleted:"23 Dec · 14:05",original:"Downloads",size:"54 KB",merchant:"North Pole Online",order:"NP-10472",date:"20 December · 11:15 UTC",receipt:[["Red woollen socks","2","£12.00"],["Gingerbread gift tin","1","£8.50"],["Gift wrap","1","£3.00"]],total:"£23.50",delivery:"Delivered to Santa’s workshop on 22 December."},
{id:"order2",folder:"Recycle Bin",name:"Order_10518.pdf",type:"PDF receipt",modified:"22 Dec · 13:20",deleted:"23 Dec · 14:07",original:"Downloads",size:"61 KB",merchant:"Festive Finds",order:"FF-10518",date:"22 December · 13:20 UTC",receipt:[["Snowflake mug","1","£9.99"],["Reindeer treats","2","£7.00"],["Christmas ribbon","1","£4.50"]],total:"£21.49",delivery:"Delivered to the workshop reception on 23 December."}
];
// Simplified sector image: one shared disk map and a surviving forensic file record.
const diskChains={tracker:[3,17,8],angry:[12,5,21],order1:[2,15,10],order2:[6,19,14]};
const overwritten=new Set([19,23]);
const allocated=new Set([4,9,13,18,24]);
const residual=new Set([1,2,3,5,6,8,10,12,14,15,17,21,22]);
function diskStatus(n){return overwritten.has(n)?"reused":allocated.has(n)?"allocated":residual.has(n)?"residual":"blank"}
const folders=[["Documents","📁"],["Pictures","🖼"],["System logs","📋"],["Recycle Bin","🗑"],["Recovered copies","📂"]];
const questions=[
{key:"letter",q:"What does the anonymous angry letter establish?",opts:[["","Choose an interpretation"],["lead","It is a possible lead, but the sender and connection to the disappearance are unverified."],["guilty","It proves the Grinch kidnapped Santa."],["ignore","It must be ignored because it was deleted."]],answer:"lead"},
{key:"photo",q:"What do the two older photos of Santa and the Grinch show?",opts:[["","Choose an interpretation"],["guilty","They prove the Grinch was there when Santa disappeared."],["context","They show previous contact, not what happened on 23 December."],["innocent","They prove the Grinch could not be involved."]],answer:"context"},
{key:"receipts",q:"How should you treat the two shopping receipts?",opts:[["","Choose an interpretation"],["relevant","They prove the purchases were used in the disappearance."],["irrelevant","The available receipt information has no established link to the case; missing data is unknown."],["erase","Delete them again from the original computer."]],answer:"irrelevant"},
{key:"account",q:"What does the 18:12 delivery map export prove?",opts:[["","Choose an interpretation"],["person","Santa personally exported the map."],["account","The SANTA account exported it; the person using it is not established."],["unknown","The Grinch definitely exported the map."]],answer:"account"}
];
function el(tag,cls,txt){const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a}
function button(parent,label,fn,cls){const b=el("button",cls,label);b.type="button";b.onclick=fn;parent.append(b);return b}
function computer(){
const c=$("challenge"),cases=caseState();const nav=c.querySelector(".casebar");c.replaceChildren();if(nav)c.append(nav);
c.append(el("p","case-tag","CLASSIFIED · CASE FILE 03"),el("h2",null,"Investigate Santa’s computer"),el("p",null,"Examine a forensic copy of Santa’s laptop. Recover deleted files, search his folders and decide which information could genuinely help the investigation."));
const p=S.computerCaseV1||(S.computerCaseV1={seen:[],visited:[],recovered:[],selected:[],answers:{},phase:"review",attempts:0,hint:false});
for(const k of ["seen","visited","recovered","selected"])if(!Array.isArray(p[k]))p[k]=[];
p.answers=p.answers||{};p.diskRecovery=p.diskRecovery||{};if(!cases[2]&&!p.diskVersion){p.diskVersion=1;p.recovered=[];p.seen=p.seen.filter(id=>!files.find(f=>f.id===id)?.deleted);p.selected=[];p.phase="review";persistLegacy()}function persistLegacy(){localStorage.setItem(key,JSON.stringify(S))}
let folder=null,opened=null,sourceFolder=null;
const persist=()=>localStorage.setItem(key,JSON.stringify(S));
const allDeleted=files.filter(f=>f.deleted);
const allReviewed=()=>files.every(f=>p.seen.includes(f.id))&&allDeleted.every(f=>p.recovered.includes(f.id));
const collectMode=()=>p.phase==="collect";
const locked=()=>!!cases[2];
const layout=el("div","pc-layout"),pc=el("div","forensic-computer"),side=el("div","pc-side");c.append(layout);layout.append(pc,side);
const top=el("div","pc-top");top.append(el("span",null,"NORTH POLE FORENSIC WORKSTATION"),el("span",null,"READ-ONLY IMAGE · 23 DEC · UTC"));pc.append(top);
const desktop=el("div","pc-desktop"),icons=el("div","pc-icons"),win=el("div","pc-window"),home=el("div","pc-home"),taskbar=el("div","pc-taskbar");pc.append(desktop);desktop.append(icons,home,win,taskbar);
home.append(el("h3",null,"Santa’s laptop"),el("p",null,"Double-clicking is not required. Select a desktop folder to open it."));
taskbar.append(el("b",null,"▦  Santa’s desktop"),el("span",null,"18:20 · 23/12 · Forensic copy"));
const titlebar=el("div","pc-titlebar"),windowTitle=el("span"),addr=el("div","pc-address"),body=el("div","pc-files"),sidebar=el("div","pc-sidebar"),main=el("div","pc-main");win.append(titlebar,addr,body);body.append(sidebar,main);titlebar.append(windowTitle);button(titlebar,"×",()=>{folder=null;opened=null;renderWindow()},"");win.hidden=true;
for(const [name,icon] of folders){let b=button(icons,"",()=>openFolder(name),"pc-icon");b.append(el("span",null,icon),document.createTextNode(name));button(sidebar,icon+" "+name,()=>openFolder(name))}
const phase=el("p","pc-phase"),head=el("h3"),instruction=el("p"),check=el("div","pc-checks"),feedback=el("p","pc-feedback");feedback.setAttribute("aria-live","polite");side.append(phase,head,instruction,check);
const begin=button(side,"ALL FILES REVIEWED — COLLECT EVIDENCE →",()=>{if(!allReviewed())return;p.phase="collect";persist();opened=null;openFolder("Documents");say("Reopen the files. Add two strong digital clues to your evidence bag.");},"mission-next");
const bag=el("div","pc-evidence"),qbox=el("div","pc-questions");side.append(bag,qbox,feedback);
const submit=button(side,"SUBMIT COMPUTER EVIDENCE",submitCase,"mission-next");
button(side,"Help me",()=>{if(!locked()){p.hint=true;persist()}say(collectMode()?"Look for the system log showing the map export and a recovered file identifying the vehicle tracker. Treat uncertain leads separately.":"Open each folder, including the Recycle Bin. Recover deleted files to the working copy before opening them. You can use the review checklist to see what remains.");});
button(side,"Read instructions aloud",()=>speak(instruction.textContent));
const notes=el("details","pc-evidence");notes.append(el("summary",null,"Computer evidence notebook"));const noteBody=el("div");notes.append(noteBody);side.append(notes);
const route=el("div","mission-route");c.append(route);button(route,"← Santa’s phone",()=>goCase(1));route.append(el("strong",null,"Next case: Photograph metadata"));const next=button(route,"",()=>{},"mission-next");bindMissionAdvance(next,2,"NEXT: ANALYSE PHOTOGRAPH METADATA →","Skip to photograph metadata →");
function say(t,cl=""){feedback.textContent=t;feedback.className="pc-feedback "+cl}
function openFolder(name){folder=name;opened=null;sourceFolder=name;if(!p.visited.includes(name)){p.visited.push(name);persist()}renderWindow();update()}
function photo(f,large=false){const d=el("div","pc-photo-tile"+(large?" pc-photo-large":""));d.style.backgroundPosition=(f.photo%3)*50+"% "+Math.floor(f.photo/3)*100+"%";d.setAttribute("role","img");d.setAttribute("aria-label",f.desc);if(window.santaAlbumFallback)d.style.backgroundImage='url("santa-photo-album.webp"),url("'+window.santaAlbumFallback+'")';return d}
function listFiles(name){return name==="Recovered copies"?files.filter(f=>p.recovered.includes(f.id)):files.filter(f=>f.folder===name)}
function openFile(f){if(f.deleted&&!p.recovered.includes(f.id)){opened=f.id;renderWindow();return}if(!p.seen.includes(f.id)){p.seen.push(f.id);persist()}opened=f.id;renderWindow();update()}
function recover(f,partial){p.diskRecovery[f.id]=partial?"partial":"full";if(!p.recovered.includes(f.id))p.recovered.push(f.id);persist();say(partial?"Partial copy recovered. Overwritten data cannot be restored from this disk image.":"File reconstructed from surviving blocks. The original disk image is unchanged.","good");openFile(f)}
function recoveryLab(f){
const chain=diskChains[f.id],target=chain.filter(n=>diskStatus(n)==="residual");let selected=[],outcome="";
const blockName=n=>"B"+String(n).padStart(2,"0");
const lab=el("div","disk-lab");main.append(lab);
lab.append(el("h4",null,"Recover the deleted file"),el("p","disk-lead","Find the pieces of this file on the hard drive and put them back together."));
const example=el("details","disk-example");example.append(el("summary",null,"Show me an example first"));
example.append(el("p",null,"Imagine a file originally used blocks B25, B30 and B26, in that order. B25 and B26 are green, but B30 is red."));
const eg=el("div","disk-example-row");for(const [name,cl,desc] of [["B25","residual","Old data"],["B30","reused","Overwritten"],["B26","residual","Old data"]]){const b=el("div","disk-example-tile "+cl);b.append(el("strong",null,name),el("span",null,desc));eg.append(b)}example.append(eg,el("p",null,"Click B25 first, then B26. Do NOT click B30. Choose “Partly recoverable” because one piece has been lost."));lab.append(example);
function step(n,title,body){const d=el("div","disk-step");const h=el("div","disk-step-title");h.append(el("span","disk-step-number",String(n)),el("strong",null,title));d.append(h);if(body)d.append(el("p",null,body));lab.append(d);return d}
const one=step(1,"Find these block numbers","These are the only blocks that belong to this file. Start on the left and work towards the right.");
const chainView=el("div","disk-chain");one.append(chainView);
const two=step(2,"Click the matching GREEN blocks in order","Look for each number above in the grid below. If it is red, leave it out. Ignore all blocks with other numbers.");
const legend=el("div","disk-legend");for(const [cl,t] of [["residual","Green: old data still there"],["reused","Red: data overwritten"],["allocated","Grey: another file"],["blank","White: empty"]]){const item=el("span","disk-key "+cl);item.textContent=t;legend.append(item)}two.append(legend);
const grid=el("div","disk-grid");two.append(grid);
const picked=el("div","disk-order");picked.setAttribute("aria-live","polite");two.append(el("strong",null,"Blocks you have clicked:"),picked);
const edits=el("div","disk-controls");two.append(edits);
button(edits,"Undo last block",()=>{selected.pop();drawGrid();clearMessage()},"pc-action");
button(edits,"Clear selection",()=>{selected=[];drawGrid();clearMessage()},"pc-action");
const three=step(3,"Can you recover the whole file?","If every piece survives, choose Fully recoverable. If some pieces have been overwritten, choose Partly recoverable.");
const answers=el("div","disk-answers");three.append(answers);const opts=[["full","Fully recoverable","All pieces are still there."],["partial","Partly recoverable","Some pieces have been lost."],["none","Not recoverable","None of the original pieces survive."]];
const choices=opts.map(([v,t,desc])=>{const l=el("label","disk-answer"),input=el("input");input.type="radio";input.name="recovery-"+f.id;input.value=v;input.onchange=()=>{outcome=v;clearMessage();updateSubmit()};const text=el("span");text.append(el("strong",null,t),el("small",null,desc));l.append(input,text);answers.append(l);return input});
const controls=el("div","disk-controls"),msg=el("p","disk-result");msg.setAttribute("aria-live","polite");three.append(controls,msg);
function clearMessage(){msg.textContent="";msg.className="disk-result"}
const submitDisk=button(controls,"Check and recover file",()=>{
 if(!outcome||(!selected.length&&outcome!=="none"))return;
 const expected=target.length===0?"none":target.length===chain.length?"full":"partial";
 const right=selected.length===target.length&&selected.every((n,i)=>n===target[i]);
 if(!right||outcome!==expected){
   recordCaseFailure(2);msg.className="disk-result bad";
   const wrong=selected.find(n=>!chain.includes(n)),lost=selected.find(n=>diskStatus(n)!=="residual");
   if(wrong!==undefined)msg.textContent=blockName(wrong)+" is not in this file's list. Click it again to remove it.";
   else if(lost!==undefined)msg.textContent=blockName(lost)+" does not contain the original data. Click it again to remove it.";
   else if(target.some(n=>!selected.includes(n)))msg.textContent="You have missed a surviving block. Check each number in Step 1 and select the green matches.";
   else if(!right)msg.textContent="You found the right pieces, but they are in the wrong order. Clear the selection and click them in the order shown in Step 1.";
   else msg.textContent="Your blocks are correct! Look again at Step 3. Have all the original pieces survived, or are some missing?";
   if(missionFailures(2)>=3)msg.textContent+=" You may now skip this case if needed.";
   return;
 }
 recover(f,expected!=="full");
},"pc-action collect");
button(controls,"Help me",()=>{p.hint=true;persist();example.open=true;msg.className="disk-result";msg.textContent="For this file, start by finding "+blockName(chain[0])+" in the grid. Check its colour, then work through the remaining numbers from left to right."},"pc-action");
const why=el("details","disk-example");why.append(el("summary",null,"Why can deleted files be recovered?"),el("p",null,"Moving a file to the Recycle Bin normally keeps its data. After permanent deletion, its storage blocks can be marked free for reuse. On a magnetic hard drive, the old data may still be present until overwritten. Investigators work on a forensic copy to preserve the original."));lab.append(why);
function updateSubmit(){submitDisk.disabled=!outcome||(!selected.length&&outcome!=="none")}
function drawGrid(){
 chainView.replaceChildren();chain.forEach((n,i)=>{if(i)chainView.append(el("span","disk-arrow","→"));const chip=el("span","disk-chain-chip"+(selected.includes(n)?" chosen":""),blockName(n));chainView.append(chip)});
 grid.replaceChildren();for(let n=1;n<=24;n++){const status=diskStatus(n),text={residual:"Old data",reused:"Overwritten",allocated:"Other file",blank:"Empty"}[status];const at=selected.indexOf(n);const b=button(grid,"",()=>{if(at>=0)selected=selected.filter(x=>x!==n);else selected.push(n);drawGrid();clearMessage()},"disk-block "+status+(at>=0?" selected":""));b.append(el("strong",null,blockName(n)),el("span",null,text));if(at>=0)b.append(el("span","disk-pick-number","Picked "+(at+1)));b.setAttribute("aria-label",blockName(n)+", "+text+(at>=0?", selected number "+(at+1):""));b.setAttribute("aria-pressed",String(at>=0))}
 picked.textContent=selected.length?selected.map(blockName).join(" → "):"None yet — click the blocks above.";updateSubmit()
}
drawGrid()
}
function toggleFile(f){if(!collectMode()||locked()||!p.seen.includes(f.id))return;if(p.selected.includes(f.id))p.selected=p.selected.filter(x=>x!==f.id);else if(p.selected.length>=2){say("Your evidence bag contains two files. Remove one before collecting another.");return}else p.selected.push(f.id);persist();renderWindow();update()}
function iconFor(f){return f.photo!==undefined||f.letter?"🖼":f.receipt||f.type.includes("PDF")?"📄":f.type.includes("CSV")?"▦":"📃"}
function renderWindow(){
win.hidden=!folder;home.hidden=!!folder;sidebar.querySelectorAll("button").forEach((b,i)=>b.classList.toggle("active",folders[i][0]===folder));if(!folder)return;
windowTitle.textContent=opened?"File viewer — "+files.find(f=>f.id===opened).name:"File Explorer — "+folder;addr.textContent="This PC  ›  Santa  ›  "+folder+(opened?"  ›  "+files.find(f=>f.id===opened).name:"");main.replaceChildren();
if(opened){const f=files.find(x=>x.id===opened);button(main,"← Back to "+folder,()=>{opened=null;renderWindow()},"pc-action");main.append(el("h3",null,f.name));const meta=el("div","pc-preview-meta");meta.textContent=f.type+" · "+f.size+" · Modified: "+f.modified+(f.deleted?" · Deleted: "+f.deleted+" · Original folder: "+f.original:"");main.append(meta);
if(f.deleted&&!p.recovered.includes(f.id)){main.append(el("p",null,"This file was permanently deleted. Some of its data may still be on the hard drive. Complete the three steps below to recover it."));recoveryLab(f);return}
const content=el("div","pc-preview-content");main.append(content);
if(f.photo!==undefined){content.append(photo(f,true),el("p",null,f.desc),el("p",null,"Captured: "+f.captured+" · Device: "+f.device))}
else if(f.letter){const paper=el("div","pc-ransom");paper.setAttribute("aria-label",f.letter);f.letter.split(" ").forEach((word,j)=>{let w=el("span","word");Array.from(word).forEach((ch,i)=>{let a=el("span","letter",ch),k=(j*17+i*7)%11;a.style.transform="rotate("+((k-5)*1.7)+"deg)";a.style.fontFamily=["Georgia, serif","Arial Black, sans-serif","Times New Roman, serif","Courier New, monospace"][k%4];a.style.background=["#fff9eb","#e8dfc8","#cdd9e2","#f1e0a5"][k%4];if(k===7){a.style.background="#222";a.style.color="#fff"}w.append(a)});paper.append(w)});content.append(paper,el("p",null,f.desc))}
else if(f.receipt){let r=el("div","pc-receipt");r.append(el("div","merchant",f.merchant),el("p",null,"Order "+f.order+" · Paid"),el("p",null,"Order date: "+f.date));let t=el("table","pc-table"),th=el("tr");["Item","Qty","Price"].forEach(x=>th.append(el("th",null,x)));t.append(th);(p.diskRecovery[f.id]==="partial"?f.receipt.slice(0,1):f.receipt).forEach(row=>{let tr=el("tr");row.forEach(x=>tr.append(el("td",null,x)));t.append(tr)});r.append(t);if(p.diskRecovery[f.id]==="partial"){r.append(el("p","pc-partial","[Missing data: one original block was overwritten. Other purchase lines and the total cannot be recovered from this image.]"))}else r.append(el("p","receipt-total","Total paid: "+f.total));r.append(el("p",null,f.delivery));content.append(r)}
else content.append(el("pre",null,f.text));
if(f.deleted)main.append(el("p",p.diskRecovery[f.id]==="partial"?"pc-partial":"",p.diskRecovery[f.id]==="partial"?"Partial forensic copy — missing bytes are not invented. Original image remains unchanged.":"✓ Recovered forensic copy available. Original evidence remains unchanged."));
if(collectMode()&&!locked())button(main,p.selected.includes(f.id)?"Remove from evidence bag":"Add to evidence bag",()=>toggleFile(f),"pc-action collect");
return}
main.append(el("h3",null,folder),el("p",null,folder==="Recycle Bin"?"Recovered directory records from an emptied Recycle Bin. Open a record to inspect the disk image and reconstruct surviving data.":folder==="Recovered copies"?"Files recovered from the Recycle Bin appear here.":"Open each file to examine its contents and metadata."));
const fs=listFiles(folder);if(!fs.length){main.append(el("p",null,"No recovered files yet."));return}
if(folder==="Pictures"){const grid=el("div","pc-album");for(const f of fs){let b=button(grid,"",()=>openFile(f),"pc-photo-file");b.append(photo(f),el("span",null,f.name),el("small","pc-file-status",p.seen.includes(f.id)?" ✓ Reviewed":""))}main.append(grid)}
else {const table=el("table","pc-table"),tr=el("tr");["Name",folder==="Recycle Bin"?"Date deleted":"Date modified","Status"].forEach(x=>tr.append(el("th",null,x)));table.append(tr);for(const f of fs){let row=el("tr"),name=el("td"),b=button(name,"",()=>openFile(f),"pc-file");b.append(el("span",null,iconFor(f)),document.createTextNode(f.name));row.append(name,el("td",null,folder==="Recycle Bin"?f.deleted:f.modified),el("td","pc-file-status",(p.selected.includes(f.id)?"Collected · ":"")+(p.seen.includes(f.id)?"Reviewed":p.recovered.includes(f.id)?(p.diskRecovery[f.id]==="partial"?"Partial copy":"Recovered"):f.deleted?"Deleted":"Not reviewed")));table.append(row)}main.append(table)}
}
function update(){
const mode=collectMode(),done=allReviewed();phase.textContent=mode?"STAGE 2 · EVIDENCE ANALYSIS":"STAGE 1 · FORENSIC EXPLORATION";
head.textContent=mode?"Collect and evaluate evidence":"Search Santa’s computer";
instruction.textContent=mode?"Return to the folders and collect two files that provide the strongest direct digital clues. Then evaluate the anonymous letter, photographs, receipts and account log below.":"Open every file in Documents, Pictures and System logs. Go to the Recycle Bin and use the hard drive recovery lab to reconstruct each deleted file (or its surviving parts), then inspect your working copies. Look carefully for relevant clues and misleading information.";
check.replaceChildren();
for(const name of ["Documents","Pictures","System logs","Recycle Bin"]){const fs=files.filter(f=>f.folder===name),n=fs.filter(f=>p.seen.includes(f.id)).length;check.append(el("div",n===fs.length?"done":"", (n===fs.length?"✓ ":"○ ")+name+" — "+n+"/"+fs.length+" reviewed"))}
check.append(el("div",p.recovered.length===allDeleted.length?"done":"","Deleted files recovered: "+p.recovered.length+"/"+allDeleted.length));
begin.hidden=!done||mode||locked();bag.hidden=!mode;qbox.hidden=!mode;submit.hidden=!mode;bag.replaceChildren();
if(mode){bag.append(el("strong",null,"File evidence bag · "+p.selected.length+"/2"));for(let i=0;i<2;i++){const f=files.find(x=>x.id===p.selected[i]);let row=el("p",null,f?f.name:"Empty — reopen a file to collect it.");bag.append(row);if(f&&!locked())button(bag,"Remove "+f.name,()=>toggleFile(f))}}
qbox.replaceChildren();if(mode){qbox.append(el("h3",null,"Evaluate your findings"));for(const q of questions){let l=el("label",null,q.q),sel=el("select");for(const [v,label] of q.opts){const o=el("option",null,label);o.value=v;sel.append(o)}sel.value=p.answers[q.key]||"";sel.disabled=locked();sel.onchange=()=>{p.answers[q.key]=sel.value;persist();submit.disabled=p.selected.length!==2||questions.some(x=>!p.answers[x.key])||locked()};l.append(sel);qbox.append(l)}}
submit.disabled=locked()||p.selected.length!==2||questions.some(x=>!p.answers[x.key]);submit.textContent=locked()?"COMPUTER EVIDENCE VERIFIED ✓":"SUBMIT COMPUTER EVIDENCE";
noteBody.replaceChildren(el("p",null,"Files reviewed: "+p.seen.length+" / "+files.length),el("p",null,"Recovered copies: "+p.recovered.length+" / "+allDeleted.length));for(const f of allDeleted.filter(f=>p.recovered.includes(f.id)))noteBody.append(el("p",null,f.name+" — "+(p.diskRecovery[f.id]==="partial"?"Partial recovery; overwritten bytes unavailable.":"Recovered working copy.")));if(p.verified)noteBody.append(el("p",null,"Verified findings: SANTA account exported delivery_map.pdf at 18:12 UTC; route backup identifies vehicle tracker TR-07. Anonymous letter is an unverified lead. Earlier photographs show prior contact only; receipts are not linked to the disappearance."));
refreshMissionGates();if(locked()){if(!p.verified)say("This case was completed previously. You can still review the computer files or continue.","good")}
}
function submitCase(){if(locked()||!allReviewed()||!collectMode())return;p.attempts++;const filesCorrect=p.selected.length===2&&p.selected.includes("log")&&p.selected.includes("tracker"),answersCorrect=questions.every(q=>p.answers[q.key]===q.answer);if(!filesCorrect||!answersCorrect){persist();recordCaseFailure(2);say(!filesCorrect?"Review your two chosen files. Which ones give a specific system event and a tracker identifier?":"Your files are useful, but one or more interpretations need checking. Think about what each item actually establishes.","bad");return}const pts=p.hint?25:p.attempts===1?100:p.attempts===2?75:50;cases[2]=true;S.done[2]=Math.max(S.done[2]||0,pts);p.verified=true;save();$("score").textContent=S.id+" • "+total()+" points • "+Object.keys(cases).length+"/8 case files";$("progress").value=Object.keys(cases).length;say("Evidence verified! +"+pts+" points. You identified the 18:12 map export and tracker TR-07, and separated uncertain leads from established facts.","good");update();renderWindow();for(let i=0;i<24;i++){const star=el("span",null,"✦");star.style.cssText="position:fixed;pointer-events:none;z-index:99;color:#ffe36a;left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;font-size:24px";document.body.append(star);setTimeout(()=>star.remove(),900)}}
renderWindow();update();
}
render=function(){prior();if(caseIndex===2)computer()};
})();
