// Optional, offline-only cinematic player (supports single clip or ordered multi-clip sequence).
// No asset means no delay and no network request.
export function playTytoIntro({
 src,clips,dialog,video,play,skip,titleEl,title,skipLabel,playLabel,ariaLabel,
 reduced,autoSkipOnReduced=false,mute,silent=false,onDone
}){
 const list=(Array.isArray(clips)?clips:(src?[src]:[]))
  .map(item=>typeof item==='string'?{src:item}:item)
  .filter(item=>item&&item.src);
 if(!list.length||(reduced&&autoSkipOnReduced)){onDone();return;}
 let finished=false,started=false,deadline,idx=0;
 const finish=()=>{
  if(finished)return;
  finished=true;clearTimeout(deadline);
  dialog.removeEventListener('cancel',cancel);
  dialog.removeEventListener('keydown',keys);
  video.onended=video.onerror=video.onplaying=video.ontimeupdate=null;
  play.onclick=skip.onclick=null;
  video.pause();video.removeAttribute('src');video.load();
  dialog.close();onDone();
 };
 const cancel=e=>{e.preventDefault();finish();};
 const keys=e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish();}
 };
 const loadStep=i=>{
  if(finished)return;
  if(i>=list.length){finish();return;}
  idx=i;let stepDone=false;
  clearTimeout(deadline);
  // Per-clip watchdog bounds failed loading, stalled playback, and unresolved play promises.
  deadline=setTimeout(finish,12000);
  const clip=list[i];
  const advance=()=>{
   if(finished||stepDone||idx!==i)return;
   stepDone=true;
   if(i+1<list.length)loadStep(i+1);
   else finish();
  };
  video.onended=advance;
  video.onerror=finish;
  video.ontimeupdate=clip.endAt!=null?()=>{
   if(!finished&&!stepDone&&idx===i&&Number(video.currentTime)>=clip.endAt)advance();
  }:null;
  video.src=clip.src;video.muted=Boolean(silent||mute);
  try{const attempt=video.play();attempt?.catch?.(finish);}catch{finish();}
 };
 const begin=()=>{
  if(started||finished)return;
  started=true;play.hidden=true;video.hidden=false;
  loadStep(0);
 };
 if(titleEl&&title!==undefined)titleEl.textContent=title;
 if(skipLabel!==undefined)skip.textContent=skipLabel;
 if(playLabel!==undefined)play.textContent=playLabel;
 if(ariaLabel!==undefined&&video.setAttribute)video.setAttribute('aria-label',ariaLabel);
 video.hidden=true;video.onended=video.onerror=finish;video.ontimeupdate=null;
 skip.onclick=finish;play.onclick=begin;
 dialog.addEventListener('cancel',cancel);
 dialog.addEventListener('keydown',keys);
 play.hidden=!reduced;
 try{dialog.showModal();}catch{finish();return;}
 // Reduced-motion users enter gameplay by default, or explicitly choose Play.
 skip.focus();
 if(!reduced)begin();
}
