(()=>{
const root=$("intro");if(!root)return;
const stories=[
{label:"BREAKING NEWS",head:"SANTA IS MISSING",sub:"North Pole authorities appeal for help",kind:"breaking",text:"We're interrupting our Christmas programme with breaking news from the North Pole. Santa Claus is missing. It's the evening of the twenty-third of December, and Christmas Eve is just hours away. The elves are worried. And the North Pole needs answers."},
{label:"AT THE SCENE",head:"WORKSHOP SEALED OFF",sub:"Digital evidence left behind",kind:"workshop",text:"His workshop has been secured. Digital devices and security camera recordings may hold vital clues. But investigators do not yet know what happened, or who is responsible. The North Pole needs your help."},
{label:"SPECIAL APPEAL",head:"YOU ARE THE INVESTIGATOR",sub:"Digital Forensics Unit · Urgent recruitment",kind:"recruit",text:"You have been recruited into the North Pole's digital forensics unit. Your first job is to explore Santa's workshop, inspect objects and collect the devices that could contain digital evidence. Be careful. Not everything you find will be useful."},
{label:"MISSION BRIEFING",head:"FOLLOW THE DIGITAL TRAIL",sub:"Messages · Files · Photographs",kind:"phone",text:"Next, examine Santa's phone. Read the recovered conversations and select the messages that could help the case. Investigate deleted computer files, inspect photographs and their metadata, and review the security footage. Record your findings without altering the original evidence."},
{label:"MISSION BRIEFING",head:"TRACK THE VEHICLE",sub:"Track locations · Build a timeline",kind:"timeline",text:"Use the recovered vehicle tracker to follow the location clues. Then compare all the timestamps to reconstruct the sequence of events. Cross-check your findings and identify the strongest suspect. Remember, one suspicious message or one account name does not prove who committed a crime."},
{label:"URGENT APPEAL",head:"SAVE CHRISTMAS",sub:"Your mission begins now",kind:"final",text:"Finally, submit your rescue report and help bring Santa home. If you get stuck, use the hints and try again. After three unsuccessful attempts, you can skip that case and return to it later. You can earn points as you investigate, then create your own digital Christmas card. Good luck, investigator. Christmas is counting on you."}
];
const css=document.createElement("style");css.textContent=`
main:has(#intro:not([hidden])){max-width:1210px}
main:has(#intro:not([hidden]))>h1{display:none}
#intro.news-intro{background:linear-gradient(155deg,#13273c,#07131f);padding:clamp(12px,2.2vw,26px);border:1px solid #6c8598;box-shadow:0 18px 65px #0007}
#intro[hidden]{display:none!important}
.news-masthead{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:12px}
.news-logo{font-size:21px;font-weight:950;letter-spacing:.07em;color:#fff}
.news-logo em{font-style:normal;background:#be2439;padding:6px 9px;border-radius:5px;margin-right:8px}
.news-fiction{font-size:12px;color:#bdcbd7;letter-spacing:.08em}
.news-stage{position:relative;isolation:isolate;overflow:hidden;border:1px solid #7996a9;border-radius:12px;aspect-ratio:16/9;min-height:290px;background:#122638;display:flex;flex-direction:column;justify-content:space-between}
.news-shot{position:absolute;inset:0;z-index:-1;background-image:linear-gradient(90deg,#041321cf,#07121c33),url("workshop-360.jpg");background-position:center 55%;background-size:cover;animation:newsCamera 18s linear both}
.news-stage[data-kind="breaking"] .news-shot{background-image:linear-gradient(90deg,#07192be8,#08182b65),url("workshop-360.jpg");background-position:15% 45%}
.news-stage[data-kind="workshop"] .news-shot{background-position:54% 58%}
.news-stage[data-kind="recruit"] .news-shot{background-image:linear-gradient(90deg,#071827e8,#07182777),url("workshop-360.jpg");background-position:65% 55%}
.news-stage[data-kind="phone"] .news-shot,.news-stage[data-kind="timeline"] .news-shot{background-image:radial-gradient(ellipse at 80% 20%,#23526c,#0b2033 55%,#071420)}
.news-stage[data-kind="final"] .news-shot{background-image:linear-gradient(90deg,#081e37e8,#0b243d33),url("workshop-360.jpg");background-position:0% 40%}
@keyframes newsCamera{from{transform:scale(1)}to{transform:scale(1.07)}}
.news-scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 3px,#00000009 4px);z-index:-1}
.news-topline{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:16px}
.news-live{background:#c9213a;padding:7px 12px;letter-spacing:.12em;font-size:13px;font-weight:900;box-shadow:0 3px 12px #0006}
.news-dateline{font:700 12px system-ui;background:#091929ca;padding:8px 11px;color:#e0ebf2}
.news-center{padding:clamp(12px,3vw,36px);display:flex;align-items:center;gap:24px;flex:1}
.news-copy{max-width:78%;z-index:1;animation:newsEnter .4s ease-out both}
.news-copy small{color:#ffda90;font-weight:800;font-size:clamp(11px,1.4vw,16px);letter-spacing:.12em}
.news-copy h2{font-size:clamp(27px,5.4vw,64px);font-weight:950;line-height:1.02;letter-spacing:-.035em;margin:8px 0 14px;text-shadow:0 4px 10px #0008}
.news-copy p{font-size:clamp(13px,2vw,21px);color:#dce9f2;margin:0;line-height:1.35}
@keyframes newsEnter{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:translateX(0)}}
.news-graphic{margin-left:auto;flex:0 0 29%;max-width:29%;color:#b8e4f4;filter:drop-shadow(0 0 15px #7dd3fc66)}
.news-graphic svg{display:block;width:100%;height:auto}
.news-bottom{position:relative;background:linear-gradient(90deg,#bc2337 0 9%,#122b46 9% 100%);box-shadow:0 -6px 25px #0007}
.news-lower{display:flex;align-items:center;gap:12px;padding:9px 16px;font-weight:900;font-size:clamp(13px,2.1vw,20px);border-top:2px solid #f5d59b}
.news-lower span{font-size:11px;background:#b51c31;color:white;padding:5px 8px;white-space:nowrap}
.news-ticker{background:#091722;white-space:nowrap;overflow:hidden;font-size:12px;color:#c1d6e5;letter-spacing:.07em;padding:7px 12px}
.news-ticker span{display:inline-block;animation:tickerMove 28s linear infinite;padding-right:50px}
@keyframes tickerMove{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
.news-caption{background:#050d16;border-radius:8px;margin:10px 0;padding:14px 16px;line-height:1.55;min-height:85px;color:#f2f5f7;font-size:16px;border:1px solid #30485b}
.news-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}
.news-controls button{font-size:15px;margin:0}
#intro .news-play{background:#b9253a;color:white;border:1px solid #ff9aa8;padding:13px 20px;font-size:18px}
.news-progress{height:7px;background:#2b3c4a;overflow:hidden;border-radius:8px;margin:10px 0}
.news-progress div{height:100%;background:#ffd38a;transition:width .25s}
.news-foot{border-top:1px solid #456273;padding-top:15px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.news-foot p{font-size:14px;color:#c4d7e7;margin:0;max-width:570px}
#intro .news-begin{background:#158247;color:white;border:2px solid #a4eac0;font-size:18px;padding:14px 20px;margin:0}
.news-transcript{font-size:14px;line-height:1.6;color:#cdddeb;margin:12px 0}
.news-transcript summary{cursor:pointer;font-weight:bold}
.news-transcript p{margin:10px 0}
.news-help{font-size:13px;color:#bed2df;min-height:1.2em}
@media(max-width:650px){.news-stage{min-height:310px;aspect-ratio:auto}.news-copy{max-width:85%}.news-graphic{flex:0 0 23%;max-width:23%}.news-center{gap:5px}.news-caption{min-height:0}}
@media(prefers-reduced-motion:reduce){.news-shot,.news-copy,.news-ticker span{animation:none!important}}
`;document.head.append(css);
function el(t,c,text){let n=document.createElement(t);if(c)n.className=c;if(text!==undefined)n.textContent=text;return n}
function btn(p,t,fn,c){let b=el("button",c,t);b.type="button";b.onclick=fn;p.append(b);return b}
root.classList.add("news-intro");root.replaceChildren();
const mast=el("div","news-masthead"),logo=el("div","news-logo");logo.innerHTML="<em>NPN</em> NORTH POLE NEWS";mast.append(logo,el("div","news-fiction","FICTIONAL CLASSROOM BROADCAST"));root.append(mast);
const stage=el("div","news-stage");stage.dataset.kind="breaking";root.append(stage);
const shot=el("div","news-shot"),scan=el("div","news-scan"),top=el("div","news-topline"),live=el("span","news-live","BREAKING NEWS");top.append(live,el("span","news-dateline","23 DECEMBER · NORTH POLE · UTC"));stage.append(shot,scan,top);
const center=el("div","news-center"),copy=el("div","news-copy"),tag=el("small"),title=el("h2"),sub=el("p"),graphic=el("div","news-graphic");copy.append(tag,title,sub);center.append(copy,graphic);stage.append(center);
const bottom=el("div","news-bottom"),lower=el("div","news-lower"),lowerTag=el("span",null,"NEWS ALERT"),headline=el("strong"),ticker=el("div","news-ticker"),tickerText=el("span",null,"NORTH POLE NEWS  •  CHRISTMAS EVE APPROACHING  •  DIGITAL FORENSICS UNIT APPEALS FOR HELP  •  INVESTIGATORS NEEDED     •     NORTH POLE NEWS  •  CHRISTMAS EVE APPROACHING  •  DIGITAL FORENSICS UNIT APPEALS FOR HELP  •  INVESTIGATORS NEEDED");lower.append(lowerTag,headline);ticker.append(tickerText);bottom.append(lower,ticker);stage.append(bottom);
const caption=el("div","news-caption","Press Play briefing to hear the breaking news report and receive your mission.");root.append(caption);
const bar=el("div","news-progress"),fill=el("div");fill.style.width="0%";bar.append(fill);root.append(bar);
let playing=false,ended=false,muted=false,index=0,serial=0,timer=null,remaining=0,started=0,context=null;
const controls=el("div","news-controls");root.append(controls);
const play=btn(controls,"▶ Play briefing",()=>playing?pause():startPlayback(),"news-play");
btn(controls,"↶ Replay",()=>{stop();index=0;ended=false;startPlayback(true)});
const audio=btn(controls,"Sound: on",()=>{muted=!muted;audio.textContent=muted?"Sound: off":"Sound: on";if(playing){cancelSegment();showSegment()}});
const counter=el("span","news-help","News report · 6 scenes");controls.append(counter);
const help=el("p","news-help","Sound starts after you press Play. Captions are always available.");root.append(help);
const transcript=el("details","news-transcript");transcript.append(el("summary",null,"Read full briefing instead"));for(const s of stories)transcript.append(el("p",null,s.text));root.append(transcript);
const foot=el("div","news-foot");root.append(foot);foot.append(el("p",null,"Your mission is saved on this device only. No class code, account or live leaderboard is required."));
const begin=btn(foot,"BEGIN INVESTIGATION →",()=>{stop();start(false)},"news-begin");
if(Object.keys(caseState()).length||S.scene360||S.phoneInboxV3){btn(foot,"Resume saved investigation",()=>{stop();start(true)},"news-begin");begin.textContent="START NEW INVESTIGATION →"}
function drawGraphic(kind){const shapes={
recruit:'<path d="M60 9 104 26v36c0 28-21 45-44 56C37 107 16 90 16 62V26Z" fill="#122c3d" stroke="currentColor" stroke-width="3"/><path d="M42 57 56 72 81 41" fill="none" stroke="#ffda92" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
phone:'<rect x="32" y="8" width="56" height="104" rx="11" fill="#112d41" stroke="currentColor" stroke-width="3"/><path d="M40 30h40v24H56l-8 8v-8h-8Z" fill="#66b6ac"/><path d="M45 72h30M45 82h24" stroke="#cceafb" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="102" r="3" fill="#ffda92"/>',
timeline:'<path d="M20 15v90" stroke="currentColor" stroke-width="3"/><g fill="#ffda92"><circle cx="20" cy="25" r="6"/><circle cx="20" cy="60" r="6"/><circle cx="20" cy="95" r="6"/></g><g fill="#b8e4f4"><rect x="35" y="20" width="66" height="8" rx="4"/><rect x="35" y="55" width="54" height="8" rx="4"/><rect x="35" y="90" width="73" height="8" rx="4"/></g>'};graphic.innerHTML=shapes[kind]?'<svg viewBox="0 0 120 125" aria-hidden="true">'+shapes[kind]+'</svg>':''}
function renderScene(){let s=stories[index];stage.dataset.kind=s.kind;tag.textContent=s.label;title.textContent=s.head;sub.textContent=s.sub;headline.textContent=s.head;drawGraphic(s.kind);caption.textContent=s.text;copy.style.animation="none";void copy.offsetWidth;copy.style.animation="";shot.style.animation="none";void shot.offsetWidth;shot.style.animation="";fill.style.width=((index+(ended?1:0))/stories.length*100)+"%";counter.textContent="Scene "+(index+1)+" of "+stories.length}
function cancelSegment(){serial++;clearTimeout(timer);timer=null;if("speechSynthesis"in window)speechSynthesis.cancel()}
function stop(){playing=false;cancelSegment();play.textContent=ended?"▶ Replay briefing":"▶ Play briefing"}
function pause(){playing=false;cancelSegment();play.textContent="▶ Resume briefing";help.textContent="Paused. Resume to hear the current scene again."}
function finish(){playing=false;ended=true;cancelSegment();fill.style.width="100%";play.textContent="▶ Replay briefing";counter.textContent="Briefing complete";help.textContent="Your mission is ready. Begin the investigation below.";begin.focus({preventScroll:true})}
function advance(token){if(!playing||token!==serial)return;cancelSegment();if(index===stories.length-1){finish();return}index++;showSegment()}
function voiceRank(v){let n=v.name.toLowerCase(),british=v.lang.toLowerCase()==="en-gb";return (british?90:0)+(/natural|neural|premium|enhanced/.test(n)?180:0)+(/online/.test(n)?65:0)+(/sonia|ryan|libby|maisie|google uk/.test(n)?30:0)+(/english/.test(n)?5:0)-(/espeak|compact|desktop|default/.test(n)?40:0)}
let preferredVoice="";
const voiceLabel=el("label",null,"Narrator voice "),voiceSelect=el("select");voiceSelect.setAttribute("aria-label","Choose news narrator voice");voiceSelect.style.cssText="max-width:290px;font-size:13px;padding:8px";voiceLabel.style.cssText="display:inline-flex;align-items:center;gap:7px;font-size:13px;margin:0";voiceLabel.append(voiceSelect);controls.append(voiceLabel);
function refreshVoices(){if(!("speechSynthesis"in window)){voiceLabel.hidden=true;return}const list=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith("en")).sort((a,b)=>voiceRank(b)-voiceRank(a));voiceSelect.replaceChildren();let auto=el("option",null,"Best available natural English");auto.value="";voiceSelect.append(auto);for(const v of list){let o=el("option",null,v.name+" · "+v.lang);o.value=v.voiceURI;voiceSelect.append(o)}voiceSelect.value=list.some(v=>v.voiceURI===preferredVoice)?preferredVoice:"";voiceLabel.hidden=!list.length}
voiceSelect.onchange=()=>{preferredVoice=voiceSelect.value;if(playing){cancelSegment();showSegment()}};
if("speechSynthesis"in window){refreshVoices();speechSynthesis.addEventListener("voiceschanged",refreshVoices)}
function getVoice(){if(!("speechSynthesis"in window))return null;const voices=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith("en"));return voices.find(v=>v.voiceURI===preferredVoice)||voices.sort((a,b)=>voiceRank(b)-voiceRank(a))[0]||null}
function showSegment(){if(!playing)return;renderScene();const s=stories[index],token=++serial;let seconds=Math.max(8,s.text.split(/\s+/).length/2.35+1);const fallback=()=>{clearTimeout(timer);timer=setTimeout(()=>advance(token),seconds*1000)};fallback();
if(!muted&&"speechSynthesis"in window){try{const u=new SpeechSynthesisUtterance(s.text);u.lang="en-GB";u.rate=.94;u.pitch=1;const voice=getVoice();if(voice){u.voice=voice;u.lang=voice.lang;u.rate=/natural|neural|premium|enhanced|online/i.test(voice.name)?.99:.94;}u.onstart=()=>{if(token!==serial)return;clearTimeout(timer);timer=setTimeout(()=>advance(token),Math.max(20,seconds*2)*1000)};u.onend=()=>{if(token===serial&&playing){clearTimeout(timer);timer=setTimeout(()=>advance(token),650)}};u.onerror=()=>{if(token===serial&&playing){help.textContent="Audio unavailable on this device. Follow the on-screen captions.";fallback()}};speechSynthesis.speak(u)}catch(e){help.textContent="Audio unavailable on this device. Follow the captions."}}}
function chime(){if(muted)return;try{let C=window.AudioContext||window.webkitAudioContext;if(!C)return;context=context||new C();context.resume().catch(()=>{});let now=context.currentTime;[392,523.25,659.25,523.25].forEach((hz,i)=>{let osc=context.createOscillator(),g=context.createGain();osc.type="triangle";osc.frequency.value=hz;let t=now+i*.15;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.24);osc.connect(g);g.connect(context.destination);osc.start(t);osc.stop(t+.26)})}catch(e){}}
function startPlayback(replay=false){if(ended||replay){index=0;ended=false}cancelSegment();playing=true;play.textContent="Ⅱ Pause briefing";help.textContent=muted?"Captions only. Sound is off.":"Playing news report with captions.";if(index===0)chime();showSegment()}
renderScene();caption.textContent="Press Play briefing to hear the breaking news report and receive your mission.";
window.addEventListener("pagehide",stop);
})();
