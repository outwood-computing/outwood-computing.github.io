(()=>{
const prior=render;
const css=document.createElement("style");
css.textContent="\nbody:has(.db-layout) main{max-width:1440px}\n.db-steps{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}\n.db-step{display:flex;align-items:center;gap:8px;flex:1;min-width:105px;background:#132d40;border:1px solid #47697e;padding:10px;border-radius:8px;color:#b9d3e3;font-size:13px}\n.db-step span{width:24px;height:24px;border-radius:50%;background:#314f64;display:grid;place-items:center;font-weight:800;flex:none}\n.db-step.active{border-color:#ffda8e;color:#ffe2a3;background:#284358}.db-step.completed span{background:#18784e;color:white}\n.db-layout{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(245px,1fr);gap:14px;align-items:start}\n.db-console,.db-side-panel{min-width:0;background:#102638;border:1px solid #4c7188;border-radius:12px;padding:14px}\n.db-brand{display:flex;align-items:center;gap:10px;background:linear-gradient(110deg,#1b4c58,#122e42);border:1px solid #6396a7;border-radius:9px;padding:12px;margin-bottom:14px}\n.db-logo{width:38px;height:38px;display:grid;place-items:center;background:#a82f44;border:1px solid #f7d58b;color:#fff0bb;border-radius:9px;font-weight:900}\n.db-brand-text{display:flex;flex-direction:column;gap:3px}.db-brand-text strong{font-size:20px;color:#fff}.db-brand-text small,.db-stage-head small{font-size:10px;letter-spacing:.1em;color:#b6d9e7}\n.db-console h3,.db-side h3{color:#ffdf98;font-size:18px;margin:8px 0}.db-console h4{font-size:15px;margin:8px 0;color:#dfecf5}.db-console p,.db-side p{font-size:14px;line-height:1.45;margin:7px 0}\n.db-stage-head{margin-bottom:14px}.db-table-tab{display:flex;gap:8px;align-items:center;background:#23475b;border:1px solid #7293a6;border-radius:8px 8px 0 0;padding:10px;color:#f1f7fa}.db-table-tab small{margin-left:auto;color:#c2deec;font-size:11px}\n.db-builder{border:1px solid #66869b;border-top:0;border-radius:0 0 8px 8px;background:#17374b;padding:12px}\n.db-filter-rows{display:flex;flex-direction:column;gap:8px;margin:10px 0}\n.db-filter{display:grid;grid-template-columns:55px minmax(100px,1fr) minmax(90px,.8fr) minmax(100px,1.3fr) auto;gap:5px;align-items:center}\n.db-filter-prefix{font:700 12px monospace;color:#ffdf98}\n#challenge .db-console select,#challenge .db-console input[type=text]{box-sizing:border-box;min-width:0;width:100%;background:#f3f7fa;color:#203b4e;border:1px solid #9db9ca;border-radius:6px;padding:9px;font-size:14px}\n#challenge .db-console button,#challenge .db-side button{font-size:13px;margin:4px 3px 4px 0;padding:8px 11px}\n#challenge .db-console .db-primary{background:#176a55;color:#fff;border:1px solid #93ddba;font-weight:800}\n#challenge .db-console .db-remove{padding:8px;background:#753747;color:white}\n.db-buttons{display:flex;flex-wrap:wrap;gap:4px}.db-sql-details,.db-clues{font-size:13px;padding:9px;background:#102a3c;border:1px solid #436b82;border-radius:6px;margin-top:8px}.db-sql-details summary,.db-clues summary{cursor:pointer;color:#ffe0a1;font-weight:bold}\n.db-sql{white-space:pre-wrap;overflow-wrap:anywhere;color:#adf0c8;background:#091b28;border-radius:6px;padding:10px;font:13px/1.6 monospace;margin:8px 0}\n.db-results{margin-top:16px}.db-result-count{font-weight:750;color:#c0e8f7}\n.db-table-scroll{overflow-x:auto;border:1px solid #577b91;border-radius:8px}\n.db-table{width:100%;border-collapse:collapse;font-size:13px;text-align:left;background:#f5f8fb;color:#203a4d}\n.db-table th{background:#d8e6ef;color:#17364a;font-size:12px;text-align:left;padding:9px;border-bottom:1px solid #a9becd}\n.db-table td{padding:9px;border-bottom:1px solid #c7d7e1;vertical-align:top;min-width:75px}.db-table td:first-child{min-width:38px}.db-table tr.selected{background:#d1efdc}.db-table input{accent-color:#16694b}\n.db-side{display:flex;flex-direction:column;gap:10px}.db-photo{width:100%;aspect-ratio:3/2;border-radius:6px;margin:8px 0}\n.db-ledger-item{background:#18384b;border:1px solid #46697d;border-radius:7px;padding:9px;margin:7px 0;display:flex;flex-direction:column;gap:4px}.db-ledger-item small,.db-join small{color:#b3cddd;font-size:11px}.db-ledger-item strong{font-size:14px;color:#e3eef6}.db-ledger-item.found{border-color:#5db991;background:#163f3b}\n.db-link{background:#173e35;border:1px solid #62ad88;border-radius:8px;color:#d0f7de;padding:12px;display:flex;flex-direction:column;gap:5px;margin:10px 0;font-size:13px}.db-link strong{color:#b1efb7}\n.db-status{min-height:1.5em;font-weight:700}.db-join{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:12px 0}.db-join div{display:flex;flex-direction:column;gap:5px;background:#193e50;border:1px solid #547c92;padding:10px;border-radius:7px}.db-join strong{color:#ffe0a1;overflow-wrap:anywhere}\n.db-question{display:block;margin:15px 0;font-size:14px;font-weight:700}.db-question select{display:block;margin-top:6px}\n@media(max-width:950px){.db-layout{grid-template-columns:1fr}.db-side{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:580px){.db-filter{grid-template-columns:1fr 1fr}.db-filter-prefix{grid-column:1/-1}.db-filter input{grid-column:1/-1}.db-side{grid-template-columns:1fr}.db-step{min-width:90px}}\n";
css.textContent+=".db-current-clue{background:#214658;border:1px solid #82b2c7;border-radius:8px;padding:11px;margin:9px 0;display:flex;flex-direction:column;gap:5px}.db-current-clue small{font-size:11px;color:#bfe1ed}.db-current-clue strong{color:#ffdf98;font-size:17px;overflow-wrap:anywhere}.db-instructions{padding-left:23px;font-size:14px;line-height:1.6;margin:9px 0}.db-instructions li{padding-left:3px}.db-filter{grid-template-columns:minmax(110px,.9fr) minmax(0,1.7fr);gap:7px}.db-filter-prefix{grid-column:1/-1;font-size:10px}.db-simple-label{color:#d9eaf5;font-size:14px;font-weight:700}.db-builder:not(.db-advanced-open) .db-advanced-field{display:none!important}.db-builder.db-advanced-open .db-filter{grid-template-columns:55px minmax(0,1fr) minmax(0,.8fr) minmax(0,1.3fr) auto}.db-builder.db-advanced-open .db-filter-prefix{grid-column:auto}.db-builder.db-advanced-open .db-simple-label{display:none}.db-table tbody tr{cursor:pointer}.db-table tbody tr:hover{background:#e2eef5}.db-table tbody tr.selected{background:#c7edda}.db-table td{font-size:14px}.db-side .db-photo{max-height:180px}.db-status.good{color:#aaf1bc}.db-status.bad{color:#ffc7a2}@media(max-width:580px){.db-filter,.db-builder.db-advanced-open .db-filter{grid-template-columns:1fr}.db-filter-prefix{grid-column:1/-1}.db-filter input{grid-column:auto}}";document.head.append(css);
const tables={
 devices:{label:"Device register",fields:[["device_id","Device ID"],["type","Device type"],["owner_id","Registered owner ID"],["status","Status"]],rows:[
 {device_id:"EL-02",type:"Digital camera",owner_id:"NP-102",status:"Active"},
 {device_id:"GG-10",type:"Tablet",owner_id:"NP-107",status:"Active"},
 {device_id:"PX-04",type:"Laptop",owner_id:"NP-103",status:"Active"},
 {device_id:"GG-01",type:"Camera-enabled phone",owner_id:"NP-106",status:"Active"},
 {device_id:"NP-01",type:"Mobile phone",owner_id:"NP-101",status:"Active"},
 {device_id:"RP-08",type:"Tablet",owner_id:"NP-105",status:"Active"},
 {device_id:"EL-09",type:"Digital camera",owner_id:"NP-104",status:"Active"},
 {device_id:"GG-02",type:"Digital camera",owner_id:"NP-108",status:"Inactive"},
 {device_id:"ST-03",type:"Mobile phone",owner_id:"NP-109",status:"Active"},
 {device_id:"PX-14",type:"Tablet",owner_id:"NP-103",status:"Inactive"}]},
 messages:{label:"Recovered message index",fields:[["sender_alias","Sender / chat name"],["sent_utc","Time (UTC)"],["account_id","Sender account ID"],["message","Message"]],rows:[
 {sender_alias:"Head Elf · Pip",sent_utc:"16:55",account_id:"AC-214",message:"Toy packing is nearly finished! The wrapping machine has finally stopped eating ribbons."},
 {sender_alias:"Reindeer keeper · Robin",sent_utc:"17:10",account_id:"AC-215",message:"Comet is refusing his carrots again. He’s giving me the look."},
 {sender_alias:"Workshop manager · Holly",sent_utc:"17:29",account_id:"AC-212",message:"Understood. One of the old loading bay lights is flickering again. It was getting quite dark out there."},
 {sender_alias:"Mrs Claus",sent_utc:"17:48",account_id:"AC-217",message:"Dinner at 19:00. See you soon."},
 {sender_alias:"Old friend",sent_utc:"18:05",account_id:"AC-216",message:"Hello Santa. Are you still at the workshop?"},
 {sender_alias:"Old friend",sent_utc:"18:07",account_id:"AC-216",message:"An old friend. I have a surprise for you."},
 {sender_alias:"Old friend",sent_utc:"18:09",account_id:"AC-216",message:"It won’t take long. I need your help with something."},
 {sender_alias:"Old friend",sent_utc:"18:10",account_id:"AC-216",message:"Bring the delivery map to the old loading bay. Come alone."}]},
 accounts:{label:"Account register",fields:[["account_id","Account ID"],["registered_name","Registered name"],["person_id","Person ID"],["status","Status"]],rows:[
 {account_id:"AC-211",registered_name:"S. Claus",person_id:"NP-101",status:"Active"},
 {account_id:"AC-212",registered_name:"Holly",person_id:"NP-102",status:"Active"},
 {account_id:"AC-213",registered_name:"Pixel",person_id:"NP-103",status:"Active"},
 {account_id:"AC-214",registered_name:"Pip",person_id:"NP-104",status:"Active"},
 {account_id:"AC-215",registered_name:"Robin",person_id:"NP-105",status:"Active"},
 {account_id:"AC-216",registered_name:"G. Green",person_id:"NP-106",status:"Active"},
 {account_id:"AC-217",registered_name:"Mrs Claus",person_id:"NP-107",status:"Active"},
 {account_id:"AC-261",registered_name:"Green (archived)",person_id:"NP-108",status:"Inactive"}]},
 people:{label:"North Pole personnel",fields:[["person_id","Person ID"],["name","Name"],["role","Role"],["note","Case note"]],rows:[
 {person_id:"NP-101",name:"Santa Claus",role:"Delivery coordinator",note:"Missing person"},
 {person_id:"NP-102",name:"Holly",role:"Workshop manager",note:"Witness places Holly at the toy factory."},
 {person_id:"NP-103",name:"Pixel",role:"IT support",note:"Repairing the workshop network."},
 {person_id:"NP-104",name:"Pip",role:"Head Elf",note:"Toy packing and reindeer nursery messages."},
 {person_id:"NP-105",name:"Robin",role:"Reindeer keeper",note:"Routine stable checks."},
 {person_id:"NP-106",name:"The Grinch",role:"Visitor",note:"Registered name: G. Green. Current whereabouts unverified."},
 {person_id:"NP-107",name:"Mrs Claus",role:"North Pole resident",note:"Routine messages about dinner."},
 {person_id:"NP-108",name:"Evergreen",role:"Former contractor",note:"Inactive device and account registrations."},
 {person_id:"NP-109",name:"Snowball",role:"Transport assistant",note:"No established connection to the disappearance."}]}
};
const stages=[
 {table:"devices",title:"Trace the camera",brief:"Find the device that took Mountain.jpg. Record its registered owner ID.",needed:["device_id"],answer:r=>r.device_id==="GG-01",hint:"Use the Device ID field. Copy the ID from the photo evidence."},
 {table:"messages",title:"Trace the message",brief:"Find the 18:10 message from Old friend. Use TWO filters to narrow your results.",needed:["sender_alias","sent_utc"],answer:r=>r.sender_alias==="Old friend"&&r.sent_utc==="18:10",hint:"Filter Sender / chat name equals Old friend AND Time (UTC) equals 18:10."},
 {table:"accounts",title:"Identify the account holder",brief:"Use the account ID you just recovered. Find its registered name and person ID.",needed:["account_id"],answer:r=>r.account_id==="AC-216",hint:"Search Account ID using your saved message record."},
 {table:"people",title:"Match the person",brief:"Search the personnel register using the person ID. Check that it matches the device’s registered owner ID.",needed:["person_id"],answer:r=>r.person_id==="NP-106",hint:"Compare the owner ID from the device register with the person ID from the account register."}
];
const questions=[
 ["suspect","Who is the strongest suspect?",["Holly","Pixel","The Grinch","Evergreen"],"The Grinch"],
 ["link","Which evidence links the photograph and message account?",["They have the same registered person ID.","They were recorded at the same time.","Both were sent by Santa."],"They have the same registered person ID."],
 ["limit","What can you conclude from these database records?",["They prove the registered owner took the photo and sent the message.","They identify a strong suspect, but do not prove who actually used the device or account.","They prove the vehicle was driven by the registered owner."],"They identify a strong suspect, but do not prove who actually used the device or account."]
];
function el(tag,cl,t){const n=document.createElement(tag);if(cl)n.className=cl;if(t!==undefined)n.textContent=t;return n}
function btn(parent,t,fn,cl){const n=el("button",cl,t);n.type="button";n.onclick=fn;parent.append(n);return n}
function normal(v){return String(v??"").trim().toLowerCase()}
function queryRows(table,conditions){return table.rows.filter(r=>conditions.every(c=>c.op==="contains"?normal(r[c.field]).includes(normal(c.value)):normal(r[c.field])===normal(c.value)))}
function sqlLiteral(v){return "'"+String(v).replace(/'/g,"''")+"'"}
function sqlPreview(name,conditions){return "SELECT * FROM "+name+(conditions.length?"\nWHERE "+conditions.map(c=>c.field+(c.op==="contains"?" LIKE "+sqlLiteral("%"+c.value+"%"):" = "+sqlLiteral(c.value))).join("\n  AND "):"")+";"}
function task7(){
 const c=$("challenge"),nav=c.querySelector(".casebar");c.replaceChildren();if(nav)c.append(nav);
 const done=()=>!!caseState()[6],p=S.suspectDbV1||(S.suspectDbV1={stage:0,saved:{},answers:{},attempts:0,hint:false});
 p.saved=p.saved||{};p.answers=p.answers||{};p.stage=Math.min(4,Math.max(0,Number(p.stage)||0));
 if(done()){for(const st of stages)p.saved[st.table]=tables[st.table].rows.find(st.answer);p.stage=4;for(const [id,,,answer] of questions)p.answers[id]=answer}
 function persist(){save()}
 c.append(el("p","case-tag","CLASSIFIED · CASE FILE 07"),el("h2",null,"Identify the suspect"),el("p",null,"Search four connected databases. Match the records to find the strongest suspect."));
 const steps=el("div","db-steps");c.append(steps);
 const layout=el("div","db-layout"),main=el("div","db-console"),side=el("aside","db-side");layout.append(main,side);c.append(layout);
 const brand=el("div","db-brand");brand.append(el("span","db-logo","NP"),el("div","db-brand-text"));brand.lastChild.append(el("strong",null,"North Pole Records"),el("small",null,"FORENSIC DATABASE TERMINAL · READ ONLY"));main.append(brand);
 const content=el("div"),status=el("p","db-status");status.setAttribute("aria-live","polite");main.append(content,status);
 const source=el("div","db-side-panel");side.append(source);source.append(el("h3",null,"Earlier case evidence"));const earlier=el("details","db-clues");earlier.append(el("summary",null,"Open recovered clues"),el("p",null,"Case 4 · Mountain.jpg · 18:42 UTC · North Cave · device GG-01."),el("p",null,"Case 2 · Old friend · 18:10 UTC · “Bring the delivery map to the old loading bay. Come alone.”"));if(typeof window.csiEvidencePhoto==="function"){const im=window.csiEvidencePhoto(1,"Van, red Santa-style hat and footprints near North Cave","db-photo");earlier.append(im)}source.append(earlier);
 const ledger=el("div","db-side-panel");side.append(ledger);
 const assist=el("div","db-side-panel");side.append(assist);btn(assist,"Help me",()=>{if(done())return;p.hint=true;persist();say(p.stage<4?stages[p.stage].hint:"Compare the IDs recorded from the device register and account register. A registration is not proof of who used a device.")});btn(assist,"Read instructions aloud",()=>speak(p.stage<4?stages[p.stage].brief:"Compare the registered IDs and answer the three conclusion questions."));
 const route=el("div","mission-route");c.append(route);btn(route,"← Reconstruct the timeline",()=>goCase(5));route.append(el("strong",null,"Next: Submit the rescue report"));bindMissionAdvance(btn(route,"",()=>{},"mission-next"),6,"NEXT: SUBMIT THE RESCUE REPORT →","Skip to rescue report →");
 function say(t,cl=""){status.className="db-status "+cl;status.textContent=t}
 function fail(t){p.attempts++;recordCaseFailure(6);persist();say(t+(missionFailures(6)>=3?" You can now skip if needed.":""),"bad")}
 function drawLedger(){ledger.replaceChildren(el("h3",null,"Evidence notebook"));const summaries=[["devices","Device register",r=>r.device_id+" → "+r.owner_id],["messages","Message index",r=>r.sent_utc+" · "+r.account_id],["accounts","Account register",r=>r.registered_name+" → "+r.person_id],["people","Personnel register",r=>r.name+" · "+r.person_id]];for(const [k,t,fmt] of summaries){const card=el("div","db-ledger-item"+(p.saved[k]?" found":""));card.append(el("small",null,t),el("strong",null,p.saved[k]?fmt(p.saved[k]):"Not yet verified"));ledger.append(card)}if(p.saved.devices&&p.saved.accounts){const same=p.saved.devices.owner_id===p.saved.accounts.person_id;const link=el("div","db-link");link.append(el("strong",null,same?"Matching registered ID":"IDs do not match"),el("span",null,p.saved.devices.owner_id+" = "+p.saved.accounts.person_id));ledger.append(link)}}
 function drawSteps(){steps.replaceChildren();["Device","Message","Account","Person","Conclusion"].forEach((t,i)=>{const card=el("div","db-step"+(i===p.stage?" active":"")+(i<p.stage||done()?" completed":""));card.append(el("span",null,i<p.stage||done()?"✓":String(i+1)),el("strong",null,t));steps.append(card)})}
 function draw(){
  drawSteps();drawLedger();content.replaceChildren();say("");if(p.stage===4){conclusion();return}
  const st=stages[p.stage],table=tables[st.table];
  const guide=[
    {clue:"Mountain.jpg · Device ID: GG-01",instructions:["Type the device ID from the clue into the search box.","Click Search database.","Choose the matching device and save its record."],fields:["device_id"],placeholders:["Enter device ID"]},
    {clue:"Phone message · Old friend · 18:10 UTC",instructions:["Type the chat name in the first box.","Type the message time in the second box.","Search, choose the matching message and save it."],fields:["sender_alias","sent_utc"],placeholders:["Enter chat name","Enter time, e.g. 17:30"]},
    {clue:"Recovered message · Account ID: "+(p.saved.messages?.account_id||"See evidence notebook"),instructions:["Type the account ID from your saved message.","Search the account register.","Choose the matching account and save it."],fields:["account_id"],placeholders:["Enter account ID"]},
    {clue:"Registered owner: "+(p.saved.devices?.owner_id||"See notebook")+" · Account person ID: "+(p.saved.accounts?.person_id||"See notebook"),instructions:["Check whether the two IDs match.","Type the matching person ID into the search box.","Choose the person and save their record."],fields:["person_id"],placeholders:["Enter person ID"]}
  ][p.stage];
  const top=el("div","db-stage-head");top.append(el("small",null,"SEARCH "+(p.stage+1)+" OF 4"),el("h3",null,st.title));const clue=el("div","db-current-clue");clue.append(el("small",null,"YOUR CLUE"),el("strong",null,guide.clue));top.append(clue);const instructions=el("ol","db-instructions");guide.instructions.forEach(t=>instructions.append(el("li",null,t)));top.append(instructions);content.append(top);
  const tabs=el("div","db-table-tab");tabs.append(el("span",null,"▦"),el("strong",null,table.label),el("small",null,table.rows.length+" records"));content.append(tabs);
  const builder=el("div","db-builder");builder.append(el("h4",null,"Search this database"));content.append(builder);
  const rows=el("div","db-filter-rows");builder.append(rows);const conditions=[];let results=null,selected=null,lastQuery=null;
  const commands=el("div","db-buttons"),sql=el("pre","db-sql");builder.append(commands);const advanced=el("details","db-sql-details");advanced.append(el("summary",null,"Advanced search options / SQL"));builder.append(advanced);const resultArea=el("div","db-results");content.append(resultArea);
  function readConditions(){return conditions.map(o=>({field:o.field.value,op:o.op.value,value:o.value.value.trim()}))}
  function invalidate(){results=null;selected=null;lastQuery=null;drawResults();updateSQL()}
  function updateSQL(){const list=readConditions().filter(x=>x.field&&x.value);sql.textContent=sqlPreview(st.table,list)}
  function addFilter(){
   if(conditions.length>=2)return;const idx=conditions.length;const line=el("div","db-filter");const badge=el("span","db-filter-prefix",idx?"AND":"SEARCH BY");
   const field=el("select"),op=el("select"),value=el("input");value.type="text";value.placeholder=guide.placeholders[idx]||"Enter search value";value.autocomplete="off";value.maxLength=100;field.setAttribute("aria-label","Search field "+(conditions.length+1));op.setAttribute("aria-label","Comparison "+(conditions.length+1));value.setAttribute("aria-label","Search value "+(conditions.length+1));
   const blank=el("option",null,"Choose field");blank.value="";field.append(blank);for(const [k,t] of table.fields){const o=el("option",null,t);o.value=k;field.append(o)}
   for(const [k,t] of [["equals","Equals (=)"],["contains","Contains"]]){const o=el("option",null,t);o.value=k;op.append(o)}
   field.value=guide.fields[idx]||"";op.value="equals";const simpleLabel=el("label","db-simple-label",table.fields.find(x=>x[0]===field.value)?.[1]||"Search value");const entry={line,field,op,value,simpleLabel};conditions.push(entry);line.append(badge,simpleLabel,field,op,value);value.id="db-value-"+idx;simpleLabel.htmlFor=value.id;field.className="db-advanced-field";op.className="db-advanced-field";
   if(conditions.length>guide.fields.length)btn(line,"×",()=>{conditions.splice(conditions.indexOf(entry),1);line.remove();invalidate();add.disabled=false},"db-remove").setAttribute("aria-label","Remove extra filter");
   rows.append(line);field.onchange=()=>{simpleLabel.textContent=table.fields.find(x=>x[0]===field.value)?.[1]||"Search value";invalidate()};op.onchange=value.oninput=invalidate;value.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();run.click()}};add.disabled=conditions.length>=2;updateSQL()
  }
  const run=btn(commands,"Search database",()=>{const filters=readConditions();if(filters.some(x=>!x.field||!x.value)){say("Fill in each search box first.","bad");return}lastQuery=filters;results=queryRows(table,filters);selected=null;drawResults();say(results.length?"":"No matches. Check your clue and the spelling, then search again.");},"db-primary");
  const add=btn(advanced,"+ Add AND filter",()=>addFilter());btn(commands,"Clear search",()=>{while(conditions.length){conditions.pop().line.remove()}add.disabled=false;guide.fields.forEach(()=>addFilter());invalidate();say("Search cleared.")});
  advanced.append(el("p",null,"Change the fields or choose Contains to search for part of a value. AND means both conditions must match."),sql,el("p",null,"SELECT retrieves records. WHERE filters them. This is a simulated read-only database."));advanced.addEventListener("toggle",()=>{builder.classList.toggle("db-advanced-open",advanced.open)});guide.fields.forEach(()=>addFilter());
  function drawResults(){
   resultArea.replaceChildren(el("h4",null,"Query results"));
   if(results===null){resultArea.append(el("p",null,"Search the database to see matching records."));return}
   resultArea.append(el("p","db-result-count",results.length+" matching record"+(results.length===1?"":"s")));if(results.length)resultArea.append(el("p",null,"Click the row that matches your clue. Then click Save evidence."));
   if(!results.length){resultArea.append(el("p",null,"No results. Edit your filters and try again."));return}
   const scroll=el("div","db-table-scroll"),grid=el("table","db-table"),head=el("thead"),hr=el("tr"),body=el("tbody");for(const label of ["Select",...table.fields.map(x=>x[1])])hr.append(el("th",null,label));head.append(hr);grid.append(head,body);scroll.append(grid);resultArea.append(scroll);
   results.forEach((r,i)=>{const tr=el("tr",selected===i?" selected":""),td=el("td"),radio=el("input");radio.type="radio";radio.name="db-record";radio.checked=selected===i;radio.setAttribute("aria-label","Select result "+(i+1));radio.onchange=()=>{selected=i;drawResults()};tr.onclick=e=>{if(e.target===radio)return;selected=i;drawResults()};td.append(radio);tr.append(td);table.fields.forEach(([key])=>tr.append(el("td",null,r[key])));body.append(tr)});
   const collect=btn(resultArea,"Save evidence and continue →",()=>{if(selected===null)return;
    const fields=new Set(lastQuery.map(f=>f.field));if(!st.needed.every(f=>fields.has(f))){fail(p.stage===1?"Use both Sender / chat name and Time (UTC) filters.":"Use the ID field specified in this search.");return}
    if(!st.answer(results[selected])){fail("This row does not match your clue. Compare the "+(p.stage===1?"chat name and time":"ID")+" and choose another row.");return}
    p.saved[st.table]={...results[selected]};p.stage++;persist();draw();say("Correct! Evidence saved. Complete the next search above.","good");content.scrollIntoView({block:"nearest",behavior:"instant"});
   },"db-primary");collect.disabled=selected===null
  }
  drawResults()
 }
 function conclusion(){
  content.append(el("h3",null,"Connect the evidence"),el("p",null,"Compare the records in your notebook. Answer all three questions."));
  const diagram=el("div","db-join");for(const [title,value] of [["PHOTO DEVICE",p.saved.devices?.device_id],["REGISTERED OWNER",p.saved.devices?.owner_id],["MESSAGE ACCOUNT",p.saved.messages?.account_id],["ACCOUNT PERSON ID",p.saved.accounts?.person_id],["PERSONNEL MATCH",p.saved.people?.name]]){const x=el("div");x.append(el("small",null,title),el("strong",null,value||"Not recorded"));diagram.append(x)}content.append(diagram);
  const fields=[];for(const [id,q,options] of questions){const l=el("label","db-question",q),select=el("select");const empty=el("option",null,"Choose an answer");empty.value="";select.append(empty);for(const v of options){const o=el("option",null,v);o.value=v;select.append(o)}select.value=p.answers[id]||"";select.disabled=done();select.onchange=()=>{p.answers[id]=select.value;persist();update()};l.append(select);content.append(l);fields.push(select)}
  const submit=btn(content,done()?"SUSPECT EVIDENCE VERIFIED ✓":"Submit suspect analysis",()=>{if(done()||questions.some(([k])=>!p.answers[k]))return;const incorrect=questions.find(([k,,,v])=>p.answers[k]!==v);if(incorrect){fail("Review: "+incorrect[1]);return}
    const pts=p.hint?25:p.attempts===0?100:p.attempts===1?75:50;caseState()[6]=true;S.done[6]=pts;p.verified=true;save();$("score").textContent=S.id+" • "+total()+" points • "+Object.keys(caseState()).length+"/8 case files";$("progress").value=Object.keys(caseState()).length;draw();refreshMissionGates();say("Evidence verified! +"+pts+" points. The Grinch is the strongest suspect; the records do not prove guilt.","good");for(let i=0;i<24;i++){const star=el("span",null,"✦");star.style.cssText="position:fixed;pointer-events:none;z-index:99;color:#ffe36a;left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;font-size:24px";document.body.append(star);setTimeout(()=>star.remove(),900)}
  },"mission-next");function update(){submit.disabled=done()||questions.some(([k])=>!p.answers[k])}update();
  if(done()){const result=el("div","db-link");result.append(el("strong",null,"Lead established: The Grinch"),el("span",null,"Device GG-01 and account AC-216 share registered person ID NP-106. Use this alongside the GPS and photo evidence in the rescue report."));content.append(result)}
 }
 draw();refreshMissionGates()
}
render=function(){prior();if(caseIndex===6)task7()};
})();