import {cut,pick,shuffle} from "./rules.mjs";
import {interpret} from "./tarot-reading.mjs";
export function tarotUI(e){
  const {top,btn,esc,picture,data,go,job,device,db}=e;
  const deckIds=Array.from({length:78},(_,i)=>i);
  const back=(cls="")=>picture("art/v5_card_back.png",cls);
  const face=(p,alt="")=>picture("tarot/cards/"+String(p.cardId).padStart(2,"0")+".webp",p.reversed?"reversed":"",alt);
  const getSpread=id=>e.conf().spreads.find(spread=>spread.id===id);
  const themed=id=>e.conf().themes.find(t=>t.key===id)??e.conf().themes[0];
  const library=()=>Promise.all([data("tarot/waite.json"),data("tarot/semantics.json")]);
  const naming=(cards,p)=>cards[p.cardId].title+" · "+cards[p.cardId].name;
  const position=(spread,index)=>spread.slots[index];
  const cardSide=p=>p.reversed?"逆位":"正位";
  const sem=(language,p)=>language[p.cardId+(p.reversed?"rev":"up")];
  const section=(label,body)=>'<section class="result-copy"><h2>'+label+'</h2>'+body+'</section>';
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,matchMedia("(prefers-reduced-motion: reduce)").matches?0:ms));
  function board(s,picks=[],config={}){
    return '<div class="spread '+s.id.toLowerCase()+'" aria-label="'+esc(s.title)+'">'+s.slots.map((p,i)=>{
      const selected=picks[i],art=selected?(config.revealed>i?face(selected):back()):String(i+1);
      const classes="spread-slot"+(config.active===i?" accent":"")+(s.id==="CELTIC"&&i===1?" overlap":"");
      const style='style="--left:'+(p.x*100)+'%;--top:'+(p.y*100)+'%'+(s.id==="CELTIC"&&i===1?';--rotation:90deg':'')+'"';
      return config.action?'<button type="button" '+style+' class="'+classes+'" aria-label="'+esc(p.name)+'" data-action="'+config.action+'" data-value="'+i+'">'+art+'</button>':
        '<span '+style+' class="'+classes+'" aria-label="'+esc(p.name)+'">'+art+'</span>';
    }).join("")+'</div>';
  }
  function directory(){
    return top("塔羅秘境")+'<div class="tarot-card-list">'+e.conf().spreads.map(s=>btn(board(s)+
      '<span><strong>'+esc(s.title)+'</strong><br><small>'+esc(s.desc)+'</small></span>',"tarot-spread",s.id,"spread-entry")).join("")+'</div>';
  }
  function prepare(v){
    const s=v.spread;
    return top("塔羅秘境")+'<article class="stack"><h2>'+esc(s.title)+'</h2><p>'+esc(s.desc)+'</p>'+board(s,[],{action:"tarot-position",active:v.position})+
      (v.position===undefined?"":'<p>'+esc(position(s,v.position).name+" · "+position(s,v.position).cue)+'</p>')+
      '<details><summary>牌阵与牌位</summary>'+s.slots.map((p,i)=>'<p>'+String(i+1)+' · '+esc(p.name+" · "+p.cue)+'</p>').join("")+'<p class="small">'+esc(s.source)+'</p></details>'+
      '<label class="field">问事内容（选填）<textarea maxlength="120" name="tarot-question">'+esc(v.question??"")+'</textarea></label>'+
      '<label class="field">问事主题<select name="tarot-theme">'+e.conf().themes.map(t=>'<option value="'+esc(t.key)+'" '+(v.theme===t.key?"selected":"")+'>'+esc(t.label)+'</option>').join("")+'</select></label>'+
      btn("开始占卜","tarot-start","","button primary full")+'</article>';
  }
  function ritual(v){
    const s=v.spread,status=top("塔羅秘境")+'<div class="stack"><h2>'+esc(s.title)+'</h2>';
    if(v.kind==="tarot-shuffle")return status+'<div class="cut-area'+(v.shuffling?" shuffling":"")+'">'+back()+back()+'</div>'+btn("洗牌","tarot-shuffle","","button primary full")+'</div>';
    if(v.kind==="tarot-cut")return status+'<p>拖动牌面进行切牌</p><div class="cut-area'+(v.cutting?" cutting":"")+'" data-cut-zone>'+back()+back()+'</div>'+btn("从中间切牌","tarot-cut",Math.floor(v.deck.length/2),"button full")+'</div>';
    if(v.kind==="tarot-pick")return status+'<p>已选 '+v.picks.length+' / '+s.slots.length+'</p><p>'+esc(position(s,v.picks.length)?.name??"")+'</p>'+
      '<div class="deck">'+v.deck.map(id=>btn(back(),"tarot-pick",id,"")).join("")+'</div>'+board(s,v.picks,{active:v.picks.length})+'</div>';
    const i=v.revealed,p=v.picks[i],slot=position(s,i);
    return status+'<p>'+esc(slot.name)+(v.picks.length>1?" · "+(i+1)+" / "+v.picks.length:"")+'</p>'+
      btn(v.face?face(p,naming(v.cards,p)):back(),"tarot-reveal","","reveal-card"+(v.flipping?" flip":""))+
      (v.face?'<p>'+esc(naming(v.cards,p)+" · "+cardSide(p))+'</p>':"<small>点击牌面揭晓指引</small>")+
      (v.face?btn(i===v.picks.length-1?"查看结果":"翻开下一张","tarot-next","","button primary full"):"")+
      (v.picks.length>1?'<details><summary>展开牌阵</summary>'+board(s,v.picks,{revealed:i+(v.face?1:0),active:i})+'</details>':"")+'</div>';
  }
  function reading(v){
    const x=v.record.data, s=getSpread(x.spread), t=themed(x.theme), details=v.index!==undefined||x.picks.length===1;
    const header=top("塔羅秘境")+'<article class="stack"><header class="reading-heading"><h2>'+esc(s.title)+'</h2><small>'+esc(t.label+(x.question?" · "+x.question:""))+'</small></header>';
    let content;
    const combined=interpret(s,t,x.picks,v.language);
    if(details){
      const i=v.index??0,p=x.picks[i], card=v.cards[p.cardId], copy=card[p.reversed?"rev":"up"], meaning=sem(v.language,p), slot=position(s,i);
      content='<div class="tarot-detail-card">'+face(p,card.title)+'<div><p>'+esc(slot.name)+'</p><h2>'+esc(card.title)+'</h2><p>'+esc(card.name+" · "+cardSide(p))+'</p></div></div>'+
        section("核心指引",'<p>'+esc(x.picks.length===1?combined.core:meaning.action)+'</p>')+
        section("白话解读",'<p>'+esc(x.picks.length===1?combined.overview:copy.plain)+'</p>')+
        (x.picks.length>1?section("牌位含义",'<p>'+esc(slot.cue+" "+meaning[slot.lens])+'</p>'):'')+
        '<div class="advice"><article><h2>适宜</h2><p>'+esc(meaning.strength)+'</p></article><article><h2>注意</h2><p>'+esc(meaning.risk)+'</p></article></div>'+
        '<details><summary>经典牌义 · 英文原文与直译</summary><p lang="en">'+esc(copy.en)+'</p><p>'+esc(copy.zh)+'</p><small>Arthur Edward Waite · The Pictorial Key to the Tarot · §'+Number(copy.section)+'</small></details>';
      if(x.picks.length>1)content+='<div class="links">'+(i>0?btn("上一张","tarot-detail",i-1):"")+btn("返回综合结果","tarot-overview")+
        (i+1<x.picks.length?btn("下一张","tarot-detail",i+1):"")+'</div>';
      else content+=section("行动建议",combined.actions.map(a=>'<p>'+esc(a)+'</p>').join(""));
    }else{
      content=board(s,x.picks,{revealed:x.picks.length,action:"tarot-detail"})+
        section("核心指引",'<p>'+esc(combined.core)+'</p>')+
        section("综合解读",'<p>'+esc(combined.overview)+'</p>')+
        '<div class="advice"><article><h2>适宜</h2><p>'+esc(combined.opportunity)+'</p></article><article><h2>注意</h2><p>'+esc(combined.caution)+'</p></article></div>'+
        section("行动建议",combined.actions.map(a=>'<p>'+esc(a)+'</p>').join(""))+
        '<div class="stack">'+x.picks.map((p,i)=>btn(esc(position(s,i).name+" · "+naming(v.cards,p)+" · "+cardSide(p)),"tarot-detail",i,"paper list-button")).join("")+'</div>';
    }
    return header+content+'<div class="actions">'+e.favorite(v.record,v.saved)+btn("完成占卜","finish","","button primary")+'</div></article>';
  }
  async function open(record){
    const [[cards,language],saved]=await Promise.all([library(),db.isFavorite("tarot:"+record.id)]);
    go("tarot-result",{record,cards,language,saved});
  }
  function rememberQuestion(v){
    v.question=document.querySelector("[name=tarot-question]").value;
    v.theme=document.querySelector("[name=tarot-theme]").value;
  }
  const transition=(v,next,extra={})=>go(next,{spread:v.spread,theme:v.theme,question:v.question,deck:v.deck,picks:v.picks,
    revealed:v.revealed,cards:v.cards,language:v.language,...extra},true);
  return {render(v){
    if(v.kind==="tarot-directory")return directory();
    if(v.kind==="tarot-prepare")return prepare(v);
    return v.kind==="tarot-result"?reading(v):ritual(v);
  },
  mount(v){
    if(v.kind!=="tarot-cut")return;
    const cutZone=document.querySelector("[data-cut-zone]");
    let startX;
    cutZone?.addEventListener("pointerdown",ev=>{startX=ev.clientX;cutZone.setPointerCapture?.(ev.pointerId);});
    cutZone?.addEventListener("pointerup",ev=>{
      if(startX===undefined||Math.abs(ev.clientX-startX)<25)return;
      const rect=cutZone.getBoundingClientRect(), part=(ev.clientX-rect.left)/rect.width;
      const index=Math.max(1,Math.min(v.deck.length-1,Math.round(part*v.deck.length)));
      void this.act("tarot-cut",index,v);
    });
  },
  open,
  async act(action,value,v){
    if(action==="tarot-enter"||action==="tarot-recommend"){go("tarot-directory");return;}
    if(action==="tarot-spread"){go("tarot-prepare",{spread:getSpread(value)});return;}
    if(action==="tarot-position"){rememberQuestion(v);v.position=Number(value);e.paint();return;}
    if(action==="tarot-start"){
      rememberQuestion(v);
      await job(v,async active=>{const [cards,language]=await library();if(active())go("tarot-shuffle",
        {spread:v.spread,question:v.question.trim(),theme:v.theme,deck:deckIds,picks:[],revealed:0,cards,language});});
      return;
    }
    if((action==="tarot-shuffle"||action==="shake")&&v.kind==="tarot-shuffle"){
      await job(v,async active=>{v.shuffling=true;e.paint();device.play("tarot_shuffle");await sleep(1100);if(active())transition(v,"tarot-cut",{deck:shuffle(v.deck)});});
      return;
    }
    if(action==="tarot-cut"&&v.kind==="tarot-cut"){
      await job(v,async active=>{v.cutting=true;e.paint();device.play("tarot_paper");await sleep(350);if(active())transition(v,"tarot-pick",{deck:cut(v.deck,Number(value))});});
      return;
    }
    if(action==="tarot-pick"&&v.kind==="tarot-pick"){
      await job(v,async active=>{
        const selected=pick(v.deck,Number(value));if(!selected)return;
        device.play("tarot_draw");device.tap();await sleep(170);
        if(!active())return;
        v.deck=selected.deck;v.picks.push(selected.pick);
        if(v.picks.length===v.spread.slots.length)transition(v,"tarot-reveal",{face:false});
      });return;
    }
    if(action==="tarot-reveal"&&v.kind==="tarot-reveal"&&!v.face){
      await job(v,async active=>{v.flipping=true;e.paint();device.play("tarot_flip");await sleep(420);if(active()){v.face=true;v.flipping=false;}});
      return;
    }
    if(action==="tarot-next"&&v.kind==="tarot-reveal"&&v.face){
      if(v.revealed+1<v.picks.length){v.revealed++;v.face=false;e.paint();return;}
      await job(v,async active=>{
        const record=await e.writeHistory("tarot",{spread:v.spread.id,picks:[...v.picks],theme:v.theme,question:v.question});
        if(active())go("tarot-result",{record,cards:v.cards,language:v.language,saved:false},true);
      });return;
    }
    if(action==="tarot-detail"){v.index=Number(value);e.paint();window.scrollTo(0,0);return;}
    if(action==="tarot-overview"){delete v.index;e.paint();window.scrollTo(0,0);}
  }};
}
