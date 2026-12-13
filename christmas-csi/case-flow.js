(()=>{
const before=render;
const style=document.createElement("style");
style.textContent=`
#snow{z-index:90;pointer-events:none!important;opacity:.5}
#snow[hidden]{display:none}
#snow .flake{top:-24px;text-shadow:0 0 5px #edf6ff77;font-size:13px}
.mission-next{background:#158247!important;color:#fff!important;border:2px solid #9bf4bd!important;font-size:20px!important;font-weight:850!important;padding:15px 20px!important;box-shadow:0 4px 18px #0a482d99}
.mission-next:hover{background:#1a9d58!important}
.mission-route{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#132d3c;border:1px solid #638498;border-radius:12px;padding:14px;margin-top:18px}
.mission-route strong{font-size:17px;color:#ffdf98}
#northScene .nsnow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3;opacity:.48;display:none}
#northScene:fullscreen .nsnow{display:block}
#northScene .nsnow span{position:absolute;top:-20px;color:#fff;animation:localSnow linear infinite}
@keyframes localSnow{from{transform:translateY(-20px)}to{transform:translateY(110vh)}}
@media(prefers-reduced-motion:reduce){#northScene .nsnow{display:none!important}}
.phone-case{display:grid;grid-template-columns:minmax(290px,440px) minmax(240px,1fr);gap:24px;align-items:start}
.phone-shell{border:6px solid #35434c;border-radius:32px;padding:6px;background:#090e14;box-shadow:0 14px 36px #0008;overflow:hidden;color:#142820}
.phone-status{background:#075e54;color:white;font-size:12px;display:flex;justify-content:space-between;padding:9px 17px 3px;border-radius:20px 20px 0 0}
.phone-head{background:#075e54;color:white;display:flex;align-items:center;gap:11px;padding:12px}
.phone-avatar{width:42px;height:42px;border-radius:50%;background:#c5d9cf;display:grid;place-items:center;color:#225347;font-size:25px}
.phone-head b{display:block;font-size:17px}
.phone-head small{font-size:12px;color:#cce8df}
.phone-chat{height:420px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:13px;background-color:#e6dfd4;background-image:radial-gradient(ellipse at 20% 20%,#bdb8aa30 0 2px,transparent 3px),radial-gradient(ellipse at 70% 60%,#bdb8aa30 0 2px,transparent 3px);background-size:33px 42px,47px 35px;scroll-behavior:smooth}
.phone-day{align-self:center;background:#d4e9f0;border-radius:6px;font-size:12px;padding:5px 12px;color:#324b51;box-shadow:0 1px 2px #0002}
.phone-system{align-self:center;max-width:90%;text-align:center;font-size:12px;background:#fff2c7;padding:8px;border-radius:6px}
#challenge .phone-bubble{border:1px solid transparent;color:#182a25;background:#fff;max-width:88%;align-self:flex-start;text-align:left;white-space:normal;line-height:1.42;padding:9px 12px;border-radius:2px 11px 11px 11px;margin:0;font-size:15px;font-weight:450;box-shadow:0 1px 2px #0002;animation:msgIn .3s ease-out}
#challenge .phone-bubble.sent{align-self:flex-end;background:#dcf8c6;border-radius:11px 2px 11px 11px}
#challenge .phone-bubble.picked{border:2px solid #178652;box-shadow:0 0 0 2px #17865244}
#challenge .phone-bubble:hover{outline:2px solid #1e9d7777}
.phone-bubble small{display:block;color:#64796f;text-align:right;font-size:11px;margin-top:3px}
.phone-composer{display:flex;gap:6px;align-items:center;background:#f0f1eb;padding:11px;border-radius:0 0 18px 18px}
.phone-composer span{flex:1;background:white;border-radius:20px;font-size:13px;color:#65756c;padding:10px}
.phone-composer b{display:grid;place-items:center;border-radius:50%;background:#0c7e6a;color:#fff;width:35px;height:35px}
.phone-panel{background:#102638;border:1px solid #426578;padding:20px;border-radius:15px}
.phone-panel h3{margin:0 0 8px;color:#ffdf98}
.phone-progress{font-weight:bold;font-size:14px;color:#b7d4e2;margin:10px 0}
#challenge .phone-reveal{display:block;width:100%;margin:12px 0;background:#087c64;color:white;border:1px solid #8ce5cd;padding:15px;font-size:18px}
.phone-panel .good{font-weight:bold}
@keyframes msgIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:760px){.phone-case{grid-template-columns:1fr}.phone-shell{max-width:440px;margin:auto}.phone-chat{height:370px}}
@media(prefers-reduced-motion:reduce){.phone-chat{scroll-behavior:auto}#challenge .phone-bubble{animation:none}}
@media print{#snow{display:none!important}}
`;
style.textContent+="\n.phone-shell .phone-chat{height:480px}\n#challenge .phone-inbox{background:#fff;padding:0;gap:0}\n.inbox-label{font-size:12px;color:#638075;font-weight:bold;padding:14px}\n#challenge .inbox-row{display:flex;align-items:center;text-align:left;gap:12px;width:100%;background:white;color:#20362e;border:0;border-bottom:1px solid #e3e9e5;border-radius:0;margin:0;padding:14px 12px}\n#challenge .inbox-row:hover{background:#edf5f1}\n.inbox-row .phone-avatar{flex:0 0 44px;font-size:16px;font-weight:700}\n.inbox-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}\n.inbox-copy strong{font-size:15px}\n.inbox-copy>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:400;color:#65746d}\n.inbox-meta{display:flex;align-items:flex-end;flex-direction:column;gap:5px;font-size:12px;color:#53786a}\n.inbox-unread{border-radius:20px;min-width:22px;background:#169b61;color:#fff;padding:2px 5px;text-align:center}\n.inbox-read{color:#168553}\n#challenge .phone-back{background:transparent;color:white;border:0;font-size:30px;padding:0 5px;margin:0}\n#challenge .phone-bubble .message-select{display:block;background:transparent;color:inherit;border:0;font:inherit;text-align:left;padding:0;margin:0;white-space:normal;width:100%}\n#challenge .chat-photo{display:block;background:#dce5df;color:#305343;padding:0;border:0;margin:0 0 5px;width:100%;overflow:hidden;border-radius:8px}\n.chat-photo img{display:block;width:100%;max-height:230px;object-fit:contain}\n.phone-bubble .photo-credit{font-size:9px;text-align:left}\n.phone-checklist{font-size:14px;line-height:1.65;padding:10px;background:#183648;border-radius:8px;color:#a8c4d5}\n.phone-checklist .reviewed{color:#a4f8bc}\n.phone-playback p{font-size:14px;color:#b9dfcf}\n.phone-selection{border-top:1px solid #456372;margin-top:12px;padding-top:12px}\n.phone-selection label{font-weight:bold;margin:0 0 6px}\n.phone-selection select{width:100%;font-size:15px}\n.phone-selection p{font-size:14px;line-height:1.5}\n.phone-notes{font-size:13px;border:1px solid #638498;padding:10px;border-radius:8px;margin-top:10px}\n.phone-photo-dialog{background:#172b38;color:white;border:1px solid #9aacb5;border-radius:14px;max-width:min(90vw,680px);padding:18px}\n.phone-photo-dialog::backdrop{background:#000b}\n.phone-photo-dialog img{display:block;max-width:100%;max-height:65vh;margin:auto}\n.phone-photo-dialog a{color:#bce5f7;font-size:12px}\n.phone-photo-dialog button{display:block;margin:12px auto 0}\n";
style.textContent+="#challenge .phone-panel [hidden]{display:none!important}\n.phone-panel .message-slot{background:#193747;border:1px solid #426578;border-radius:10px;padding:12px;margin:10px 0}\n.phone-panel .message-slot p{margin:6px 0;line-height:1.5}\n#challenge .message-select.collectable{cursor:pointer}\n#challenge .message-select.collectable:hover{background:#9bdfb040;border-radius:6px}\n#challenge .phone-bubble:has(.message-text):hover{outline:none}\n#challenge .phone-bubble.picked{border:2px solid #158247;box-shadow:0 0 0 2px #15824744}\n#challenge .remove-message{font-size:13px;padding:6px 10px}\n#challenge .phone-panel .mission-next{width:100%;white-space:normal;margin:12px 0}\n#challenge .phone-back{min-width:40px}\n";
style.textContent+="#challenge .phone-avatar{display:block;flex:0 0 48px;width:48px;height:48px;border-radius:50%;background-size:300% 200%;background-repeat:no-repeat;box-shadow:0 1px 4px #0005;border:1px solid #fff5;overflow:hidden}\n#challenge .phone-head .phone-avatar{flex-basis:48px}\n#challenge .inbox-row .phone-avatar{flex-basis:48px}\n";
document.head.append(style);

const photos=[
{file:"Young_reindeer.jpg",credit:"Tiia Monto",license:"3.0",alt:"A young reindeer"},
{file:"Skansen,_reindeer_calf.jpg",credit:"Gerda Arendt",license:"4.0",alt:"A young reindeer calf"},
{file:"Reindeer_calf_-_geograph.org.uk_-_3701792.jpg",credit:"Jeff Collins",license:"2.0",alt:"A reindeer calf outdoors"}
];
const threads=[
{id:"unknown",name:"Old friend",color:"#64748b",messages:[
["18:05","in","Hello Santa. Are you still at the workshop?"],
["18:06","out","Yes, I’m checking the delivery list. Who is this?"],
["18:07","in","An old friend. I have a surprise for you."],
["18:08","out","Can you tell me your name? I have a lot to finish."],
["18:09","in","It won’t take long. I need your help with something."],
["18:10","in","Bring the delivery map to the old loading bay. Come alone."],
["18:11","out","Why do you need the delivery map?"]]},
{id:"mrs",name:"Mrs Claus",color:"#a44d5d",messages:[
["17:42","in","Don’t forget your scarf tonight. It’s freezing outside!"],
["17:43","out","I know, I know. I’m practically made of Christmas jumpers."],
["17:44","in","Hot chocolate is ready. Marshmallows included!"],
["17:45","out","Tempting! I still need to finish checking the delivery routes."],
["17:46","in","I found your spare gloves in the biscuit tin. Again."],
["17:47","out","That explains where they went!"],
["17:48","in","Dinner at 19:00. See you soon. ❤️"]]},
{id:"manager",name:"Workshop manager · Holly",color:"#a17736",messages:[
["17:25","in","The final toy crates are sealed. We only have the wrapping station left."],
["17:26","out","Excellent. How many presents have we packed?"],
["17:27","in","All 2,400 on this shift. The elves are celebrating with gingerbread."],
["17:28","out","Keep the delivery map locked in the office until I review it."],
["17:29","in","Understood. One of the old loading bay lights is flickering again. It was getting quite dark out there."],
["17:30","out","Thanks. I’ll check it later."],
["17:31","in","I’m heading back to the toy factory now. See you tomorrow!"]]},
{id:"keeper",name:"Reindeer keeper · Robin",color:"#756047",messages:[
["17:10","in","Comet is refusing his carrots again. He’s giving me the look."],
["17:11","out","Try a few apple slices. That usually works."],
["17:12","in","Success! He’s now trying to steal everyone else’s snacks."],
["17:13","in","Look who came to say hello!",2],
["17:14","out","Adorable! Make sure Dasher is rested for tomorrow."],
["17:15","in","All the reindeer are safely in the stable. Harnesses checked too."]]},
{id:"elf",name:"Head Elf · Pip",color:"#367c55",messages:[
["16:55","in","Toy packing is nearly finished! The wrapping machine has finally stopped eating ribbons."],
["16:55","out","Wonderful news. No more ribbon emergencies, please."],
["16:56","in","Look what the reindeer nursery sent me!",0],
["16:56","in","And here’s another little one. Look at those ears!",1],
["16:57","out","Those are brilliant. Save them for the Christmas newsletter."],
["16:58","in","Will do! The elves have voted to name the youngest Snowball."],
["16:59","out","Perfect name. Tell the team they’ve done a fantastic job."]]}
];
// Deliberately use a fixed inbox order rather than ordering by most recent message.
threads.sort((a,b)=>["mrs","elf","keeper","unknown","manager"].indexOf(a.id)-["mrs","elf","keeper","unknown","manager"].indexOf(b.id));
function el(t,cl,txt){let a=document.createElement(t);if(cl)a.className=cl;if(txt!==undefined)a.textContent=txt;return a}
function button(parent,label,fn,cl){let b=el("button",cl,label);b.type="button";b.onclick=fn;parent.append(b);return b}
function phone(){
const c=$("challenge"),state=caseState();let keep=c.querySelector(".casebar");c.replaceChildren();if(keep)c.append(keep);
c.append(el("p","case-tag","CLASSIFIED • CASE FILE 02"),el("h2",null,"Examine Santa’s phone"),el("p",null,"Open and read all five conversations. Look carefully for any suspicious messages or information that could help you find Santa."));
const layout=el("div","phone-case"),shell=el("div","phone-shell"),side=el("div","phone-panel");c.append(layout);layout.append(shell,side);
const status=el("div","phone-status");status.append(el("span",null,"18:20"),el("span",null,"▴  Wi-Fi  ▰"));shell.append(status);
const head=el("div","phone-head");shell.append(head);
const chat=el("div","phone-chat");chat.setAttribute("aria-label","Recovered messaging app");shell.append(chat);
const composer=el("div","phone-composer");composer.append(el("span",null,"Read-only forensic copy • 23 December"),el("b",null,"✓"));shell.append(composer);
let p=S.phoneInboxV3||(S.phoneInboxV3={seen:{},progress:{},selected:[],phase:"review",attempts:0,hint:false});
p.seen=p.seen||{};p.progress=p.progress||{};p.selected=Array.isArray(p.selected)?p.selected:[];const allRead=()=>threads.every(t=>p.seen[t.id]);const collecting=()=>p.phase==="collect"&&allRead();const isPicked=(id,i)=>p.selected.some(m=>m.id===id&&m.i===i);let active=null,timer=null,playing=false,notesOpen=false;
const persist=()=>localStorage.setItem(key,JSON.stringify(S));
const stop=()=>{clearTimeout(timer);timer=null;playing=false};
const phaseTitle=el("h3",null,"Stage 1 — Review the messages"),phaseInstructions=el("p",null,"Open each conversation and read the messages as they appear. Look out for suspicious requests and details that could help the investigation. Return to Chats when you finish each conversation.");side.append(phaseTitle,phaseInstructions);
const progress=el("p","phone-progress"),checklist=el("div","phone-checklist"),playback=el("div","phone-playback"),selection=el("div","phone-selection"),feedback=el("p");feedback.setAttribute("aria-live","polite");side.append(progress,checklist,playback,selection,feedback);
const beginCollect=button(side,"ALL CHATS READ — START COLLECTING EVIDENCE →",()=>{if(!allRead())return;p.phase="collect";persist();feedback.textContent="Return to the conversations and tap two useful messages.";feedback.className="";inbox()},"mission-next");
const submit=button(side,"Submit two messages",submitEvidence,"phone-reveal");
button(side,"Help me",()=>{p.hint=true;persist();feedback.className="";feedback.textContent=collecting()?"Look for the message arranging a private meeting, then a message that provides useful context about the location or delivery map.":"Read the full conversations and consider which details might help explain Santa’s disappearance."});
button(side,"Read visible messages aloud",()=>{const t=threads.find(x=>x.id===active);if(t){stop();drawPlayback();speak(t.messages.slice(0,p.progress[t.id]||0).map(m=>m[0]+" "+(m[1]==="in"?t.name:"Santa")+": "+m[2]).join(". "))}else speak("Choose a conversation from Santa’s messages.")});
button(side,"Evidence notebook",()=>{notesOpen=!notesOpen;notes.hidden=!notesOpen;drawNotes()});
const notes=el("div","phone-notes");notes.hidden=true;side.append(notes);
const nav=el("div","mission-route");c.append(nav);button(nav,"← Workshop",()=>{stop();goCase(0)});nav.append(el("strong",null,"Next case: Santa’s computer"));const next=button(nav,"",()=>{},"mission-next");bindMissionAdvance(next,1,"NEXT: INVESTIGATE SANTA’S COMPUTER →","Skip to Santa’s computer →");
function avatar(t){let a=el("span","phone-avatar");a.setAttribute("role","img");a.setAttribute("aria-label",t.name+" profile picture");a.style.backgroundImage="url(data:image/webp;base64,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)";a.style.backgroundColor=t.color;a.style.backgroundPosition=({mrs:"0% 0%",elf:"50% 0%",keeper:"100% 0%",unknown:"0% 100%",manager:"50% 100%"})[t.id]||"100% 100%";return a}
function photoSrc(photo){return "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(photo.file)+"?width=640"}
function photoView(photo){const dialog=el("dialog","phone-photo-dialog");dialog.setAttribute("aria-label",photo.alt);const img=el("img");img.src=photoSrc(photo);img.alt=photo.alt;img.referrerPolicy="no-referrer";const caption=el("p",null,photo.alt+" · illustrative photograph");const credit=el("a",null,photo.credit+" / Wikimedia Commons · CC BY-SA "+photo.license);credit.href="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(photo.file);credit.target="_blank";credit.rel="noopener";const lic=el("a",null,"Licence");lic.href="https://creativecommons.org/licenses/by-sa/"+photo.license+"/";lic.target="_blank";lic.rel="noopener";dialog.append(img,caption,credit,document.createTextNode(" · "),lic);button(dialog,"Close photograph",()=>dialog.close());dialog.addEventListener("close",()=>dialog.remove(),{once:true});c.append(dialog);dialog.showModal()}
function updateSide(){
const count=threads.filter(t=>p.seen[t.id]).length,stage=collecting();
phaseTitle.textContent=stage?"Stage 2 — Collect two messages":"Stage 1 — Review the messages";
phaseInstructions.textContent=stage?"Go back into the conversations and select two messages that could help the case: one that arranges the suspicious meeting and another that gives useful context about the meeting location or the delivery map. Tap a selected message again to remove it.":"Open each conversation and read the messages as they appear. Look out for suspicious requests and useful information. Return to Chats after each conversation.";
progress.textContent=count+" of 5 conversations reviewed";
checklist.replaceChildren();
for(const t of threads){let row=el("div",null,(p.seen[t.id]?"✓ ":"○ ")+t.name);if(p.seen[t.id])row.className="reviewed";checklist.append(row)}
beginCollect.hidden=!allRead()||stage;selection.hidden=!stage;submit.hidden=!stage;
selection.replaceChildren();
if(stage){selection.append(el("h3",null,"Message evidence bag · "+p.selected.length+"/2"));
for(let j=0;j<2;j++){const item=p.selected[j],t=threads.find(x=>x.id===item?.id),m=t?.messages[item?.i],slot=el("div","message-slot");
slot.append(el("strong",null,"Evidence "+(j+1)));slot.append(el("p",null,m?t.name+" · "+m[0]+" UTC — "+m[2]:"Empty — select a message from any conversation."));
if(m&&!state[1])button(slot,"Remove",()=>{p.selected=p.selected.filter(x=>x!==item);persist();refreshHighlights();updateSide()},"remove-message");selection.append(slot)}}
submit.disabled=!stage||p.selected.length!==2||!!state[1];submit.textContent=state[1]?"Evidence verified ✓":"Submit two messages";drawNotes()}
function drawNotes(){notes.replaceChildren(el("strong",null,"Recovered phone evidence"));for(const t of threads.filter(t=>p.seen[t.id]))notes.append(el("p",null,"Reviewed: "+t.name+" · "+t.messages.length+" messages"));if(p.verified){for(const x of p.selected){const t=threads.find(t=>t.id===x.id),m=t?.messages[x.i];if(m)notes.append(el("p",null,"Verified: "+t.name+" · "+m[0]+" UTC — "+m[2]))}notes.append(el("p",null,"Contact name does not establish sender identity."))}}
function refreshHighlights(){for(const b of chat.querySelectorAll("[data-msg-index]")){const picked=isPicked(active,Number(b.dataset.msgIndex));b.classList.toggle("picked",picked);const ctl=b.querySelector(".message-select");if(ctl){ctl.setAttribute("aria-pressed",String(picked));ctl.classList.toggle("collectable",collecting()&&!state[1])}}}

function inbox(){stop();active=null;head.replaceChildren();let title=el("div");title.append(el("b",null,"WhatsApp"),el("small",null,"Santa’s recovered messages"));head.append(title);chat.className="phone-chat phone-inbox";chat.replaceChildren(el("div","inbox-label","CHATS · 23 DECEMBER"));for(const t of threads){const last=t.messages[t.messages.length-1];let row=button(chat,"",()=>openThread(t.id),"inbox-row");let copy=el("span","inbox-copy");copy.append(el("strong",null,t.name),el("span",null,p.seen[t.id]?(t.id==="unknown"?"Conversation reviewed":last[2]):"Tap to open conversation"));let meta=el("span","inbox-meta");meta.append(el("small",null,last[0]),el("span",p.seen[t.id]?"inbox-read":"inbox-unread",p.seen[t.id]?"✓":String(t.messages.length-(p.progress[t.id]||0)||t.messages.length)));row.append(avatar(t),copy,meta)}playback.replaceChildren(el("p",null,collecting()?"Reopen any chat to collect messages.":"Open a chat to begin automatic playback."));updateSide()}
function drawPlayback(){
playback.replaceChildren();if(!active)return;const t=threads.find(x=>x.id===active),n=p.progress[active]||0,done=!!p.seen[active]&&n===t.messages.length;
playback.append(el("p",null,n+" / "+t.messages.length+" messages · "+(done?"Conversation reviewed":playing?"Playing…":"Paused")));
if(!done)button(playback,playing?"Pause playback":"Resume playback",()=>{if(playing){stop();drawPlayback()}else{playing=true;drawPlayback();schedule()}});
else {button(playback,"← Return to Chats",inbox,"phone-reveal");if(!collecting())button(playback,"Replay conversation",()=>{stop();p.progress[t.id]=0;persist();drawChat(t);playing=true;drawPlayback();schedule(500)})}
}
function schedule(delay){
clearTimeout(timer);if(!playing||!active)return;const t=threads.find(x=>x.id===active),n=p.progress[active]||0;
const wait=n===0?650:Math.max(2000,Math.min(5500,1000+t.messages[n-1][2].length*40+(t.messages[n-1][3]!==undefined?1600:0)));
timer=setTimeout(()=>{if(!c.isConnected||caseIndex!==1||!chat.isConnected||active!==t.id||!playing){stop();return}if($("game").hidden||document.hidden){schedule(800);return}if(n>=t.messages.length){p.seen[t.id]=true;stop();persist();drawPlayback();updateSide();if(allRead()&&!collecting())feedback.textContent="All five conversations reviewed. Start collecting evidence using the green button.";return}p.progress[t.id]=n+1;persist();appendMessage(t,n);drawPlayback();updateSide();schedule()},delay??wait)}

function appendMessage(t,i){const m=t.messages[i],bubble=el("div","phone-bubble "+(m[1]==="out"?"sent":"received")+(isPicked(t.id,i)?" picked":""));bubble.dataset.msgIndex=String(i);if(m[3]!==undefined){const ph=photos[m[3]],photoButton=button(bubble,"",()=>photoView(ph),"chat-photo");let img=el("img");img.src=photoSrc(ph);img.alt=ph.alt;img.referrerPolicy="no-referrer";img.onerror=()=>{img.hidden=true;photoButton.textContent="Photo attachment: "+ph.alt+" (image unavailable)"};photoButton.append(img);bubble.append(el("small","photo-credit",ph.credit+" · CC BY-SA "+ph.license))}if(collecting()&&!state[1]){const select=button(bubble,m[2],()=>{if(isPicked(t.id,i)){p.selected=p.selected.filter(x=>x.id!==t.id||x.i!==i)}else if(p.selected.length===2){feedback.className="";feedback.textContent="Your evidence bag already contains two messages. Remove one before adding another.";return}else{p.selected.push({id:t.id,i})}persist();refreshHighlights();updateSide()},"message-select collectable");select.setAttribute("aria-label","Select or remove message at "+m[0]+": "+m[2]);select.setAttribute("aria-pressed",String(isPicked(t.id,i)))}else bubble.append(el("div","message-text",m[2]));bubble.append(el("small",null,m[0]+(m[1]==="out"?"  ✓✓":"")));chat.append(bubble);chat.scrollTop=chat.scrollHeight}
function drawChat(t){chat.className="phone-chat";chat.replaceChildren(el("div","phone-day","23 December • UTC"),el("div","phone-system","Recovered messages · original timestamps"));for(let i=0;i<(p.progress[t.id]||0);i++)appendMessage(t,i)}
function openThread(id){stop();active=id;const t=threads.find(x=>x.id===id);head.replaceChildren();button(head,"‹",inbox,"phone-back");let who=el("div");who.append(el("b",null,t.name),el("small",null,"Recovered conversation"));head.append(avatar(t),who);drawChat(t);playing=!p.seen[id]||(p.progress[id]||0)<t.messages.length;drawPlayback();if(playing)schedule((p.progress[id]||0)===0?500:undefined)}
function submitEvidence(){if(state[1])return;if(threads.some(t=>!p.seen[t.id])){feedback.textContent="Review every conversation first.";return}if(!collecting()||p.selected.length!==2){feedback.textContent="Collect two messages before submitting.";return}p.attempts++;if(!collecting()||p.selected.length!==2||!isPicked("unknown",5)||!(isPicked("manager",4)||isPicked("manager",3))){persist();recordCaseFailure(1);feedback.className="bad";feedback.textContent="Not quite. Find the exact message arranging the meeting and a second message giving relevant context about the meeting location or delivery map.";return}const pts=p.hint?25:p.attempts===1?100:p.attempts===2?75:50;state[1]=true;S.done[1]=Math.max(S.done[1]||0,pts);p.verified=true;save();$("score").textContent=S.id+" • "+total()+" points • "+Object.keys(state).length+"/8 case files";$("progress").value=Object.keys(state).length;feedback.className="good";feedback.textContent="Evidence verified! +"+pts+" points. The 18:10 message arranged a secret meeting. "+(isPicked("manager",4)?"The 17:29 message provides independent context about the loading bay.":"The 17:28 message confirms how the delivery map was meant to be secured.")+" Neither message alone proves anyone’s identity or guilt.";refreshMissionGates();inbox();updateSide();for(let i=0;i<22;i++){let star=el("span",null,"✦");star.style.cssText="position:fixed;pointer-events:none;z-index:99;color:#ffe36a;left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;font-size:24px";document.body.append(star);setTimeout(()=>star.remove(),900)}}
inbox();if(state[1]){feedback.className="good";feedback.textContent="Case file already completed. Explore the recovered chats or continue. No additional points for replay."}
}
function navigation(){const c=$("challenge");if(!c||caseIndex===0||caseIndex===1)return;let n=el("div","mission-route");c.append(n);n.append(el("strong",null,caseIndex<7?"Next: "+CASES[caseIndex+1].title:"Investigation complete — choose your next activity"));bindMissionAdvance(button(n,"",()=>{},"mission-next"),caseIndex,caseIndex<7?"NEXT: "+CASES[caseIndex+1].title.toUpperCase()+" →":"OPEN CHRISTMAS CREATIVE STUDIO →",caseIndex<7?"Skip to next case →":"Skip to Christmas creative studio →")}
render=function(){before();if(caseIndex===1)phone();else navigation();const root=document.querySelector("#northScene");if(root&&!root.querySelector(".nsnow")){let snow=el("div","nsnow");snow.setAttribute("aria-hidden","true");for(let i=0;i<38;i++){let fl=el("span",null,"❄");fl.style.cssText="left:"+(i*73%100)+"%;animation-duration:"+(8+i%9)+"s;animation-delay:-"+(i%12)+"s;font-size:"+(8+i%10)+"px";snow.append(fl)}root.append(snow)}};
})();
