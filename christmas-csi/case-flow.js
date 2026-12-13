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
document.head.append(style);
const messages=[
["18:05","in","Hello Santa. Are you still at the workshop?"],
["18:06","out","Yes, I’m checking the delivery list. Who is this?"],
["18:07","in","An old friend. I have a surprise for you."],
["18:08","out","Can you tell me your name? I have a lot to finish."],
["18:09","in","It won’t take long. I need your help with something."],
["18:10","in","Bring the delivery map to the old loading bay. Come alone."],
["18:11","out","Why do you need the delivery map?"]
];
function el(t,cl,txt){let a=document.createElement(t);if(cl)a.className=cl;if(txt!==undefined)a.textContent=txt;return a}
function button(parent,label,fn,cl){let b=el("button",cl,label);b.type="button";b.onclick=fn;parent.append(b);return b}
function phone(){
const c=$("challenge"),state=caseState();let keep=c.querySelector(".casebar");c.replaceChildren();if(keep)c.append(keep);
c.append(el("p","case-tag","CLASSIFIED • CASE FILE 02"),el("h2",null,"Examine Santa’s phone"),el("p",null,"Read the recovered conversation in order. Identify the message that arranged a suspicious meeting."));
let layout=el("div","phone-case"),shell=el("div","phone-shell"),side=el("div","phone-panel");c.append(layout);layout.append(shell,side);
let status=el("div","phone-status");status.append(el("span",null,"18:11"),el("span",null,"▴  Wi-Fi  ▰"));shell.append(status);
let head=el("div","phone-head"),avatar=el("div","phone-avatar","?"),who=el("div");who.append(el("b",null,"Unknown contact"),el("small",null,"Recovered WhatsApp-style chat"));head.append(avatar,who);shell.append(head);
let chat=el("div","phone-chat");chat.setAttribute("role","log");chat.setAttribute("aria-label","Recovered messages in chronological order");shell.append(chat);
let composer=el("div","phone-composer");composer.append(el("span",null,"Read-only forensic copy"),el("b",null,"✓"));shell.append(composer);
let p=S.phoneCase||(S.phoneCase={shown:1,selected:-1,attempts:0,hint:false});p.shown=Math.max(1,Math.min(messages.length,p.shown||1));
side.append(el("h3",null,"Investigator’s task"),el("p",null,"Reveal each message and read it carefully. Once you have read the whole conversation, select the message that is the strongest evidence of a suspicious meeting."));
let progress=el("p","phone-progress");side.append(progress);
let reveal=button(side,"Reveal next message ↓",()=>{if(p.shown<messages.length){p.shown++;save();drawChat(true)}},"phone-reveal");
let chosenText=el("p",null,"No message selected."),feedback=el("p");feedback.setAttribute("aria-live","polite");side.append(chosenText,feedback);
let submit=button(side,"Submit selected message",()=>{if(state[1]){feedback.className="good";feedback.textContent="Case file complete. No extra points.";return}if(p.shown<messages.length){feedback.textContent="Read all the messages first.";return}if(p.selected<0){feedback.textContent="Click a message bubble to select evidence.";return}p.attempts++;if(p.selected!==5){save();feedback.className="bad";feedback.textContent="Not quite. Which message requests a specific place and secrecy?";return}let pts=p.hint?25:p.attempts===1?100:p.attempts===2?75:50;state[1]=true;S.done[1]=Math.max(S.done[1]||0,pts);save();$("score").textContent=S.id+" • "+total()+" points • "+Object.keys(state).length+"/8 case files";$("progress").value=Object.keys(state).length;feedback.className="good";feedback.textContent="Evidence verified! +"+pts+" points. The 18:10 message arranged a secret meeting. It does not prove who sent it.";next.textContent="NEXT: RECOVER DELETED FILES →";next.className="mission-next";submit.disabled=true;for(let i=0;i<18;i++){let star=el("span",null,"✦");star.style.cssText="position:fixed;pointer-events:none;z-index:99;color:#ffe36a;left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;font-size:24px";document.body.append(star);setTimeout(()=>star.remove(),900)}});
button(side,"Help me",()=>{p.hint=true;save();feedback.textContent="Look for a request to bring something valuable to a specific location and come alone."});
button(side,"Read visible messages aloud",()=>speak(messages.slice(0,p.shown).map(m=>(m[1]==="in"?"Unknown contact: ":"Santa: ")+m[2]).join(". ")));
const nav=el("div","mission-route");c.append(nav);button(nav,"← Workshop",()=>goCase(0));nav.append(el("strong",null,"Next case: Deleted files"));let next=button(nav,state[1]?"NEXT: RECOVER DELETED FILES →":"Skip to deleted files →",()=>goCase(2),"mission-next");
function drawChat(scroll){chat.replaceChildren(el("div","phone-day","23 December • UTC"),el("div","phone-system","Recovered messages • read-only evidence"));messages.slice(0,p.shown).forEach((m,i)=>{let b=button(chat,m[2],()=>{if(p.shown<messages.length){feedback.textContent="Read the remaining messages before selecting your evidence.";return}p.selected=i;save();drawChat(false)},"phone-bubble "+(m[1]==="out"?"sent":"received")+(p.selected===i?" picked":""));b.append(el("small",null,m[0]+(m[1]==="out"?"  ✓✓":"")));b.setAttribute("aria-pressed",String(p.selected===i))});progress.textContent=p.shown+" of "+messages.length+" messages revealed";reveal.disabled=p.shown===messages.length;reveal.textContent=reveal.disabled?"All messages revealed ✓":"Reveal next message ↓";submit.disabled=p.shown<messages.length||!!state[1];chosenText.textContent=p.selected>=0?"Selected: "+messages[p.selected][0]+" — "+messages[p.selected][2]:"Select a message after reading the conversation.";if(scroll)chat.scrollTop=chat.scrollHeight}
drawChat(true);if(state[1]){feedback.className="good";feedback.textContent="Case file complete. You can review the conversation or move on."}
}
function navigation(){const c=$("challenge");if(!c||caseIndex===0||caseIndex===1)return;let n=el("div","mission-route");c.append(n);n.append(el("strong",null,caseIndex<7?"Next: "+CASES[caseIndex+1].title:"Investigation complete — choose your next activity"));button(n,caseIndex<7?"NEXT: "+CASES[caseIndex+1].title.toUpperCase()+" →":"OPEN CHRISTMAS CREATIVE STUDIO →",()=>caseIndex<7?goCase(caseIndex+1):showStudio(),"mission-next")}
render=function(){before();if(caseIndex===1)phone();else navigation();const root=document.querySelector("#northScene");if(root&&!root.querySelector(".nsnow")){let snow=el("div","nsnow");snow.setAttribute("aria-hidden","true");for(let i=0;i<38;i++){let fl=el("span",null,"❄");fl.style.cssText="left:"+(i*73%100)+"%;animation-duration:"+(8+i%9)+"s;animation-delay:-"+(i%12)+"s;font-size:"+(8+i%10)+"px";snow.append(fl)}root.append(snow)}};
})();
