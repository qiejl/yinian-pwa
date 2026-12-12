import {randomIndex} from "./rules.mjs";
export function signUI(e){
  const {top,btn,esc,picture,traditional,go,device,db,data,title,job,motionHint}=e;
  const volumes=new Map();
  const item=key=>e.conf().series.find(s=>s.key===key);
  const folder=id=>e.conf().deities[id];
  function directory(){
    return top("神明靈籤")+btn("随机结缘","sign-random","","button random")+'<div class="directory">'+
      e.conf().series.map(s=>{const d=folder(s.key);return btn(
        picture(s.key==="jiazi"?"covers/jiazi.webp":"deities/"+s.key+"/portrait.webp")+
        '<span class="deity-title">'+esc(d.title)+'</span><small>'+esc(d.keywords)+'</small>',
        "sign-deity",s.key,"deity");}).join("")+'</div>';
  }
  function prayer(v){
    const d=folder(v.key);
    return top("神明靈籤")+title(v.key)+'<div class="prayer">'+picture("covers/"+v.key+".webp","portrait",d.title)+
      (d.festivals?'<small>'+esc(d.topics)+'</small>':'')+
      '<p class="classical muted">願心澄明，敬求一籤。</p>'+
      btn(picture("art/v5_stick_holder.png","","签筒"),"sign-draw","", "stick-button"+(v.drawing?" working":""))+
      '<p class="classical">靜心默念所問之事</p><small>'+esc(motionHint("签筒"))+'</small></div>';
  }
  async function volume(series){
    if(!volumes.has(series.key)){
      const path=series.slot===1?"signs.json":"series/"+series.key+".json";
      const loaded=Promise.all([data(path),data("series/index.json")]).then(([records,index])=>{
        const version=series.slot===1?"清代《关帝灵签》姑苏钮氏藏板本":index.find(x=>x.slot===series.slot)?.version;
        return records.map(r=>({...r,source:r.source??version,version,slot:series.slot,
          storageId:series.slot*1000+r.id,series:series.key,numberLabel:r.numberLabel??"第"+r.id+"签"}));
      });
      volumes.set(series.key,loaded);loaded.catch(()=>volumes.delete(series.key));
    }
    return volumes.get(series.key);
  }
  function signing(v){
    const sign=v.record.data, name=folder(sign.series)?.title??"旧版签语";
    const heading='<header class="reading-heading"><h2>'+esc(name)+'</h2><h1>'+esc(traditional(sign.numberLabel))+'</h1><p class="classical muted">'+esc(traditional([sign.grade,sign.code,sign.title].filter(Boolean).join(" · ")))+'</p></header>';
    const lines=sign.verse.match(/[^。；！？\n]+[。；！？]?/g)??[], vertical=lines.length===4&&lines.every(s=>s.trim().length<=9);
    const verse='<div class="verse'+(vertical?" vintage":"")+'">'+esc(sign.verse)+'</div>';
    if(v.kind==="sign-reveal")return top("神明靈籤")+'<div class="stack">'+heading+verse+btn("查看解签","sign-details","","button primary full")+'</div>';
    const disclosure=(label,text)=>text?'<details><summary>'+label+'</summary><p>'+esc(text)+'</p></details>':"";
    return top("神明靈籤")+'<article class="stack">'+heading+
      (sign.explanation?'<section class="paper"><h2>现代白话解签</h2><p>'+esc(sign.explanation)+'</p></section>':'')+
      '<details><summary>签文原文</summary>'+verse+'</details>'+
      disclosure("古典解曰与典故",[sign.story,sign.traditionalExplanation,sign.traditionalNote??sign.note].filter(Boolean).join("\n"))+
      disclosure("签文出处",[sign.version,sign.source!==sign.version&&sign.source,sign.storySource].filter(Boolean).join(" · "))+
      '<div class="actions">'+e.favorite(v.record,v.saved)+btn("完成请签","finish","","button primary")+'</div></article>';
  }
  async function showDetail(record){
    const saved=await db.isFavorite("sign:"+record.data.storageId);
    go("sign-details",{record,saved});
  }
  return {
    render(v){return v.kind==="sign-directory"?directory():v.kind==="sign-prayer"?prayer(v):signing(v);},
    async act(action,value,v){
      if(action==="sign-enter"||(action==="sign-recommend"&&!item(value))){go("sign-directory");return;}
      if(action==="sign-deity"||action==="sign-recommend"||action==="sign-random"){
        const series=action==="sign-random"?e.conf().series[randomIndex(e.conf().series.length)]:item(value);
        if(series)go("sign-prayer",{key:series.key});return;
      }
      if(action==="sign-details"){await showDetail(v.record);return;}
      if((action==="sign-draw"||action==="shake")&&v.kind==="sign-prayer"){
        await job(v,async active=>{
          const records=await volume(item(v.key));if(!active())return;
          v.drawing=true;e.paint();device.play("shake");device.tap();
          await new Promise(r=>setTimeout(r,matchMedia("(prefers-reduced-motion: reduce)").matches?0:4200));
          if(!active())return;
          const sign=await db.resolveSign(item(v.key).slot,records[randomIndex(records.length)]);
          if(active()){device.play("release");go("sign-reveal",{record:{id:"sign:"+sign.storageId,kind:"sign",data:sign,timestamp:Date.now()}},true);}
          v.drawing=false;
        });
      }
    },
    open:showDetail
  };
}
