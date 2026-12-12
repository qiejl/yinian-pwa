export function createDevice({asset,getSettings,onShake}){
  const track=new Audio();
  track.loop=true;
  track.preload="none";
  let activated=false, module=null, audioContext, peak=null, trough=false, prior=-Infinity;
  const effects=new Map();
  let motion=typeof window.DeviceMotionEvent==="undefined"?"unsupported":
    typeof window.DeviceMotionEvent.requestPermission==="function"?"permission":"granted";
  function music(){
    if(!activated||!module||!getSettings().music||document.hidden){track.pause();return;}
    const url=asset("audio/"+module+"_music.mp3");
    if(track.src!==url)track.src=url;
    track.play().catch(()=>{});
  }
  function activate(){
    activated=true;
    const AudioCtor=window.AudioContext??window.webkitAudioContext;
    if(AudioCtor) {
      audioContext??=new AudioCtor();
      audioContext.resume().catch(()=>{});
    }
    music();
  }
  async function play(name){
    if(!activated||!getSettings().audio||document.hidden||!audioContext)return;
    const url=asset("audio/"+name+(name.startsWith("tarot_")?".mp3":".wav"));
    if(!effects.has(url)){
      const pending=fetch(url).then(response=>{
        if(!response.ok)throw Error("Audio unavailable");
        return response.arrayBuffer();
      }).then(bytes=>audioContext.decodeAudioData(bytes));
      effects.set(url,pending);
      pending.catch(()=>effects.delete(url));
    }
    try{
      const buffer=await effects.get(url);
      if(!getSettings().audio||document.hidden)return;
      const sound=audioContext.createBufferSource();
      sound.buffer=buffer;sound.connect(audioContext.destination);sound.start();
    }catch{}
  }
  function sample(event){
    if(motion!=="granted"||!getSettings().shake||document.hidden)return;
    const vector=event.accelerationIncludingGravity;
    if(!vector||[vector.x,vector.y,vector.z].some(v=>typeof v!=="number"))return;
    const {x,y,z}=vector, now=performance.now(), magnitude=x*x+y*y+z*z;
    if(now-prior<1200)return;
    if(peak!==null&&now-peak>440){peak=null;trough=false;}
    if(magnitude<225&&peak!==null)trough=true;
    if(magnitude<576)return;
    if(peak===null){peak=now;return;}
    if(trough&&now-peak>=85){prior=now;peak=null;trough=false;onShake();}
  }
  window.addEventListener("devicemotion",sample);
  document.addEventListener("visibilitychange",()=>{peak=null;trough=false;music();});
  return {activate,play,setMusic(value){module=value;music();},
    tap(){if(getSettings().haptics)try{navigator.vibrate?.(22);}catch{}},
    motionStatus:()=>motion,
    async requestMotion(){
      if(motion==="unsupported"||motion==="granted")return motion;
      try{motion=await window.DeviceMotionEvent.requestPermission()==="granted"?"granted":"denied";}
      catch{motion="denied";}
      return motion;
    }};
}
