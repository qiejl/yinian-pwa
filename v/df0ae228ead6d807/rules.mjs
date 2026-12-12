export function randomIndex(n){
  if(!Number.isSafeInteger(n)||n<1||n>2**32)throw new RangeError("Invalid pool");
  const maximum=2**32-2**32%n, sample=new Uint32Array(1);
  do {crypto.getRandomValues(sample);} while(sample[0]>=maximum);
  return sample[0]%n;
}
export const labels={SHENG:"聖筊",XIAO:"笑筊",YIN:"陰筊"};
export const verdicts={AGREE:["允准","allow"],UNCLEAR:["未明","uncertain"],DECLINE:["未允","deny"]};
export const outcome=pair=>pair[0]!==pair[1]?"SHENG":pair[0]?"XIAO":"YIN";
export const toss=(random=randomIndex)=>[Boolean(random(2)),Boolean(random(2))];
export function jiaoReading(pairs,readings){
  if(pairs.length<1||pairs.length>3)throw new RangeError("筊数无效");
  return readings[pairs.reduce((total,pair)=>total+({SHENG:100,XIAO:10,YIN:1})[outcome(pair)],0)];
}
export function shuffle(deck,random=randomIndex){
  const shuffled=[...deck];
  for(let i=shuffled.length-1;i>0;i--){const j=random(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  return shuffled;
}
export function cut(deck,index){return index>=1&&index<deck.length?[...deck.slice(index),...deck.slice(0,index)]:deck;}
export function pick(deck,id,random=randomIndex){
  if(!deck.includes(id))return null;
  return {deck:deck.filter(card=>card!==id),pick:{cardId:id,reversed:Boolean(random(2))}};
}
export function todayGuide(Solar,events,date=new Date()){
  const year=date.getFullYear(),month=date.getMonth()+1,day=date.getDate();
  const solar=Solar.fromYmd(year,month,day), lunar=solar.getLunar(), tomorrow=solar.next(1).getLunar();
  return {solar:year+"年"+month+"月"+day+"日 星期"+solar.getWeekInChinese(),
    lunar:"农历"+lunar.getYearInGanZhi()+"年 "+lunar.getMonthInChinese().replace("冬","十一")+"月"+lunar.getDayInChinese(),
    events:events.filter(event=>event.enabled&&event.verification_status==="verified"&&(
      event.date_rule==="lunar_year_end"?tomorrow.getMonth()===1&&tomorrow.getDay()===1:
        event.calendar==="lunar"?event.month===lunar.getMonth()&&event.day===lunar.getDay():event.month===month&&event.day===day))};
}
