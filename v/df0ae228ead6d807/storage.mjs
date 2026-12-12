const defaults = {music:true,audio:true,haptics:true,shake:true,installDismissed:false};
let connection;
function open(){
  return connection ??= new Promise((resolve,reject)=>{
    const request=indexedDB.open("yinian-pwa",1);
    request.onupgradeneeded=()=>{
      for (const [name,keyPath] of [["settings",null],["draws","slot"],["history","id"],["favorites","key"]])
        request.result.createObjectStore(name,keyPath?{keyPath}:undefined);
    };
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
const result=request=>new Promise((resolve,reject)=>{
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
});
async function transaction(names,mode,process){
  const db=await open(), tx=db.transaction(names,mode);
  const done=new Promise((resolve,reject)=>{
    tx.oncomplete=resolve;
    tx.onabort=()=>reject(tx.error??new Error("IndexedDB transaction aborted"));
    tx.onerror=()=>reject(tx.error??new Error("IndexedDB transaction failed"));
  });
  const [value]=await Promise.all([process(name=>tx.objectStore(name)),done]);
  return value;
}
export const loadSettings=()=>transaction(["settings"],"readonly",async get=>({...defaults,...await result(get("settings").get("main"))}));
export const saveSettings=patch=>transaction(["settings"],"readwrite",async get=>{
  const store=get("settings"), value={...defaults,...await result(store.get("main")),...patch};
  await result(store.put(value,"main")); return value;
});
export function uuid(){return crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,"0")).join("");}
export function resolveSign(slot,candidate,now=Date.now()){
  return transaction(["draws","history"],"readwrite",async get=>{
    const draws=get("draws"), old=await result(draws.get(slot));
    if(old&&now>=old.startedAt&&now-old.startedAt<600000)return old.sign;
    await Promise.all([result(draws.put({slot,sign:candidate,startedAt:now})),
      result(get("history").put({id:uuid(),kind:"sign",timestamp:now,data:candidate}))]);
    return candidate;
  });
}
export const saveHistory=record=>transaction(["history"],"readwrite",async get=>{await result(get("history").put(record));return record;});
const list=(table,field)=>transaction([table],"readonly",async get=>(await result(get(table).getAll())).sort((a,b)=>b[field]-a[field]));
export const history=()=>list("history","timestamp");
export const favorites=()=>list("favorites","favoritedAt");
export const isFavorite=key=>transaction(["favorites"],"readonly",async get=>Boolean(await result(get("favorites").get(key))));
export const toggleFavorite=(key,record)=>transaction(["favorites"],"readwrite",async get=>{
  const store=get("favorites"), present=Boolean(await result(store.get(key)));
  await result(present?store.delete(key):store.put({...record,key,favoritedAt:Date.now()}));
  return !present;
});
export const clearHistory=kind=>transaction(["history"],"readwrite",async get=>{
  const store=get("history");
  if(!kind){await result(store.clear());return;}
  const rows=await result(store.getAll());
  await Promise.all(rows.filter(row=>row.kind===kind).map(row=>result(store.delete(row.id))));
});
