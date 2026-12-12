import {jiaoReading,labels,outcome,randomIndex,toss,verdicts,todayGuide} from "./rules.mjs";
export function jiaoUI(e){
  const {top,btn,esc,picture,pair,go,title,device,db,job,motionHint}=e;
  const names=["初筊","二筊","三筊"], phases=["第一筊","第二筊","第三筊"], modeNames=["一筊問事","雙筊請示","三筊請示"];
  const orientations=[[true,false],[true,true],[false,false]];
  const profile=id=>e.conf().deities[id];
  const photo=(id,pose)=>picture(pose==="fullbody"&&id!=="nezha"?"covers/"+id+".webp":"deities/"+id+"/"+pose+".webp","portrait",profile(id).title);
  function directory(){
    const solar=window.Solar.fromDate(new Date()).getLunar();
    const current=e.conf().jiao.flatMap(id=>profile(id).festivals.filter(f=>f.month===solar.getMonth()&&f.day===solar.getDay()).map(f=>[id,f]));
    return top("擲筊問神",btn("掷筊历史","jiao-history","","archive-link"))+btn("随机结缘","jiao-random","","button random")+
      (current.length?'<section class="feature"><h2>今日推荐</h2>'+current.map(([id,f])=>btn(esc(f.reason),"jiao-deity",id,"")).join("")+'</section>':'')+
      '<div class="directory">'+e.conf().jiao.map(id=>{
        const d=profile(id);return btn(picture("deities/"+id+"/portrait.webp")+'<span class="deity-title">'+esc(d.title)+'</span><small>'+esc(d.keywords)+'</small>',"jiao-deity",id,"deity");
      }).join("")+'</div>';
  }
  function prayer(v){
    const d=profile(v.deity),dates=d.festivals.filter(f=>/誕|佛辰|天公生/.test(f.reason));
    return top("擲筊請示")+title(v.deity)+'<div class="prayer">'+photo(v.deity,"fullbody")+
      (dates.length?'<small class="muted">圣诞 · 农历'+dates.map(f=>f.month+"月"+f.day+"日").join(" · ")+'</small>':'')+
      '<small>'+esc(d.topics)+'</small><p class="classical muted">靜心誠意 · 稟明所求</p><small>默念你想请示的一件事</small>'+
      '<label class="field">问事内容（选填）<textarea maxlength="80" name="question">'+esc(v.question??"")+'</textarea></label>'+
      '<div class="options full">'+["一筊","双筊","三筊"].map((name,i)=>btn(name,"jiao-mode",i+1,"option"+(v.total===i+1?" selected":""))).join("")+'</div>'+
      btn("开始请示","jiao-start","","button primary full")+
      '<details class="full"><summary>筊象图解与玩法</summary>'+orientations.map((p,i)=>'<div class="turn">'+pair(p)+labels[outcome(p)]+" · "+["一平一凸","两平面","两弧面"][i]+'</div>').join("")+
      '<p>一筊直接看筊象。双筊和三筊完成后作综合判定，全部为聖筊才记为允准。各地宫庙的掷筊礼俗有所不同。</p></details></div>';
  }
  function turns(data){
    return '<div class="turns">'+Array.from({length:data.total},(_,i)=>{
      const p=data.pairs[i],active=i===data.pairs.length;
      return '<div class="turn'+(p?"":active?" active":" waiting")+'">'+(p?pair(p):'<span class="pair" aria-hidden="true"></span>')+
        '<span>'+names[i]+" · "+(p?labels[outcome(p)]:active?(data.rolling?"投掷中":"待投"):"未投")+'</span></div>';
    }).join("")+'</div>';
  }
  function hero(data,side,pose){
    return title(data.deity)+'<section class="hero'+(pose==="fullbody"?"":" result-hero")+'">'+photo(data.deity,pose)+'<div class="side">'+side+turns(data)+'</div></section>';
  }
  function tossMarkup(v){
    if(v.pairs.length===v.total){
      return top("擲筊請示")+hero(v,'<p class="classical">筊象已定</p>',"fullbody")+
        '<div class="stack">'+btn("重试保存","jiao-save","","button primary full")+'</div>';
    }
    const side='<p class="classical">'+phases[v.pairs.length]+'</p><p class="progress">'+(v.pairs.length+1)+' / '+v.total+'</p>';
    return top("擲筊請示")+hero(v,side,"fullbody")+'<section class="jiao-stage'+(v.rolling?" rolling":"")+'">'+
      '<p class="classical muted">靜心默念所問之事</p>'+btn(pair(v.preview??v.pairs.at(-1)??[true,false]),"jiao-toss","","")+
      '<small>'+esc(motionHint("筊杯"))+'</small></section>';
  }
  const guidance={AGREE:["从准备充分的一步开始。","遇到条件变化时，重新评估。"],
    UNCLEAR:["把问题缩小到一个具体选择。","给自己留些时间，避免仓促决定。"],
    DECLINE:["先确认缺少哪些条件，或考虑其他做法。","条件未变时，别急着重复尝试。"]};
  function result(v){
    const x=v.record.data,[name,pose]=verdicts[x.reading.decision],advice=guidance[x.reading.decision];
    const summary=x.pairs.reduce((sum,p)=>sum+({SHENG:100,XIAO:10,YIN:1})[outcome(p)],0);
    const side='<p class="classical">'+modeNames[x.total-1]+'</p><p class="verdict '+pose+'">'+name+'</p><p class="small classical">'+esc(x.reading.verse)+'</p>';
    return top("筊示")+hero(x,side,pose)+'<section class="result-copy"><h2>筊意解读</h2><p>'+esc(e.conf().jiaoModern[summary]??x.reading.explanation)+'</p>'+
      (x.question?'<p class="small">'+esc(x.question)+'</p>':'')+'</section>'+
      '<div class="advice"><article><h2>宜</h2><p>'+advice[0]+'</p></article><article><h2>不宜</h2><p>'+advice[1]+'</p></article></div>'+
      '<div class="actions">'+e.favorite(v.record,v.saved)+btn("完成请示","finish","","button primary")+'</div>';
  }
  async function open(record){const saved=await db.isFavorite("jiao:"+record.id);go("jiao-result",{record,saved});}
  async function saveResult(v,active){
    const reading=jiaoReading(v.pairs,e.conf().oracle);
    const record=await e.writeHistory("jiao",{deity:v.deity,question:v.question,total:v.total,pairs:[...v.pairs],reading});
    if(!active())return;
    device.play({AGREE:"jiao_bell",UNCLEAR:"jiao_wood_soft",DECLINE:"jiao_wood_low"}[reading.decision]);
    go("jiao-result",{record,saved:false},true);
  }
  return {render(v){return v.kind==="jiao-directory"?directory():v.kind==="jiao-prayer"?prayer(v):v.kind==="jiao-toss"?tossMarkup(v):result(v);},
    async act(action,value,v){
      if(action==="jiao-enter"||(action==="jiao-recommend"&&!e.conf().jiao.includes(value))){go("jiao-directory");return;}
      if(action==="jiao-deity"||action==="jiao-recommend"||action==="jiao-random"){
        const ids=e.conf().jiao,id=action==="jiao-random"?ids[randomIndex(ids.length)]:value;
        if(ids.includes(id))go("jiao-prayer",{deity:id,total:1});return;
      }
      if(action==="jiao-mode"){v.question=document.querySelector("[name=question]").value;v.total=Number(value);e.paint();return;}
      if(action==="jiao-start"){go("jiao-toss",{deity:v.deity,total:v.total,question:document.querySelector("[name=question]").value.trim(),pairs:[]});return;}
      if(action==="jiao-save"&&v.kind==="jiao-toss"&&v.pairs.length===v.total){await job(v,active=>saveResult(v,active));return;}
      if((action==="jiao-toss"||action==="shake")&&v.kind==="jiao-toss"&&v.pairs.length<v.total){
        await job(v,async active=>{
          const actual=toss(), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
          v.rolling=true;e.paint();
          const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
          await wait(990);if(!active())return;
          v.preview=actual;device.play("jiao_hit");device.tap();e.paint();
          await wait(550);if(!active())return;
          v.pairs.push(actual);v.rolling=false;v.preview=null;
          if(v.pairs.length===v.total)await saveResult(v,active);
        });
      }
    },open};
}
