const RELEASE="v/df0ae228ead6d807";
const BOOT=["./","manifest.webmanifest","v/df0ae228ead6d807/app.mjs","v/df0ae228ead6d807/assets/art/home_ink_mountains.jpg","v/df0ae228ead6d807/assets/art/v5_card_back.png","v/df0ae228ead6d807/assets/art/v5_curved_up.png","v/df0ae228ead6d807/assets/art/v5_flat_up.png","v/df0ae228ead6d807/assets/art/v5_stick_holder.png","v/df0ae228ead6d807/assets/core.json","v/df0ae228ead6d807/assets/cultural-calendar.json","v/df0ae228ead6d807/device.mjs","v/df0ae228ead6d807/jiao.mjs","v/df0ae228ead6d807/rules.mjs","v/df0ae228ead6d807/sign.mjs","v/df0ae228ead6d807/storage.mjs","v/df0ae228ead6d807/style.css","v/df0ae228ead6d807/tarot-reading.mjs","v/df0ae228ead6d807/tarot.mjs","v/df0ae228ead6d807/vendor/lunar.js"];
const ALL=["v/df0ae228ead6d807/app.mjs","v/df0ae228ead6d807/assets/art/home_ink_mountains.jpg","v/df0ae228ead6d807/assets/art/v5_astral_ornament.png","v/df0ae228ead6d807/assets/art/v5_bamboo_stick.png","v/df0ae228ead6d807/assets/art/v5_card_back.png","v/df0ae228ead6d807/assets/art/v5_curved_up.png","v/df0ae228ead6d807/assets/art/v5_flat_up.png","v/df0ae228ead6d807/assets/art/v5_fortune_paper.png","v/df0ae228ead6d807/assets/art/v5_stick_holder.png","v/df0ae228ead6d807/assets/attributions.txt","v/df0ae228ead6d807/assets/audio/jiao_bell.wav","v/df0ae228ead6d807/assets/audio/jiao_hit.wav","v/df0ae228ead6d807/assets/audio/jiao_music.mp3","v/df0ae228ead6d807/assets/audio/jiao_wood_low.wav","v/df0ae228ead6d807/assets/audio/jiao_wood_soft.wav","v/df0ae228ead6d807/assets/audio/release.wav","v/df0ae228ead6d807/assets/audio/shake.wav","v/df0ae228ead6d807/assets/audio/sign_music.mp3","v/df0ae228ead6d807/assets/audio/tarot_bell.mp3","v/df0ae228ead6d807/assets/audio/tarot_draw.mp3","v/df0ae228ead6d807/assets/audio/tarot_flip.mp3","v/df0ae228ead6d807/assets/audio/tarot_music.mp3","v/df0ae228ead6d807/assets/audio/tarot_paper.mp3","v/df0ae228ead6d807/assets/audio/tarot_shuffle.mp3","v/df0ae228ead6d807/assets/core.json","v/df0ae228ead6d807/assets/covers/baosheng.webp","v/df0ae228ead6d807/assets/covers/caishen.webp","v/df0ae228ead6d807/assets/covers/chegong.webp","v/df0ae228ead6d807/assets/covers/chenghuang.webp","v/df0ae228ead6d807/assets/covers/guandi.webp","v/df0ae228ead6d807/assets/covers/guanyin.webp","v/df0ae228ead6d807/assets/covers/jiazi.webp","v/df0ae228ead6d807/assets/covers/jigong.webp","v/df0ae228ead6d807/assets/covers/luzu.webp","v/df0ae228ead6d807/assets/covers/mazu.webp","v/df0ae228ead6d807/assets/covers/nezha.webp","v/df0ae228ead6d807/assets/covers/tudi.webp","v/df0ae228ead6d807/assets/covers/wenchang.webp","v/df0ae228ead6d807/assets/covers/wongtaisinn.webp","v/df0ae228ead6d807/assets/covers/xuantian.webp","v/df0ae228ead6d807/assets/covers/yudi.webp","v/df0ae228ead6d807/assets/covers/yuelao.webp","v/df0ae228ead6d807/assets/covers/zhuge.webp","v/df0ae228ead6d807/assets/cultural-calendar.json","v/df0ae228ead6d807/assets/deities/baosheng/allow.webp","v/df0ae228ead6d807/assets/deities/baosheng/deny.webp","v/df0ae228ead6d807/assets/deities/baosheng/portrait.webp","v/df0ae228ead6d807/assets/deities/baosheng/uncertain.webp","v/df0ae228ead6d807/assets/deities/caishen/allow.webp","v/df0ae228ead6d807/assets/deities/caishen/deny.webp","v/df0ae228ead6d807/assets/deities/caishen/portrait.webp","v/df0ae228ead6d807/assets/deities/caishen/uncertain.webp","v/df0ae228ead6d807/assets/deities/chegong/allow.webp","v/df0ae228ead6d807/assets/deities/chegong/deny.webp","v/df0ae228ead6d807/assets/deities/chegong/portrait.webp","v/df0ae228ead6d807/assets/deities/chegong/uncertain.webp","v/df0ae228ead6d807/assets/deities/chenghuang/allow.webp","v/df0ae228ead6d807/assets/deities/chenghuang/deny.webp","v/df0ae228ead6d807/assets/deities/chenghuang/portrait.webp","v/df0ae228ead6d807/assets/deities/chenghuang/uncertain.webp","v/df0ae228ead6d807/assets/deities/guandi/allow.webp","v/df0ae228ead6d807/assets/deities/guandi/deny.webp","v/df0ae228ead6d807/assets/deities/guandi/portrait.webp","v/df0ae228ead6d807/assets/deities/guandi/uncertain.webp","v/df0ae228ead6d807/assets/deities/guanyin/allow.webp","v/df0ae228ead6d807/assets/deities/guanyin/deny.webp","v/df0ae228ead6d807/assets/deities/guanyin/portrait.webp","v/df0ae228ead6d807/assets/deities/guanyin/uncertain.webp","v/df0ae228ead6d807/assets/deities/jigong/allow.webp","v/df0ae228ead6d807/assets/deities/jigong/deny.webp","v/df0ae228ead6d807/assets/deities/jigong/portrait.webp","v/df0ae228ead6d807/assets/deities/jigong/uncertain.webp","v/df0ae228ead6d807/assets/deities/luzu/allow.webp","v/df0ae228ead6d807/assets/deities/luzu/deny.webp","v/df0ae228ead6d807/assets/deities/luzu/portrait.webp","v/df0ae228ead6d807/assets/deities/luzu/uncertain.webp","v/df0ae228ead6d807/assets/deities/manifest.json","v/df0ae228ead6d807/assets/deities/mazu/allow.webp","v/df0ae228ead6d807/assets/deities/mazu/deny.webp","v/df0ae228ead6d807/assets/deities/mazu/portrait.webp","v/df0ae228ead6d807/assets/deities/mazu/uncertain.webp","v/df0ae228ead6d807/assets/deities/nezha/allow.webp","v/df0ae228ead6d807/assets/deities/nezha/deny.webp","v/df0ae228ead6d807/assets/deities/nezha/fullbody.webp","v/df0ae228ead6d807/assets/deities/nezha/portrait.webp","v/df0ae228ead6d807/assets/deities/nezha/uncertain.webp","v/df0ae228ead6d807/assets/deities/tudi/allow.webp","v/df0ae228ead6d807/assets/deities/tudi/deny.webp","v/df0ae228ead6d807/assets/deities/tudi/portrait.webp","v/df0ae228ead6d807/assets/deities/tudi/uncertain.webp","v/df0ae228ead6d807/assets/deities/wenchang/allow.webp","v/df0ae228ead6d807/assets/deities/wenchang/deny.webp","v/df0ae228ead6d807/assets/deities/wenchang/portrait.webp","v/df0ae228ead6d807/assets/deities/wenchang/uncertain.webp","v/df0ae228ead6d807/assets/deities/wongtaisinn/allow.webp","v/df0ae228ead6d807/assets/deities/wongtaisinn/deny.webp","v/df0ae228ead6d807/assets/deities/wongtaisinn/portrait.webp","v/df0ae228ead6d807/assets/deities/wongtaisinn/uncertain.webp","v/df0ae228ead6d807/assets/deities/xuantian/allow.webp","v/df0ae228ead6d807/assets/deities/xuantian/deny.webp","v/df0ae228ead6d807/assets/deities/xuantian/portrait.webp","v/df0ae228ead6d807/assets/deities/xuantian/uncertain.webp","v/df0ae228ead6d807/assets/deities/yudi/allow.webp","v/df0ae228ead6d807/assets/deities/yudi/deny.webp","v/df0ae228ead6d807/assets/deities/yudi/portrait.webp","v/df0ae228ead6d807/assets/deities/yudi/uncertain.webp","v/df0ae228ead6d807/assets/deities/yuelao/allow.webp","v/df0ae228ead6d807/assets/deities/yuelao/deny.webp","v/df0ae228ead6d807/assets/deities/yuelao/portrait.webp","v/df0ae228ead6d807/assets/deities/yuelao/uncertain.webp","v/df0ae228ead6d807/assets/deities/zhuge/allow.webp","v/df0ae228ead6d807/assets/deities/zhuge/deny.webp","v/df0ae228ead6d807/assets/deities/zhuge/portrait.webp","v/df0ae228ead6d807/assets/deities/zhuge/uncertain.webp","v/df0ae228ead6d807/assets/fonts/home_calligraphy.ttf","v/df0ae228ead6d807/assets/fonts/jiao_brush.ttf","v/df0ae228ead6d807/assets/fonts/ritual_serif.otf","v/df0ae228ead6d807/assets/jiaobei/MA-SHAN-ZHENG-OFL.txt","v/df0ae228ead6d807/assets/jiaobei/nezha_wellcome.webp","v/df0ae228ead6d807/assets/legacy-signs.json","v/df0ae228ead6d807/assets/licenses/ritual-serif-OFL.txt","v/df0ae228ead6d807/assets/LUNAR-LICENSE.txt","v/df0ae228ead6d807/assets/series/caishen.json","v/df0ae228ead6d807/assets/series/chegong.json","v/df0ae228ead6d807/assets/series/chenghuang.json","v/df0ae228ead6d807/assets/series/guanyin.json","v/df0ae228ead6d807/assets/series/index.json","v/df0ae228ead6d807/assets/series/jiazi.json","v/df0ae228ead6d807/assets/series/jigong.json","v/df0ae228ead6d807/assets/series/luzu.json","v/df0ae228ead6d807/assets/series/mazu.json","v/df0ae228ead6d807/assets/series/QIANTONG-LICENSE.txt","v/df0ae228ead6d807/assets/series/tudi.json","v/df0ae228ead6d807/assets/series/wenchang.json","v/df0ae228ead6d807/assets/series/wongtaisinn.json","v/df0ae228ead6d807/assets/series/xuantian.json","v/df0ae228ead6d807/assets/series/yudi.json","v/df0ae228ead6d807/assets/series/yuelao.json","v/df0ae228ead6d807/assets/series/zhuge.json","v/df0ae228ead6d807/assets/signs.json","v/df0ae228ead6d807/assets/tarot/cards/00.webp","v/df0ae228ead6d807/assets/tarot/cards/01.webp","v/df0ae228ead6d807/assets/tarot/cards/02.webp","v/df0ae228ead6d807/assets/tarot/cards/03.webp","v/df0ae228ead6d807/assets/tarot/cards/04.webp","v/df0ae228ead6d807/assets/tarot/cards/05.webp","v/df0ae228ead6d807/assets/tarot/cards/06.webp","v/df0ae228ead6d807/assets/tarot/cards/07.webp","v/df0ae228ead6d807/assets/tarot/cards/08.webp","v/df0ae228ead6d807/assets/tarot/cards/09.webp","v/df0ae228ead6d807/assets/tarot/cards/10.webp","v/df0ae228ead6d807/assets/tarot/cards/11.webp","v/df0ae228ead6d807/assets/tarot/cards/12.webp","v/df0ae228ead6d807/assets/tarot/cards/13.webp","v/df0ae228ead6d807/assets/tarot/cards/14.webp","v/df0ae228ead6d807/assets/tarot/cards/15.webp","v/df0ae228ead6d807/assets/tarot/cards/16.webp","v/df0ae228ead6d807/assets/tarot/cards/17.webp","v/df0ae228ead6d807/assets/tarot/cards/18.webp","v/df0ae228ead6d807/assets/tarot/cards/19.webp","v/df0ae228ead6d807/assets/tarot/cards/20.webp","v/df0ae228ead6d807/assets/tarot/cards/21.webp","v/df0ae228ead6d807/assets/tarot/cards/22.webp","v/df0ae228ead6d807/assets/tarot/cards/23.webp","v/df0ae228ead6d807/assets/tarot/cards/24.webp","v/df0ae228ead6d807/assets/tarot/cards/25.webp","v/df0ae228ead6d807/assets/tarot/cards/26.webp","v/df0ae228ead6d807/assets/tarot/cards/27.webp","v/df0ae228ead6d807/assets/tarot/cards/28.webp","v/df0ae228ead6d807/assets/tarot/cards/29.webp","v/df0ae228ead6d807/assets/tarot/cards/30.webp","v/df0ae228ead6d807/assets/tarot/cards/31.webp","v/df0ae228ead6d807/assets/tarot/cards/32.webp","v/df0ae228ead6d807/assets/tarot/cards/33.webp","v/df0ae228ead6d807/assets/tarot/cards/34.webp","v/df0ae228ead6d807/assets/tarot/cards/35.webp","v/df0ae228ead6d807/assets/tarot/cards/36.webp","v/df0ae228ead6d807/assets/tarot/cards/37.webp","v/df0ae228ead6d807/assets/tarot/cards/38.webp","v/df0ae228ead6d807/assets/tarot/cards/39.webp","v/df0ae228ead6d807/assets/tarot/cards/40.webp","v/df0ae228ead6d807/assets/tarot/cards/41.webp","v/df0ae228ead6d807/assets/tarot/cards/42.webp","v/df0ae228ead6d807/assets/tarot/cards/43.webp","v/df0ae228ead6d807/assets/tarot/cards/44.webp","v/df0ae228ead6d807/assets/tarot/cards/45.webp","v/df0ae228ead6d807/assets/tarot/cards/46.webp","v/df0ae228ead6d807/assets/tarot/cards/47.webp","v/df0ae228ead6d807/assets/tarot/cards/48.webp","v/df0ae228ead6d807/assets/tarot/cards/49.webp","v/df0ae228ead6d807/assets/tarot/cards/50.webp","v/df0ae228ead6d807/assets/tarot/cards/51.webp","v/df0ae228ead6d807/assets/tarot/cards/52.webp","v/df0ae228ead6d807/assets/tarot/cards/53.webp","v/df0ae228ead6d807/assets/tarot/cards/54.webp","v/df0ae228ead6d807/assets/tarot/cards/55.webp","v/df0ae228ead6d807/assets/tarot/cards/56.webp","v/df0ae228ead6d807/assets/tarot/cards/57.webp","v/df0ae228ead6d807/assets/tarot/cards/58.webp","v/df0ae228ead6d807/assets/tarot/cards/59.webp","v/df0ae228ead6d807/assets/tarot/cards/60.webp","v/df0ae228ead6d807/assets/tarot/cards/61.webp","v/df0ae228ead6d807/assets/tarot/cards/62.webp","v/df0ae228ead6d807/assets/tarot/cards/63.webp","v/df0ae228ead6d807/assets/tarot/cards/64.webp","v/df0ae228ead6d807/assets/tarot/cards/65.webp","v/df0ae228ead6d807/assets/tarot/cards/66.webp","v/df0ae228ead6d807/assets/tarot/cards/67.webp","v/df0ae228ead6d807/assets/tarot/cards/68.webp","v/df0ae228ead6d807/assets/tarot/cards/69.webp","v/df0ae228ead6d807/assets/tarot/cards/70.webp","v/df0ae228ead6d807/assets/tarot/cards/71.webp","v/df0ae228ead6d807/assets/tarot/cards/72.webp","v/df0ae228ead6d807/assets/tarot/cards/73.webp","v/df0ae228ead6d807/assets/tarot/cards/74.webp","v/df0ae228ead6d807/assets/tarot/cards/75.webp","v/df0ae228ead6d807/assets/tarot/cards/76.webp","v/df0ae228ead6d807/assets/tarot/cards/77.webp","v/df0ae228ead6d807/assets/tarot/scan-trim.json","v/df0ae228ead6d807/assets/tarot/semantics.json","v/df0ae228ead6d807/assets/tarot/waite.json","v/df0ae228ead6d807/device.mjs","v/df0ae228ead6d807/icons/apple.png","v/df0ae228ead6d807/icons/icon192.png","v/df0ae228ead6d807/icons/icon512.png","v/df0ae228ead6d807/jiao.mjs","v/df0ae228ead6d807/rules.mjs","v/df0ae228ead6d807/sign.mjs","v/df0ae228ead6d807/storage.mjs","v/df0ae228ead6d807/style.css","v/df0ae228ead6d807/tarot-reading.mjs","v/df0ae228ead6d807/tarot.mjs","v/df0ae228ead6d807/vendor/LUNAR-LICENSE.txt","v/df0ae228ead6d807/vendor/lunar.js"];
const BASE=new URL(self.registration.scope);
const PREFIX="yinian:"+BASE.pathname+":";
const CACHE=PREFIX+RELEASE;
const selfURL=path=>new URL(path,BASE).href;
const seed=path=>new Request(selfURL(path),{cache:path.startsWith(RELEASE+"/")?"default":"reload"});
async function save(cache,path){
  const url=selfURL(path);
  if(await cache.match(url))return;
  const res=await fetch(seed(path));
  if(!res.ok||res.status!==200||res.redirected)throw Error("Resource "+path+" "+res.status);
  await cache.put(url,res);
}
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>Promise.all(BOOT.map(path=>save(cache,path)))));
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
    await self.clients.claim();
  })());
});
let prefetch;
const ports=new Set();
const report=data=>{for(const port of ports)port.postMessage(data);};
async function offlinePack(){
  const cache=await caches.open(CACHE);let next=0,loaded=0,failed=0;
  await Promise.all(Array.from({length:6},async()=>{
    while(next<ALL.length){
      const path=ALL[next++];
      try{await save(cache,path);}catch{failed++;}
      loaded++;
      if(loaded%6===0||loaded===ALL.length)report({status:"progress",loaded,total:ALL.length});
    }
  }));
  report({status:failed?"error":"done",total:ALL.length});
}
self.addEventListener("message",event=>{
  if(event.data?.type!=="prefetch-all"||!event.ports[0])return;
  ports.add(event.ports[0]);
  prefetch??=offlinePack().catch(()=>report({status:"error"})).finally(()=>{prefetch=null;ports.clear();});
  event.waitUntil(prefetch);
});
async function sliceAudio(response,requested){
  const value=requested.match(/^bytes=(\d*)-(\d*)$/);
  if(!value||(!value[1]&&!value[2]))return new Response(null,{status:416});
  const body=await response.arrayBuffer(), size=body.byteLength;
  const start=value[1]?Number(value[1]):Math.max(0,size-Number(value[2]));
  const last=value[1]&&value[2]?Math.min(size-1,Number(value[2])):size-1;
  if(start<0||start>=size||last<start)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
  return new Response(body.slice(start,last+1),{status:206,headers:{
    "Content-Type":response.headers.get("Content-Type")||"audio/mpeg","Accept-Ranges":"bytes",
    "Content-Range":"bytes "+start+"-"+last+"/"+size,"Content-Length":String(last-start+1)
  }});
}
self.addEventListener("fetch",event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=="GET"||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
  const relative=url.pathname.slice(BASE.pathname.length);
  if(req.mode==="navigate"){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      return await cache.match(selfURL("./"))??fetch(req);
    })());return;
  }
  if(!relative.startsWith(RELEASE+"/")&&relative!=="manifest.webmanifest")return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE), range=req.headers.get("Range"), cached=await cache.match(url.href);
    if(cached)return range?sliceAudio(cached,range):cached;
    if(range){
      try{
        const full=await fetch(new Request(url.href));
        if(full.ok&&full.status===200){await cache.put(url.href,full.clone());return sliceAudio(full,range);}
      }catch{}
      return fetch(req);
    }
    const response=await fetch(req);
    if(response.ok&&response.status===200&&!response.redirected)await cache.put(url.href,response.clone());
    return response;
  })());
});
