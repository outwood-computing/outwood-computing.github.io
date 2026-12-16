// Deploy from a school-approved Google Apps Script account.
// Run setupWhiteboards once, copy the key from the execution log.
function setupWhiteboards(){
  var p=PropertiesService.getScriptProperties();
  if(!p.getProperty('ADMIN_KEY'))p.setProperty('ADMIN_KEY',Utilities.getUuid()+Utilities.getUuid());
  console.log('Teacher access key: '+p.getProperty('ADMIN_KEY'));
}
function teacherAuth_(key){
  var stored=PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if(!stored || key!==stored)throw new Error('Incorrect teacher access key.');
}
function createSession(key){
  teacherAuth_(key);
  var code=Utilities.getUuid().replace(/-/g,'').slice(0,16).toUpperCase();
  var c=CacheService.getScriptCache();
  c.put('session:'+code,JSON.stringify({expires:Date.now()+7200000,ids:[]}),7200);
  return {code:code,expires:Date.now()+7200000,url:ScriptApp.getService().getUrl()};
}
function sessionInfo_(code){
  if(!/^[A-F0-9]{16}$/.test(code||''))return null;
  var raw=CacheService.getScriptCache().get('session:'+code);
  if(!raw)return null;
  var m=JSON.parse(raw);return m.expires>Date.now()?m:null;
}
function doPost(e){
  try{
    var raw=e.postData.contents;if(raw.length>95000)throw new Error('Too large');
    var d=JSON.parse(raw),code=String(d.code||'').toUpperCase(),id=String(d.id||'');
    var presence=d.kind==='presence';
    if(!/^[a-zA-Z0-9-]{12,64}$/.test(id)||(!presence&&!/^L\d+S\d+Q\d+$/.test(d.task||'')))throw new Error('Invalid');
    if(!presence&&(typeof d.image!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.image)||d.image.length>85000))throw new Error('Invalid image');
    var lock=LockService.getScriptLock();lock.waitLock(3000);
    try{
      var m=sessionInfo_(code);if(!m)throw new Error('Session expired');
      var c=CacheService.getScriptCache(),ttl=Math.max(1,Math.ceil((m.expires-Date.now())/1000));
      if(m.ids.indexOf(id)<0){if(m.ids.length>=60)throw new Error('Class full');m.ids.push(id);c.put('session:'+code,JSON.stringify(m),ttl);}
      var previous=c.get('board:'+code+':'+id),board=previous?JSON.parse(previous):{id:id,task:'',prompt:'',image:'',drawingUpdated:0};
      board.name=String(d.name||'Pupil').trim().slice(0,24);board.updated=Date.now();board.activity=String(d.activity||'Lesson site').slice(0,150);
      if(!presence){board.task=d.task;board.prompt=String(d.prompt||'').slice(0,150);board.image=d.image;board.drawingUpdated=Date.now();}
      c.put('board:'+code+':'+id,JSON.stringify(board),ttl);
    }finally{lock.releaseLock()}
    return ContentService.createTextOutput('OK');
  }catch(err){return ContentService.createTextOutput('Not accepted');}
}
function readBoards(key,code,since){
  teacherAuth_(key);var m=sessionInfo_(code);if(!m)throw new Error('Session ended or expired.');
  var c=CacheService.getScriptCache(),keys=m.ids.map(function(id){return 'board:'+code+':'+id}),values=keys.length?c.getAll(keys):{},boards=[];
  keys.forEach(function(k){if(values[k]){var b=JSON.parse(values[k]);if(b.updated>=Number(since||0))boards.push(b);}});
  return {boards:boards,ids:m.ids,now:Date.now(),expires:m.expires,url:ScriptApp.getService().getUrl()};
}
function endSession(key,code){
  teacherAuth_(key);var lock=LockService.getScriptLock();lock.waitLock(3000);
  try{var m=sessionInfo_(code),c=CacheService.getScriptCache();if(m)c.removeAll(m.ids.map(function(id){return 'board:'+code+':'+id}));c.remove('session:'+code);}finally{lock.releaseLock()}
  return true;
}
function doGet(){
  return HtmlService.createHtmlOutput(teacherPage()).setTitle('Live classroom whiteboards');
}
function teacherPage(){return '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{font:16px system-ui;background:#f1ecfb;color:#30234a;margin:0}header{background:#512694;color:white;padding:18px 4%}main{width:96%;margin:20px auto}section{background:white;border:1px solid #d3c2ea;border-radius:14px;padding:16px;margin:12px 0}input,button,select{font:inherit;padding:10px;border:1px solid #ad9ac7;border-radius:8px}button{background:#672db0;color:white;font-weight:bold;cursor:pointer}button.secondary{background:white;color:#512694}button:disabled{opacity:.55}input{max-width:100%}.row{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.board{background:white;border:2px solid #d6c6ed;border-radius:12px;overflow:hidden;cursor:pointer}.board h3,.board p{margin:8px 12px}.board img{width:100%;display:block;background:white;aspect-ratio:20/7;object-fit:contain}.board p{font-size:13px;color:#655775}.board .waiting{aspect-ratio:20/7;display:grid;place-items:center;background:#f7f4fc;color:#625676;text-align:center;padding:8px}.board .activity{font-weight:700;color:#512694}.board .presence{color:#257246;font-weight:700}.board .stale{color:#775d34}#join{width:min(100%,850px)}#status{font-weight:bold}dialog{width:min(92vw,1000px);border:2px solid #672db0;border-radius:15px}dialog img{width:100%}dialog::backdrop{background:#251a45aa}.hidden,[hidden]{display:none!important}</style></head><body><header><h1>Live classroom whiteboards</h1><p>Computational Thinking Academy · Teacher view</p></header><main><section><label>Teacher access key <input id="key" type="password" autocomplete="off"></label> <button id="create">Start class</button> <label>Resume class code <input id="resume" maxlength="16"></label> <button class="secondary" id="reconnect">Reconnect</button><p>Use the key from your Apps Script setup. Pupils never need this key.</p></section><section id="session" hidden><div class="row"><h2 id="code"></h2><button class="secondary" id="copy">Copy pupil link</button><button class="secondary" id="end">End class &amp; clear boards</button></div><label>Open pupils at <select id="startAt"><option value="lesson-1-3">Abstraction — Task 3</option><option value="lesson-1-1">Abstraction — Task 1 (whiteboard)</option><option value="lesson-1-0">Abstraction — Bell task</option><option value="lesson-1-2">Abstraction — Task 2</option><option value="lesson-1-4">Abstraction — Task 4</option><option value="">All lessons</option></select></label><input id="join" readonly aria-label="Pupil join link"><p>Share this link in Google Classroom. Ask pupils to use their assigned initials or classroom number, not full names.</p><div class="row"><b id="count">0 pupils</b><label>Filter activity <select id="filter"><option value="">All activities</option></select></label><label>Grid size <select id="size"><option value="220">Compact</option><option value="340">Large</option><option value="480">Extra large</option></select></label></div></section><p id="status" role="status">Start a class to see boards.</p><div id="grid" class="grid"></div><dialog id="zoom"><button id="close">Close</button><h2 id="zoomtitle"></h2><img id="zoomimg" alt="Enlarged pupil whiteboard"></dialog></main><script>'+teacherClient()+'</script></body></html>';}
function teacherClient(){return 'var $=id=>document.getElementById(id),code="",key="",endpoint="",since=0,boards=new Map(),busy=false,timer=null,zoomId=null;function status(t){$("status").textContent=t}function error(e){busy=false;status(e.message||String(e))}function begin(c,url){code=c;since=0;boards.clear();$("session").hidden=false;$("code").textContent="Class code: "+code;endpoint=url;makeLink();clearInterval(timer);poll();timer=setInterval(poll,3000)}function makeLink(){var hash=$("startAt").value;$("join").value="https://outwood-computing.github.io/computational-thinking/?wb="+encodeURIComponent(endpoint)+"&class="+encodeURIComponent(code)+(hash?"#"+hash:"")}$("startAt").onchange=makeLink;$("create").onclick=()=>{key=$("key").value.trim();google.script.run.withSuccessHandler(r=>begin(r.code,r.url)).withFailureHandler(error).createSession(key)};$("reconnect").onclick=()=>{key=$("key").value.trim();var c=$("resume").value.trim().toUpperCase();google.script.run.withSuccessHandler(r=>{begin(c,r.url)}).withFailureHandler(error).readBoards(key,c,0)};function poll(){if(!code||busy)return;busy=true;var current=code;google.script.run.withSuccessHandler(r=>{busy=false;if(code!==current)return;r.boards.forEach(b=>boards.set(b.id,b));since=r.now-1000;render();status("Updated "+new Date().toLocaleTimeString()+" · refresh every 3 seconds")}).withFailureHandler(error).readBoards(key,code,since)}function render(){var tasks=new Map();boards.forEach(b=>{if(b.task)tasks.set(b.task,b.prompt)});var select=$("filter"),old=select.value;select.replaceChildren(new Option("All activities",""));tasks.forEach((p,t)=>select.add(new Option(p,t)));select.value=tasks.has(old)?old:"";var grid=$("grid");grid.replaceChildren();var list=[...boards.values()].filter(b=>!select.value||b.task===select.value).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));$("count").textContent=boards.size+" joined · "+[...boards.values()].filter(b=>Date.now()-b.updated<45000).length+" active · "+[...boards.values()].filter(b=>b.image).length+" whiteboards";list.forEach(b=>{var tile=document.createElement("article");tile.className="board";tile.tabIndex=0;var h=document.createElement("h3"),im=document.createElement(b.image?"img":"div"),p=document.createElement("p"),activity=document.createElement("p"),presence=document.createElement("p");h.textContent=b.name;activity.className="activity";activity.textContent=b.activity||"Lesson site";presence.className=Date.now()-b.updated<45000?"presence":"stale";presence.textContent=(Date.now()-b.updated<45000?"Active":"Last seen")+" · "+new Date(b.updated).toLocaleTimeString();if(b.image){im.src=b.image;im.alt="Whiteboard from "+b.name;p.textContent="Latest board: "+b.prompt;}else{im.className="waiting";im.textContent="Joined lesson · no whiteboard yet";}tile.append(h,activity,im,presence,p);var open=()=>{if(!b.image)return;zoomId=b.id;$("zoomtitle").textContent=b.name+" — "+b.prompt;$("zoomimg").src=b.image;if(!$("zoom").open)$("zoom").showModal()};tile.onclick=open;tile.onkeydown=e=>{if(e.key==="Enter")open()};grid.append(tile)});if(zoomId&&$("zoom").open&&boards.has(zoomId))$("zoomimg").src=boards.get(zoomId).image} $("filter").onchange=render;$("size").onchange=()=>{$("grid").style.gridTemplateColumns="repeat(auto-fit,minmax("+$("size").value+"px,1fr))"};$("close").onclick=()=>{$("zoom").close();zoomId=null};$("copy").onclick=()=>{$("join").select();try{document.execCommand("copy")}catch(e){}};$("end").onclick=()=>{if(!confirm("End this class and clear all shared drawings?"))return;google.script.run.withSuccessHandler(()=>{clearInterval(timer);code="";boards.clear();$("session").hidden=true;render();status("Class ended.")}).withFailureHandler(error).endSession(key,code)};';}
