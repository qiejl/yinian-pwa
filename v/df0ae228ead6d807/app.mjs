import * as db from "./storage.mjs";
import {createDevice} from "./device.mjs";
import {todayGuide} from "./rules.mjs";
import {signUI} from "./sign.mjs";
import {jiaoUI} from "./jiao.mjs";
import {tarotUI} from "./tarot.mjs";

const main=document.querySelector("#app"), layer=document.querySelector("#layer"), notice=document.querySelector("#notice");
const asset=path=>new URL("./assets/"+path,import.meta.url).href;
const readMemo=new Map();
function data(path){
  if(!readMemo.has(path)){
    const pending=fetch(asset(path)).then(r=>{if(!r.ok)throw Error(path+" "+r.status);return path.endsWith(".txt")?r.text():r.json();});
    readMemo.set(path,pending);pending.catch(()=>readMemo.delete(path));
  }
  return readMemo.get(path);
}
const esc=value=>String(value??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]);
const picture=(path,cls="",alt="")=>'<img class="'+cls+'" src="'+asset(path)+'" alt="'+esc(alt)+'" decoding="async">';
const btn=(label,action,value="",cls="button")=>'<button type="button" class="'+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+label+'</button>';
const cup=flat=>picture("art/v5_"+(flat?"flat":"curved")+"_up.png");
const pair=faces=>'<span class="pair" aria-hidden="true">'+cup(faces[0])+cup(faces[1])+'</span>';
const gear='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 3-.7 2.2-2 .8-2.1-1-2.1 2.1 1 2.1-.8 2L1 12l.5 2.8 2.2.5.8 2-1 2 2.1 2.1 2.1-1 2 .8.7 2.1h3l.7-2.1 2-.8 2.1 1 2.1-2.1-1-2 .8-2 2.2-.5.5-2.8-2.2-.8-.8-2 1-2.1L19 5l-2.1 1-2-.8-.7-2.2z"/><circle cx="12" cy="12.5" r="3.5"/></svg>';
const settingButton='<button type="button" class="icon" aria-label="设置" data-action="settings">'+gear+'</button>';
const top=(title,extra="")=>'<header class="top">'+btn("‹","back","","icon back")+'<h1>'+title+'</h1><div class="top-actions">'+extra+settingButton+'</div></header>';
const traditional=value=>String(value??"").replace(/[签灵关观黄吕妈财济车诸圣帅泽禅师谱]/g,ch=>({
  签:"籤",灵:"靈",关:"關",观:"觀",黄:"黃",吕:"呂",妈:"媽",财:"財",济:"濟",车:"車",诸:"諸",圣:"聖",帅:"帥",泽:"澤",禅:"禪",师:"師",谱:"譜"
})[ch]);

let settings={music:true,audio:true,haptics:true,shake:true,installDismissed:false};
let core, events, screen={kind:"home"}, seq=0, lastToast, offline="等待离线缓存", progress=false;
const views=new Map();
const device=createDevice({asset,getSettings:()=>settings,onShake:()=>{if(!layer.firstChild)void run("shake");}});
const env={asset,data,esc,picture,btn,top,pair,traditional,db,device,go,show,toast,profile,title,favorite,job,writeHistory,finish,
  current:()=>screen,conf:()=>core,settings:()=>settings,motionHint};
const modules={sign:signUI(env),jiao:jiaoUI(env),tarot:tarotUI(env)};
const modes={sign:"神明靈籤",jiao:"擲筊問事",tarot:"塔羅秘境"};

function toast(text){
  notice.textContent=text;clearTimeout(lastToast);lastToast=setTimeout(()=>notice.textContent="",3600);
}
function show(title,content){
  layer.innerHTML='<div class="sheet-bg"><section class="sheet" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="sheet-head"><h2>'+esc(title)+'</h2>'+btn("关闭","close","","icon")+'</div>'+content+'</section></div>';
  layer.querySelector("button")?.focus({preventScroll:true});
}
function title(id){
  const deity=core.deities[id];
  return '<div class="title-row"><h1 class="classical">'+esc(deity.title)+'</h1><button class="icon muted" data-action="profile" data-value="'+id+'" aria-label="神明介绍">ⓘ</button></div>';
}
function profile(id){
  const d=core.deities[id];
  const dates=(d.festivals??events.filter(e=>e.deity_id===id&&e.enabled&&e.verification_status==="verified").map(e=>({...e,reason:e.name})))
    .map(f=>'<p class="small">农历'+f.month+'月'+f.day+'日 · '+esc(f.reason.replace(/^今逢/,""))+(f.source?' · '+esc(f.source):'')+'</p>').join("");
  show(d.title,'<p>'+esc(d.life)+'</p><p>'+esc(d.duties)+'</p>'+(d.temple?'<p class="classical">'+esc(d.temple)+'</p>':'')+dates+
    (id==="nezha"?'<details><summary>馆藏古像</summary>'+picture("jiaobei/nezha_wellcome.webp","portrait","清代哪吒水粉古像")+'<p class="small">Wellcome Collection · 公版</p></details>':''));
}
function motionHint(noun){
  return settings.shake&&device.motionStatus()==="granted"?"点击"+noun+"或摇动手机":"点击"+noun;
}
function go(kind,info={},replace=false){
  if(screen?.kind==="home"&&kind!=="home")device.activate();
  const view={kind,...info};
  const key=++seq;views.set(key,view);
  const path=kind==="home"?"#home":"#"+kind;
  if(replace)window.history.replaceState({key},"",path);else window.history.pushState({key},"",path);
  screen=view;layer.replaceChildren();window.scrollTo(0,0);paint();
}
function finish(){
  if(screen.archiveOrigin){window.history.back();return;}
  go("home",{},true);
}
function back(){
  if(layer.firstChild){layer.replaceChildren();return;}
  const rounds=screen.kind==="jiao-toss"&&(screen.rolling||screen.pairs.length>0);
  if(rounds||["tarot-shuffle","tarot-cut","tarot-pick","tarot-reveal"].includes(screen.kind)){
    show("结束这一轮？","<p>离开后将放弃本轮记录。</p>"+btn("放弃本轮","leave-round","","button primary"));
    return;
  }
  if(screen.kind==="tarot-result"&&screen.index!==undefined){delete screen.index;paint();return;}
  if(screen.kind==="tarot-result"&&!screen.archiveOrigin){window.history.go(-2);return;}
  if(screen.kind!=="home"&&!screen.busy)window.history.back();
}
async function job(view,work){
  if(view.busy||screen!==view)return;
  view.busy=true;
  try{await work(()=>screen===view);}
  catch(error){
    if(screen===view){toast("暂时无法读取或保存，请重试。");console.error(error);}
  }finally{view.busy=false;if(screen===view)paint(false);}
}
async function writeHistory(kind,data){return db.saveHistory({id:db.uuid(),kind,timestamp:Date.now(),data});}
function favoriteKey(record){return record.kind==="sign"?"sign:"+record.data.storageId:record.kind+":"+record.id;}
function favorite(record,checked=false){return btn(checked?"取消收藏":"收藏","favorite",favoriteKey(record));}
async function archiveDetail(record){
  const origin=screen;
  if(!record)return;
  await modules[record.kind]?.open(record);
  if(screen.record===record)screen.archiveOrigin=origin;
}

function home(){
  const today=todayGuide(window.Solar,events);
  const feature=today.events.length?'<section class="feature"><h2>今日特殊推薦</h2>'+today.events.map(event=>
    event.target_module.map(mode=>btn(esc(event.name)+' · '+modes[mode],mode+'-recommend',event.deity_id??"","")).join("")).join("")+'</section>':'';
  const entries=[["sign","神明靈籤","靜心求籤 · 解惑問事",picture("art/v5_stick_holder.png")],
    ["jiao","擲筊問事","誠心請示 · 聖筊明意",pair([true,false])],
    ["tarot","塔羅秘境","探索內心 · 洞察當下",picture("art/v5_card_back.png","tarot-mini")]];
  const offer=/iP(?:hone|ad|od)/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  return '<header class="top"><div class="date"><div>'+esc(today.solar)+'</div><div>'+esc(today.lunar)+'</div></div>'+settingButton+'</header>'+
    '<section class="brand"><span class="brand-mark" aria-label="一念">一念</span><span class="seal">問心</span><p>心有所問，念有所答。</p></section>'+feature+
    '<div class="home-grid">'+entries.map(([mode,name,desc,art])=>btn(art+'<span><strong>'+name+'</strong><span class="caption">'+desc+'</span></span><span class="chevron">›</span>',mode+'-enter',"","home-card "+mode)).join("")+'</div>'+
    '<footer class="links">'+btn("历史记录","history","","")+'<span>·</span>'+btn("我的收藏","favorites","","")+'</footer>'+
    (offer&&!settings.installDismissed&&!navigator.standalone&&!matchMedia("(display-mode: standalone)").matches
      ?'<aside class="install"><span>Safari → 分享 → 添加到主屏幕</span>'+btn("关闭","close-install","","")+'</aside>':'');
}
function settingsContent(){
  const fields=[["shake","陀螺仪"],["music","背景音乐"],["haptics","振动"],["audio","音效"]];
  const motion={"unsupported":"此设备未提供动作感应","denied":"动作权限未授予，可用点击","permission":"请在 iPhone 或 iPad 上授权摇一摇","granted":"动作感应已启用"}[device.motionStatus()];
  return fields.map(([key,label])=>'<label class="toggle"><span>'+label+'</span><input data-setting="'+key+'" type="checkbox" role="switch" '+(settings[key]?'checked':'')+'></label>').join("")+
    '<p class="small">'+motion+'</p>'+
    (device.motionStatus()==="permission"||device.motionStatus()==="denied"?btn("启用摇一摇","enable-motion"):'')+
    '<p id="offline-status" class="small" role="status">'+offline+'</p>'+btn("下载完整离线资源","offline-now")+
    '<details><summary>关于一念</summary><p>作者 Patrick.Qie</p><p>Android 1.4 · iOS PWA</p><div id="sources"></div></details>';
}
async function showSettings(){
  show("设置",settingsContent());
  const section=layer.querySelector("#sources");
  try{const source=await data("attributions.txt");section.textContent=source;section.style.whiteSpace="pre-line";}catch{}
}
function archiveHeading(record){
  const a=record.data;
  if(record.kind==="sign")return (core.series.find(s=>s.slot===a.slot)?.name??"旧版签语")+" · "+traditional(a.numberLabel);
  if(record.kind==="jiao")return (core.deities[a.deity]?.title??"掷筊")+" · "+a.reading.verse;
  return core.spreads.find(s=>s.id===a.spread)?.title??"塔罗";
}
async function archive(name,onlyJiao=false){
  const rows=await db[name]();
  go("archive",{which:name,rows,onlyJiao,filter:onlyJiao?"jiao":"all",series:"all"});
}
function archiveMarkup(v){
  const list=v.rows.filter(r=>(v.filter==="all"||r.kind===v.filter)&&
    (v.filter!=="sign"||v.series==="all"||String(r.data.slot)===v.series));
  const filters=v.onlyJiao?"":'<div class="links">'+[["all","全部"],["sign","灵签"],["jiao","掷筊"],["tarot","塔罗"]].map(([key,name])=>
    btn(name,"archive-filter",key,"button"+(v.filter===key?" primary":""))).join("")+'</div>';
  const series=v.filter!=="sign"?"":'<label class="field">签谱<select data-series-filter>'+
    [["all","全部签谱"],...core.series.map(s=>[String(s.slot),s.name])].map(([value,name])=>
      '<option value="'+value+'" '+(value===v.series?"selected":"")+'>'+esc(name)+'</option>').join("")+'</select></label>';
  return top(v.onlyJiao?"掷筊历史":v.which==="favorites"?"我的收藏":"历史记录")+filters+series+
    '<div class="stack">'+(list.length?list.map(item=>btn('<span>'+esc(archiveHeading(item))+'<br><small>'+new Date(item.favoritedAt??item.timestamp).toLocaleString("zh-CN")+'</small></span><span>›</span>',"archive-open",v.rows.indexOf(item),"paper list-button")).join(""):'<p class="loading">'+(v.which==="favorites"?"暂无收藏":"暂无历史记录")+'</p>')+'</div>'+
    (v.which==="history"&&v.rows.some(r=>!v.onlyJiao||r.kind==="jiao")?btn("清除历史","archive-clear","","button"):"");
}
function paint(){
  if(!core)return;
  const mod=screen.kind.split("-")[0], isTarot=mod==="tarot";
  document.body.classList.toggle("tarot",isTarot);
  document.querySelector('meta[name="theme-color"]').content=isTarot?"#17182d":"#f4eee2";
  device.setMusic(modules[mod]?mod:null);
  main.innerHTML=screen.kind==="home"?home():screen.kind==="archive"?archiveMarkup(screen):
    modules[mod]?.render(screen)??top("一念");
  main.removeAttribute("aria-busy");
  modules[mod]?.mount?.(screen);
}
env.paint=paint;
async function run(action,value=""){
  if(action==="close"){layer.replaceChildren();return;}
  if(action==="back"){back();return;}
  if(action==="leave-round"){
    if(screen.kind==="jiao-toss")window.history.back();
    else window.history.go(-2);
    return;
  }
  if(action==="settings"){void showSettings();return;}
  if(action==="profile"){profile(value);return;}
  if(action==="enable-motion"){await device.requestMotion();void showSettings();return;}
  if(action==="offline-now"){void cacheAll();return;}
  if(action==="close-install"){settings=await db.saveSettings({installDismissed:true});paint();return;}
  if(action==="history"||action==="favorites"){await archive(action);return;}
  if(action==="jiao-history"){await archive("history",true);return;}
  if(action==="archive-filter"){screen.filter=value;paint();return;}
  if(action==="archive-open"){await archiveDetail(screen.rows[Number(value)]);return;}
  if(action==="archive-clear"){show(screen.onlyJiao?"清除掷筊历史？":"清除历史记录？","<p>已收藏记录会保留。</p>"+btn("确认清除","archive-confirm","","button primary"));return;}
  if(action==="archive-confirm"){
    const view=screen;
    await job(view,async active=>{
      await db.clearHistory(view.onlyJiao?"jiao":undefined);
      if(active()){view.rows=await db.history();layer.replaceChildren();}
    });
    return;
  }
  if(action==="favorite"&&screen.record){
    const view=screen;
    await job(view,async()=>{view.saved=await db.toggleFavorite(value,view.record);});
    return;
  }
  if(action==="finish"){finish();return;}
  const target=action==="shake"?screen.kind.split("-")[0]:action.split("-")[0];
  await modules[target]?.act(action,value,screen);
}
document.addEventListener("click",event=>{
  const hit=event.target.closest("button[data-action]");
  if(event.target.classList.contains("sheet-bg"))layer.replaceChildren();
  if(!hit||hit.disabled)return;
  device.activate();
  void run(hit.dataset.action,hit.dataset.value).catch(error=>{console.error(error);toast("暂时无法完成，请重试。");});
});
document.addEventListener("change",event=>{
  if(event.target.hasAttribute("data-series-filter")&&screen.kind==="archive"){screen.series=event.target.value;paint();return;}
  const setting=event.target.dataset.setting;
  if(setting){
    if(setting==="shake"&&event.target.checked&&device.motionStatus()==="permission")void device.requestMotion();
    void db.saveSettings({[setting]:event.target.checked}).then(s=>{settings=s;paint();void showSettings();});
  }
});
window.addEventListener("popstate",event=>{
  if(layer.firstChild)layer.replaceChildren();
  screen=views.get(event.state?.key)??{kind:"home"};
  window.scrollTo(0,0);paint();
  const view=screen;
  if(view.kind==="archive")void db[view.which]().then(rows=>{if(screen===view){view.rows=rows;paint();}}).catch(console.error);
});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&layer.firstChild)layer.replaceChildren();});
let swReady;
function updateOffline(status){
  offline=status;
  const el=document.querySelector("#offline-status");if(el)el.textContent=status;
}
async function cacheAll(){
  if(progress||!swReady)return;
  const worker=(await swReady).active;
  if(!worker)return;
  progress=true;updateOffline("正在准备完整离线资源…");
  const channel=new MessageChannel();
  channel.port1.onmessage=({data:x})=>{
    if(x.status==="progress")updateOffline("离线资源 "+x.loaded+" / "+x.total);
    if(x.status==="done"){updateOffline("离线资源已就绪");progress=false;channel.port1.close();}
    if(x.status==="error"){updateOffline("缓存未完成，联网后可重试");progress=false;channel.port1.close();}
  };
  worker.postMessage({type:"prefetch-all"},[channel.port2]);
}
function initWorker(){
  if(!("serviceWorker" in navigator)){updateOffline("当前浏览器不支持离线缓存");return;}
  swReady=navigator.serviceWorker.register(new URL("./sw.js",location.href),{updateViaCache:"none"})
    .then(()=>navigator.serviceWorker.ready);
  swReady.then(()=>{setTimeout(()=>{void cacheAll();},2200);}).catch(()=>updateOffline("需要 HTTPS 才能缓存离线资源"));
  window.addEventListener("online",()=>{void cacheAll();});
}
async function start(){
  try{
    [core,events,settings]=await Promise.all([data("core.json"),data("cultural-calendar.json"),db.loadSettings()]);
    go("home",{},true);
    let date=new Date().toDateString();
    const refresh=()=>{const next=new Date().toDateString();if(next!==date){date=next;if(screen.kind==="home")paint();}};
    setInterval(refresh,30000);document.addEventListener("visibilitychange",refresh);
    initWorker();
  }catch(error){
    console.error(error);main.innerHTML='<p class="loading">无法打开一念，请联网后重新加载。</p>';main.removeAttribute("aria-busy");
  }
}
void start();
