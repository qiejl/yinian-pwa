const trim=s=>s.replace(/[。！？]+$/,"");
const suit=id=>id<22?"整体处境":id<36?"行动与动力":id<50?"关系与感受":id<64?"判断与沟通":"现实条件与资源";
function connect(a,b){
  const pair=new Set([a.suit,b.suit]);
  if(a.suit===b.suit)return a.reversed!==b.reversed?`两张牌都围绕${a.suit}，但一处的推动力在另一处变成了牵制，值得看清转折发生在哪里`:`两张牌强调的是同一类${a.suit}，两处条件可用同一事实来验证`;
  if(pair.has("行动与动力")&&pair.has("关系与感受"))return "行动的速度与情绪准备可能不同步，可先把意愿和时机分清";
  if(pair.has("判断与沟通")&&pair.has("现实条件与资源"))return "想得清楚与做得起来是两回事，可把每项承诺对照资源和期限";
  if(pair.has("现实条件与资源")&&pair.has("关系与感受"))return "资源与关系可以互相支撑，把能给出的支持和真正需要的帮助说具体";
  if(pair.has("判断与沟通")&&pair.has("行动与动力"))return "判断与行动能够衔接，先用小规模试做检验想法";
  if(a.reversed||b.reversed)return "一处出现逆位提示，先处理卡点，再放大另一侧能发挥的作用";
  return `前一张侧重${a.suit}，后一张侧重${b.suit}，它们给出了两个可同时照看的方向`;
}
export function interpret(spread,theme,picks,language){
  const cards=picks.map(p=>{
    const m=language[p.cardId+(p.reversed?"rev":"up")];
    return {reversed:p.reversed,suit:suit(p.cardId),symbol:m.focus,at:key=>trim(m[key]),about:trim(m[theme.key]),
      promise:trim(m.strength),risk:trim(m.risk),impulse:trim(m.behavior),step:trim(m.action)};
  });
  const first=cards[0], sections=(core,overview,opportunity,caution,actions)=>({core,overview,opportunity,caution,actions});
  switch(spread.id){
    case "DAILY":
      return sections(`${theme.key==="general"?first.step:first.about}。`,
        `${first.at("current")}。`+(theme.key==="general"?"":"想一想，这和你在意的事情有哪些关联？"),
        `${first.promise}。`,`${first.risk}。`,
        [theme.key==="general"?"做完后记下一项你实际观察到的变化。":`${first.step}。`]);
    case "CHOICE":{
      const second=cards[1],criterion=cards[2]?.step??"用同一个标准核对两边的条件";
      return sections(`甲侧重「${first.symbol}」，乙侧重「${second.symbol}」，先比代价再选。`,
        `甲的条件是${first.at("external")}，乙则要看${second.at("external")}。${connect(first,second)}。从${theme.label}看，甲这边可考虑${first.about}。看乙时留意${second.about}。`,
        `甲可用的长处是${first.promise}。乙的长处是${second.promise}。`,`甲要留意${first.risk}。乙要留意${second.risk}。`,
        [`试验选项甲时，${first.step}。`,`核对选项乙时，${second.step}。`,`${criterion}。最后确认${theme.decision}。`]);
    }
    case "TIME":{
      const [,now,next]=cards;
      return sections(`过去的「${first.symbol}」让眼下的「${now.symbol}」更值得留意。`,
        `过去一位显示${first.at("past")}，它可能留下${first.impulse}的惯性。当下的位置提示${now.at("current")}。${connect(first,now)}。如果当前做法持续，第三牌提示${next.at("future")}。`,
        `当前可以借力于${now.promise}。在${theme.label}上，${now.about}。`,`眼下先留意${now.risk}。要是它延续，未来更需要防备${next.risk}。`,
        [`${now.step}。`,`${next.step}，并用它回看${theme.decision}。`]);
    }
    case "STAR":{
      const [,support,friction,action,review]=cards;
      return sections(`先处理「${friction.symbol}」带来的阻力，再借「${support.symbol}」推进。`,
        `主旨是${first.at("current")}。手边资源表现为${support.at("external")}，而阻力位提醒${friction.at("obstacle")}。${connect(support,friction)}。采取行动后，可以用「${review.symbol}」的变化观察方向。`,
        `${support.promise}。联系${theme.label}，${support.about}。`,`${friction.risk}。也留意自己是否在重复${action.impulse}的做法。`,
        [`${action.step}。`,`${review.step}。检查${theme.decision}是否更明确。`]);
    }
    case "CELTIC":{
      const [,cross,goal,base,past,ahead,self,environment,hopes,outcome]=cards;
      return sections(`「${first.symbol}」是全局，内在态度和外部条件要分开处理。`,
        `全局显示${first.at("current")}，交叉位有${cross.at("obstacle")}。根基是${base.at("past")}，此前的${past.at("past")}也可能仍在影响判断。自己这边是${self.at("internal")}，而外部条件是${environment.at("external")}。${connect(self,environment)}。期待与担忧里有「${hopes.symbol}」，越能把它们分开，越容易看清「${outcome.symbol}」这个可能方向。`,
        `外部可借力之处是${environment.promise}。你可争取的目标是${goal.promise}。联系${theme.label}，${environment.about}。`,
        `交叉位的主要风险是${cross.risk}。当出现${hopes.risk}时，再核对${outcome.at("future")}是否已有现实迹象。`,
        [`${self.step}。`,`${goal.step}。`,`${ahead.step}。据此回看${theme.decision}。`]);
    }
    default:throw Error("Unknown spread");
  }
}
