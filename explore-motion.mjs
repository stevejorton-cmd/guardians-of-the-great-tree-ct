export const DIR_VECTORS={
 up:[0,-1],
 down:[0,1],
 left:[-1,0],
 right:[1,0]
};

export const OPPOSITE_DIR={
 up:'down',
 down:'up',
 left:'right',
 right:'left'
};

export const MOTION_CONFIG={
 sorenSpeed:5.2,
 gylfieSpeed:5.4,
 gylfieCatchupSpeed:6.1,
 sorenStrideHz:2.25,
 gylfieStrideHz:3.15,
 turnBufferMs:200,
 maxDtSec:0.05,
 camFollowRate:14,
 reducedStepMs:175
};

export const OWL_LOCOMOTION={
 soren:{speed:5.2,strideHz:2.25,lateralTiltDeg:1.5,backTiltDeg:-0.8,axialTiltDeg:1.2,stepSquash:0.988,stepStretchX:1.012,adultFlier:false},
 gylfie:{speed:5.4,catchupSpeed:6.1,strideHz:3.15,lateralTiltDeg:2.1,backTiltDeg:-1.2,axialTiltDeg:1.6,stepSquash:0.992,stepStretchX:1.008,adultFlier:false},
 noctus:{speed:2.35,strideHz:1.38,lateralTiltDeg:0.9,backTiltDeg:-0.5,axialTiltDeg:0.8,stepSquash:0.978,stepStretchX:1.020,adultFlier:true},
 marella:{speed:1.95,strideHz:1.30,lateralTiltDeg:0.8,backTiltDeg:-0.4,axialTiltDeg:0.7,stepSquash:0.980,stepStretchX:1.018,adultFlier:true},
 kludd:{speed:3.35,strideHz:2.05,lateralTiltDeg:2.1,backTiltDeg:-1.0,axialTiltDeg:1.5,stepSquash:0.978,stepStretchX:1.018,adultFlier:false},
 eglantine:{speed:3.85,strideHz:3.35,gaitStyle:'hop',hopLiftPx:5.5,lateralTiltDeg:2.2,backTiltDeg:-1.3,axialTiltDeg:1.7,stepSquash:0.984,stepStretchX:1.016,adultFlier:false},
 guard:{speed:2.05,strideHz:1.25,lateralTiltDeg:1.1,backTiltDeg:-0.6,axialTiltDeg:0.9,stepSquash:0.972,stepStretchX:1.024,adultFlier:true},
 grimble:{speed:2.8,strideHz:1.75,lateralTiltDeg:1.2,backTiltDeg:-0.6,axialTiltDeg:1.0,stepSquash:0.984,stepStretchX:1.015,adultFlier:true},
 digger:{speed:3.0,strideHz:2.4,lateralTiltDeg:1.4,backTiltDeg:-0.7,axialTiltDeg:1.1,stepSquash:0.990,stepStretchX:1.010,adultFlier:true},
 sorter:{speed:3.0,strideHz:2.4,lateralTiltDeg:1.4,backTiltDeg:-0.7,axialTiltDeg:1.1,stepSquash:0.990,stepStretchX:1.010,adultFlier:false},
 twilight:{speed:1.95,strideHz:1.18,lateralTiltDeg:0.8,backTiltDeg:-0.4,axialTiltDeg:0.7,stepSquash:0.970,stepStretchX:1.026,adultFlier:true},
 brother:{speed:1.95,strideHz:1.18,lateralTiltDeg:0.8,backTiltDeg:-0.4,axialTiltDeg:0.7,stepSquash:0.970,stepStretchX:1.026,adultFlier:true},
 beanpole:{speed:1.95,strideHz:1.18,lateralTiltDeg:0.8,backTiltDeg:-0.4,axialTiltDeg:0.7,stepSquash:0.970,stepStretchX:1.026,adultFlier:false},
 otulissa:{speed:2.85,strideHz:1.85,lateralTiltDeg:0.9,backTiltDeg:-0.4,axialTiltDeg:0.7,stepSquash:0.986,stepStretchX:1.012,adultFlier:true},
 primrose:{speed:4.2,strideHz:3.1,lateralTiltDeg:1.9,backTiltDeg:-1.1,axialTiltDeg:1.5,stepSquash:0.992,stepStretchX:1.008,adultFlier:true},
 captive:{speed:4.2,strideHz:3.1,lateralTiltDeg:1.9,backTiltDeg:-1.1,axialTiltDeg:1.5,stepSquash:0.992,stepStretchX:1.008,adultFlier:false},
 bramble:{speed:3.1,strideHz:1.78,lateralTiltDeg:1.8,backTiltDeg:-0.9,axialTiltDeg:1.3,stepSquash:0.975,stepStretchX:1.022,adultFlier:false},
 finch:{speed:4.1,strideHz:2.9,lateralTiltDeg:2.2,backTiltDeg:-1.2,axialTiltDeg:1.6,stepSquash:0.990,stepStretchX:1.010,adultFlier:false},
 _default:{speed:3.0,strideHz:1.8,lateralTiltDeg:1.2,backTiltDeg:-0.6,axialTiltDeg:1.0,stepSquash:0.984,stepStretchX:1.015,adultFlier:false}
};

export function locomotionFor(id){
 const raw=String(id||'').replace(/\d+$/,'');
 if(OWL_LOCOMOTION[id])return OWL_LOCOMOTION[id];
 if(OWL_LOCOMOTION[raw])return OWL_LOCOMOTION[raw];
 if(raw==='raider'||raw==='fguard'||raw==='overseer'||raw==='carrier'||raw==='attendant'||raw==='registrar')return OWL_LOCOMOTION.guard;
 return OWL_LOCOMOTION._default;
}

export function canOwlFlyNow(id,storyFlags={}){
 const raw=String(id||'').replace(/\d+$/,'');
 if(raw==='soren'||raw==='gylfie')return Boolean(storyFlags?.flightUnlocked);
 if(raw==='eglantine')return Boolean(storyFlags?.act2Started||storyFlags?.eglantineReunited);
 if(raw==='kludd'||raw==='bramble'||raw==='finch'||raw==='sorter'||raw==='beanpole'||raw==='captive'||raw==='plithiver'||raw==='fernwick')return false;
 if(raw==='raider'||raw==='fguard'||raw==='krag'||raw==='masked_leader'||raw==='ezylryb'||raw==='bubo')return true;
 return Boolean(locomotionFor(raw).adultFlier);
}

export function keyToExploreDir(key){
 if(key==='ArrowUp'||key==='w'||key==='W')return 'up';
 if(key==='ArrowDown'||key==='s'||key==='S')return 'down';
 if(key==='ArrowLeft'||key==='a'||key==='A')return 'left';
 if(key==='ArrowRight'||key==='d'||key==='D')return 'right';
 return null;
}

export function createExploreInput(){
 return {held:[],bufferedDir:null,bufferedAt:0,pendingTapDir:null};
}

export function pressExploreDir(input,dir,nowMs=0){
 if(!input||!dir||!DIR_VECTORS[dir])return;
 input.held=input.held.filter(d=>d!==dir);
 input.held.push(dir);
 input.bufferedDir=dir;
 input.bufferedAt=nowMs;
 input.pendingTapDir=dir;
}

export function releaseExploreDir(input,dir){
 if(!input||!dir)return;
 input.held=input.held.filter(d=>d!==dir);
}

export function clearExploreInput(input){
 if(!input)return;
 input.held.length=0;
 input.bufferedDir=null;
 input.bufferedAt=0;
 input.pendingTapDir=null;
}

export function chooseNextMoveDir(input,nowMs,canStepDir,currentDir=null,bufferMs=MOTION_CONFIG.turnBufferMs){
 if(!input||typeof canStepDir!=='function')return null;
 if(input.bufferedDir){
  const fresh=(nowMs-input.bufferedAt)<=bufferMs;
  if(!fresh){
   input.bufferedDir=null;
   input.bufferedAt=0;
  }else if(input.bufferedDir!==currentDir&&canStepDir(input.bufferedDir)){
   const pick=input.bufferedDir;
   input.bufferedDir=null;
   input.bufferedAt=0;
   input.pendingTapDir=null;
   return pick;
  }
 }
 for(let i=input.held.length-1;i>=0;i--){
  const d=input.held[i];
  if(canStepDir(d)){
   input.pendingTapDir=null;
   if(input.bufferedDir===d){input.bufferedDir=null;input.bufferedAt=0;}
   return d;
  }
 }
 if(input.pendingTapDir){
  const tap=input.pendingTapDir;
  input.pendingTapDir=null;
  if(canStepDir(tap))return tap;
 }
 return null;
}

export function tryReverseSegment(seg,newDir){
 if(!seg||!newDir||OPPOSITE_DIR[seg.dir]!==newDir)return null;
 if(!(seg.progress>0.04&&seg.progress<0.96))return null;
 return {
  fromWx:seg.toWx,
  fromWy:seg.toWy,
  toWx:seg.fromWx,
  toWy:seg.fromWy,
  dir:newDir,
  progress:1-seg.progress
 };
}

export function computeOwlStrideFrame(id,heading,stridePhase,dirPoseFn,stepProgress=null){
 const phase=((Number(stridePhase)||0)%1+1)%1;
 const beat=Math.floor(phase*4);
 const isPass=beat===1||beat===3;
 const pose=typeof dirPoseFn==='function'
  ?(beat===0?dirPoseFn(id,heading,'walk',0):beat===2?dirPoseFn(id,heading,'walk',1):dirPoseFn(id,heading,'idle',0))
  :null;
 const loc=locomotionFor(id);
 const axial=heading==='up'||heading==='down';
 let stepTilt=0;
 if(axial){
  stepTilt=beat===0?loc.axialTiltDeg:beat===2?-loc.axialTiltDeg:0;
 }else{
  const hSign=heading==='right'?1:-1;
  stepTilt=beat===0?loc.lateralTiltDeg*hSign:beat===2?loc.backTiltDeg*hSign:0;
 }
 const isHop=loc.gaitStyle==='hop';
 let liftY=0;
 let crouchSy=isPass?loc.stepSquash:1;
 let crouchSx=isPass?loc.stepStretchX:1;
 if(isHop){
  const u=typeof stepProgress==='number'?Math.max(0,Math.min(1,stepProgress)):phase;
  const rawLift=-Math.sin(u*Math.PI)*(loc.hopLiftPx||5.5);
  liftY=Math.abs(rawLift)<1e-6?0:rawLift;
  if(u<0.12||u>0.88){crouchSy=0.955;crouchSx=1.032;}
 }
 return {
  pose,
  beat,
  liftY,
  air:0,
  flight:false,
  crouchSy,
  crouchSx,
  stepTilt
 };
}

export function pushTrailPoint(trail,wx,wy,maxLen=24){
 if(!Array.isArray(trail))return;
 const last=trail[trail.length-1];
 if(last&&last.wx===wx&&last.wy===wy)return;
 trail.push({wx,wy});
 while(trail.length>maxLen)trail.shift();
}

function headingFromDelta(dx,dy,fallback='right'){
 if(Math.abs(dy)>=Math.abs(dx)&&dy!==0)return dy<0?'up':'down';
 if(dx!==0)return dx<0?'left':'right';
 return fallback;
}

export function advanceCompanionTrail(comp,trail,dt,sorenWx,sorenWy,cfg=MOTION_CONFIG,owlId='gylfie'){
 if(!comp||!Array.isArray(trail)||trail.length===0)return comp;
 if(trail.length===1){
  comp.idx=0;comp.t=0;comp.wx=trail[0].wx;comp.wy=trail[0].wy;comp.moving=false;
  return comp;
 }
 const safeDt=Math.max(0,Math.min(Number(dt)||0,cfg.maxDtSec||0.05));
 if(comp.idx<0)comp.idx=0;
 if(comp.idx>=trail.length-1){
  comp.idx=trail.length-1;
  comp.t=0;
  comp.wx=trail[comp.idx].wx;
  comp.wy=trail[comp.idx].wy;
  comp.moving=false;
  return comp;
 }
 let distAlong=0;
 {
  const a=trail[comp.idx],b=trail[comp.idx+1];
  const segLen=Math.hypot(b.wx-a.wx,b.wy-a.wy);
  distAlong+=Math.max(0,(1-comp.t)*segLen);
  for(let i=comp.idx+1;i<trail.length-1;i++){
   distAlong+=Math.hypot(trail[i+1].wx-trail[i].wx,trail[i+1].wy-trail[i].wy);
  }
 }
 const tail=trail[trail.length-1];
 const sorenRem=Math.hypot(sorenWx-tail.wx,sorenWy-tail.wy);
 const totalGap=distAlong+sorenRem;
 const targetSpacing=1.0;
 const excess=totalGap-targetSpacing;
 if(excess<=0.002){
  const curA=trail[comp.idx],curB=trail[comp.idx+1];
  comp.wx=curA.wx+(curB.wx-curA.wx)*comp.t;
  comp.wy=curA.wy+(curB.wy-curA.wy)*comp.t;
  comp.moving=false;
  return comp;
 }
 const compLoc=locomotionFor(owlId);
 const speed=totalGap>1.15?(cfg.gylfieCatchupSpeed||compLoc.catchupSpeed||6.1):(cfg.gylfieSpeed||compLoc.speed||5.4);
 let travel=Math.min(excess,safeDt*speed,distAlong);
 while(travel>1e-6&&comp.idx<trail.length-1){
  const a=trail[comp.idx],b=trail[comp.idx+1];
  const segLen=Math.hypot(b.wx-a.wx,b.wy-a.wy);
  if(segLen<=1e-6){comp.idx++;comp.t=0;continue;}
  const rem=(1-comp.t)*segLen;
  if(travel<rem){
   comp.t+=travel/segLen;
   comp.heading=headingFromDelta(b.wx-a.wx,b.wy-a.wy,comp.heading||'right');
   travel=0;
  }else{
   travel-=rem;
   comp.idx++;
   comp.t=0;
   comp.heading=headingFromDelta(b.wx-a.wx,b.wy-a.wy,comp.heading||'right');
  }
 }
 if(comp.idx>=trail.length-1){
  comp.idx=trail.length-1;
  comp.t=0;
  comp.wx=trail[comp.idx].wx;
  comp.wy=trail[comp.idx].wy;
 }else{
  const a=trail[comp.idx],b=trail[comp.idx+1];
  comp.wx=a.wx+(b.wx-a.wx)*comp.t;
  comp.wy=a.wy+(b.wy-a.wy)*comp.t;
 }
 if(comp.idx>4){
  const drop=comp.idx-4;
  trail.splice(0,drop);
  comp.idx-=drop;
 }
 comp.moving=true;
 comp.stridePhase=((comp.stridePhase||0)+safeDt*(cfg.gylfieStrideHz||compLoc.strideHz||3.15))%1;
 return comp;
}

export const CAMERA_CONFIG={
 closeLookAheadX:1.15,
 closeLookAheadY:0.72,
 commitDistTiles:1.15,
 lookAheadRate:2.6,
 maxLookSpeed:1.45,
 closeFollowRate:8.5,
 wideFollowRate:14.0,
 hopLandingBias:0.38,
 hopMarginX:1.35,
 hopMarginY:1.15,
 maxLookDtSec:0.22
};

export function createCameraRig(){
 return {
  lookX:0,
  lookY:0,
  desiredLookX:0,
  desiredLookY:0,
  travelDir:null,
  travelDist:0,
  lastWx:null,
  lastWy:null
 };
}

export function stepCameraLookAhead(rig,{wx=0,wy=0,dir=null,moving=false,dt=0,closeActive=false,snap=false}={},cfg=CAMERA_CONFIG){
 if(!rig)return {lookX:0,lookY:0};
 if(snap||!closeActive){
  rig.lookX=0;
  rig.lookY=0;
  rig.desiredLookX=0;
  rig.desiredLookY=0;
  rig.travelDir=null;
  rig.travelDist=0;
  rig.lastWx=wx;
  rig.lastWy=wy;
  return {lookX:0,lookY:0};
 }
 const safeDt=Math.max(0,Math.min(Number(dt)||0,cfg.maxLookDtSec||0.22));
 const movedDist=(rig.lastWx===null||rig.lastWy===null)?0:Math.hypot(wx-rig.lastWx,wy-rig.lastWy);
 rig.lastWx=wx;
 rig.lastWy=wy;
 if(moving&&dir&&DIR_VECTORS[dir]&&movedDist>1e-5){
  if(dir===rig.travelDir){
   rig.travelDist+=movedDist;
  }else{
   rig.travelDir=dir;
   rig.travelDist=movedDist;
  }
  if(rig.travelDist>=cfg.commitDistTiles){
   const [vx,vy]=DIR_VECTORS[dir];
   if(vx!==0){
    rig.desiredLookX=vx*cfg.closeLookAheadX;
    rig.desiredLookY=0;
   }else if(vy!==0){
    rig.desiredLookY=vy*cfg.closeLookAheadY;
    rig.desiredLookX=0;
   }
  }
 }else if(!moving){
  rig.desiredLookX=rig.lookX;
  rig.desiredLookY=rig.lookY;
  rig.travelDist=0;
 }
 const alpha=safeDt>0?(1-Math.exp(-cfg.lookAheadRate*safeDt)):0;
 const maxDelta=cfg.maxLookSpeed*safeDt;
 const stepAxis=(cur,target)=>{
  const diff=target-cur;
  if(Math.abs(diff)<0.002)return target;
  let delta=diff*alpha;
  if(delta>maxDelta)delta=maxDelta;
  else if(delta<-maxDelta)delta=-maxDelta;
  const nxt=cur+delta;
  return Math.abs(target-nxt)<0.002?target:nxt;
 };
 rig.lookX=stepAxis(rig.lookX,rig.desiredLookX);
 rig.lookY=stepAxis(rig.lookY,rig.desiredLookY);
 return {lookX:rig.lookX,lookY:rig.lookY};
}

export function computeCloseCameraTarget({focusX=0,focusY=0,lookX=0,lookY=0,boardW=15,boardH=9,viewCols=9.04,viewRows=5.65,keepVisiblePoints=[],cfg=CAMERA_CONFIG}={}){
 let tx=focusX+lookX;
 let ty=focusY+lookY;
 const pts=(Array.isArray(keepVisiblePoints)?keepVisiblePoints:[]).filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y));
 if(pts.length){
  let sumX=0,sumY=0;
  for(const p of pts){sumX+=p.x;sumY+=p.y;}
  const px=sumX/pts.length,py=sumY/pts.length;
  tx+=(px-focusX)*(cfg.hopLandingBias??0.38);
  ty+=(py-focusY)*(cfg.hopLandingBias??0.38);
 }
 let cx=boardW<=viewCols?-(viewCols-boardW)/2:Math.max(0,Math.min(boardW-viewCols,tx+0.5-viewCols/2));
 let cy=boardH<=viewRows?-(viewRows-boardH)/2:Math.max(0,Math.min(boardH-viewRows,ty+0.5-viewRows/2));
 if(pts.length){
  const all=[{x:focusX,y:focusY},...pts];
  const minX=Math.min(...all.map(p=>p.x)),maxX=Math.max(...all.map(p=>p.x));
  const minY=Math.min(...all.map(p=>p.y)),maxY=Math.max(...all.map(p=>p.y));
  if(boardW>viewCols){
   const mX=Math.min(cfg.hopMarginX??1.35,Math.max(0.35,(viewCols-(maxX-minX+1))/2));
   const lowX=(maxX+1+mX)-viewCols;
   const highX=minX-mX;
   if(lowX<=highX)cx=Math.max(lowX,Math.min(highX,cx));
   cx=Math.max(0,Math.min(boardW-viewCols,cx));
  }
  if(boardH>viewRows){
   const mY=Math.min(cfg.hopMarginY??1.15,Math.max(0.35,(viewRows-(maxY-minY+1))/2));
   const lowY=(maxY+1+mY)-viewRows;
   const highY=minY-mY;
   if(lowY<=highY)cy=Math.max(lowY,Math.min(highY,cy));
   cy=Math.max(0,Math.min(boardH-viewRows,cy));
  }
 }
 return {cx,cy};
}

export function stepSmoothCamera(curX,curY,targetX,targetY,dt,rate=MOTION_CONFIG.camFollowRate,snap=false){
 if(snap||(Math.abs(targetX-curX)<0.0015&&Math.abs(targetY-curY)<0.0015)){
  return {x:targetX,y:targetY,settled:true};
 }
 const safeDt=Math.max(0,Math.min(Number(dt)||0,MOTION_CONFIG.maxDtSec||0.05));
 const alpha=1-Math.exp(-rate*safeDt);
 const nx=curX+(targetX-curX)*alpha;
 const ny=curY+(targetY-curY)*alpha;
 if(Math.abs(targetX-nx)<0.0015&&Math.abs(targetY-ny)<0.0015){
  return {x:targetX,y:targetY,settled:true};
 }
 return {x:nx,y:ny,settled:false};
}

export function createNpcWalker({id,waypoints=[],initialHeading='left',initialPauseMs=1600,approachReaction='face',approachRadius=1,approachHoldMs=1200}={}){
 const wps=Array.isArray(waypoints)&&waypoints.length?waypoints:[{x:0,y:0,pauseMs:3000}];
 const start=wps[0];
 return {
  id,
  waypoints:wps,
  wpIndex:0,
  x:start.x,
  y:start.y,
  renderX:start.x,
  renderY:start.y,
  heading:initialHeading||'left',
  stridePhase:0,
  seg:null,
  pausedFromSeg:null,
  pauseMs:Math.max(0,Number(initialPauseMs)||0),
  yieldMs:0,
  pausedForTalk:false,
  talkHeading:null,
  roleActionPending:null,
  stepsCompleted:0,
  loopsCompleted:0,
  yieldCount:0,
  approachReaction:approachReaction||'face',
  approachRadius:Math.max(0,Number(approachRadius)||0),
  approachHoldDurationMs:Math.max(400,Number(approachHoldMs)||1200),
  approachHoldMs:0,
  approachCooldownMs:0,
  approachStopPending:false,
  pendingApproachFace:null,
  approachActionPending:null,
  mode:'ambient',
  storyWaypoints:null,
  storyIndex:0,
  storyArrivePauseMs:0,
  midRestGlanceMs:0,
  midRestGlanceSpec:null,
  restGlanceCount:0,
  storyMovesCompleted:0
 };
}

export function isNpcStoryMoveActive(walker){
 return Boolean(walker&&walker.mode==='story');
}

export function startNpcStoryMove(walker,path=[],{arrivePauseMs=2600,heading=null}={}){
 if(!walker)return null;
 walker.pausedFromSeg=null;
 if(walker.seg){
  const pickTo=walker.seg.progress>=0.5;
  walker.x=pickTo?walker.seg.toX:walker.seg.fromX;
  walker.y=pickTo?walker.seg.toY:walker.seg.fromY;
  walker.seg=null;
 }
 walker.renderX=walker.x;
 walker.renderY=walker.y;
 const pts=[];
 for(const pt of path||[]){
  const px=Array.isArray(pt)?Number(pt[0]):Number(pt?.x);
  const py=Array.isArray(pt)?Number(pt[1]):Number(pt?.y);
  if(!Number.isFinite(px)||!Number.isFinite(py))continue;
  const last=pts[pts.length-1];
  if(last&&last.x===px&&last.y===py)continue;
  pts.push({x:px,y:py});
 }
 while(pts.length&&pts[0].x===walker.x&&pts[0].y===walker.y)pts.shift();
 walker.pausedForTalk=false;
 walker.talkHeading=null;
 walker.pauseMs=0;
 walker.yieldMs=0;
 walker.approachHoldMs=0;
 walker.approachStopPending=false;
 walker.pendingApproachFace=null;
 walker.approachActionPending=null;
 walker.roleActionPending=null;
 walker.midRestGlanceMs=0;
 walker.midRestGlanceSpec=null;
 walker.storyArrivePauseMs=Math.max(0,Number(arrivePauseMs)||0);
 if(heading)walker.heading=heading;
 if(!pts.length){
  walker.mode='ambient';
  walker.storyWaypoints=null;
  walker.storyIndex=0;
  walker.storyMovesCompleted=(walker.storyMovesCompleted||0)+1;
  walker.pauseMs=walker.storyArrivePauseMs;
  return {started:false,immediate:true,x:walker.x,y:walker.y};
 }
 walker.mode='story';
 walker.storyWaypoints=pts;
 walker.storyIndex=0;
 return {started:true,steps:pts.length,x:walker.x,y:walker.y};
}

function chooseNpcNextStep(walker,targetWp,canStepTo){
 const dx=targetWp.x-walker.x,dy=targetWp.y-walker.y;
 const candidates=[];
 if(Math.abs(dx)>=Math.abs(dy)){
  if(dx!==0)candidates.push([walker.x+Math.sign(dx),walker.y]);
  if(dy!==0)candidates.push([walker.x,walker.y+Math.sign(dy)]);
 }else{
  if(dy!==0)candidates.push([walker.x,walker.y+Math.sign(dy)]);
  if(dx!==0)candidates.push([walker.x+Math.sign(dx),walker.y]);
 }
 for(const [nx,ny] of candidates){
  if(typeof canStepTo!=='function'||canStepTo(nx,ny,walker)){
   return {fromX:walker.x,fromY:walker.y,toX:nx,toY:ny,dir:headingFromDelta(nx-walker.x,ny-walker.y,walker.heading),progress:0};
  }
 }
 return null;
}

export function updateNpcApproachReaction(walker,sorenX,sorenY,dt=0){
 if(!walker||walker.pausedForTalk||walker.mode==='story')return null;
 const safeDt=Math.max(0,Math.min(Number(dt)||0,0.05));
 if(walker.approachCooldownMs>0){
  walker.approachCooldownMs=Math.max(0,walker.approachCooldownMs-safeDt*1000);
 }
 if(walker.approachReaction==='none'||!(walker.approachRadius>=1))return null;
 const dNow=Math.abs(sorenX-walker.x)+Math.abs(sorenY-walker.y);
 const dNext=walker.seg?(Math.abs(sorenX-walker.seg.toX)+Math.abs(sorenY-walker.seg.toY)):dNow;
 const dist=Math.min(dNow,dNext);
 if(dist>walker.approachRadius+1){
  if(walker.approachHoldMs<=0)walker.approachCooldownMs=Math.min(walker.approachCooldownMs,350);
  return null;
 }
 if(dist<1||dist>walker.approachRadius||walker.approachCooldownMs>0)return null;
 const refX=walker.seg?walker.seg.toX:walker.x;
 const refY=walker.seg?walker.seg.toY:walker.y;
 const toSoren=headingFromDelta(sorenX-refX,sorenY-refY,walker.heading);
 const reactHeading=walker.approachReaction==='turn_away'?(OPPOSITE_DIR[toSoren]||walker.heading):toSoren;
 const reactAction=walker.approachReaction==='turn_away'?{action:'turn_away',reaction:'turn_away'}:null;
 walker.approachHoldMs=walker.approachHoldDurationMs||1200;
 walker.approachCooldownMs=8500;
 if(walker.seg){
  walker.approachStopPending=true;
  walker.pendingApproachFace=reactHeading;
  walker.approachActionPending=reactAction;
  return {event:'approach-stopping',heading:reactHeading,reaction:walker.approachReaction};
 }
 walker.approachStopPending=false;
 walker.heading=reactHeading;
 walker.roleActionPending=reactAction;
 return {event:'approach-react',heading:reactHeading,reaction:walker.approachReaction,action:reactAction};
}

export function tickNpcWalker(walker,dt,canStepTo,cfg=MOTION_CONFIG){
 if(!walker||!walker.waypoints?.length||walker.pausedForTalk){
  return {event:'none',moving:false,stridePhase:walker?.stridePhase||0};
 }
 const safeDt=Math.max(0,Math.min(Number(dt)||0,cfg.maxDtSec||0.05));
 const loc=locomotionFor(walker.id);
 if(walker.mode==='story'){
  const swps=walker.storyWaypoints||[];
  while(walker.storyIndex<swps.length&&swps[walker.storyIndex].x===walker.x&&swps[walker.storyIndex].y===walker.y){
   walker.storyIndex++;
  }
  if(!walker.seg&&walker.storyIndex>=swps.length){
   walker.renderX=walker.x;
   walker.renderY=walker.y;
   walker.mode='ambient';
   walker.storyWaypoints=null;
   walker.storyIndex=0;
   walker.storyMovesCompleted=(walker.storyMovesCompleted||0)+1;
   walker.pauseMs=Math.max(0,Number(walker.storyArrivePauseMs)||0);
   return {event:'story-complete',moving:false,stridePhase:walker.stridePhase,x:walker.x,y:walker.y};
  }
  if(!walker.seg){
   const tgt=swps[walker.storyIndex];
   const nxt=chooseNpcNextStep(walker,tgt,canStepTo);
   if(!nxt)return {event:'yield',moving:false,stridePhase:walker.stridePhase};
   walker.seg=nxt;
   walker.heading=nxt.dir;
  }
  walker.seg.progress+=(safeDt*loc.speed)/(walker.seg.dist||1);
  walker.stridePhase=((walker.stridePhase||0)+safeDt*loc.strideHz)%1;
  while(walker.seg&&walker.seg.progress>=1){
   const overflow=(walker.seg.progress-1)*(walker.seg.dist||1);
   walker.x=walker.seg.toX;
   walker.y=walker.seg.toY;
   walker.stepsCompleted++;
   while(walker.storyIndex<swps.length&&swps[walker.storyIndex].x===walker.x&&swps[walker.storyIndex].y===walker.y){
    walker.storyIndex++;
   }
   if(walker.storyIndex>=swps.length){
    walker.seg=null;
    walker.renderX=walker.x;
    walker.renderY=walker.y;
    walker.mode='ambient';
    walker.storyWaypoints=null;
    walker.storyIndex=0;
    walker.storyMovesCompleted=(walker.storyMovesCompleted||0)+1;
    walker.pauseMs=Math.max(0,Number(walker.storyArrivePauseMs)||0);
    return {event:'story-complete',moving:false,stridePhase:walker.stridePhase,x:walker.x,y:walker.y};
   }
   const nxt=chooseNpcNextStep(walker,swps[walker.storyIndex],canStepTo);
   if(!nxt){
    walker.seg=null;
    walker.renderX=walker.x;
    walker.renderY=walker.y;
    return {event:'yield',moving:false,stridePhase:walker.stridePhase};
   }
   nxt.progress=overflow;
   walker.seg=nxt;
   walker.heading=nxt.dir;
  }
  if(walker.seg){
   walker.renderX=walker.seg.fromX+(walker.seg.toX-walker.seg.fromX)*walker.seg.progress;
   walker.renderY=walker.seg.fromY+(walker.seg.toY-walker.seg.fromY)*walker.seg.progress;
   return {event:'move',moving:true,stridePhase:walker.stridePhase,progress:walker.seg.progress};
  }
  walker.renderX=walker.x;
  walker.renderY=walker.y;
  return {event:'none',moving:false,stridePhase:walker.stridePhase};
 }
 if(!walker.seg){
  if(walker.yieldMs>0)walker.yieldMs=Math.max(0,walker.yieldMs-safeDt*1000);
  if(walker.pauseMs>0)walker.pauseMs=Math.max(0,walker.pauseMs-safeDt*1000);
  if(walker.approachHoldMs>0)walker.approachHoldMs=Math.max(0,walker.approachHoldMs-safeDt*1000);
  let glanceEvent=null;
  if(walker.pauseMs>0&&walker.midRestGlanceMs>0){
   walker.midRestGlanceMs=Math.max(0,walker.midRestGlanceMs-safeDt*1000);
   if(walker.midRestGlanceMs===0&&walker.midRestGlanceSpec){
    glanceEvent=walker.midRestGlanceSpec;
    walker.midRestGlanceSpec=null;
    walker.restGlanceCount=(walker.restGlanceCount||0)+1;
   }
  }
  if(walker.yieldMs>0||walker.pauseMs>0||walker.approachHoldMs>0){
   if(glanceEvent)return {event:'rest-glance',moving:false,stridePhase:walker.stridePhase,action:glanceEvent};
   return {event:'none',moving:false,stridePhase:walker.stridePhase};
  }
 }
 if(walker.waypoints.length<2)return {event:'none',moving:false,stridePhase:walker.stridePhase};
 if(!walker.seg){
  let targetIdx=(walker.wpIndex+1)%walker.waypoints.length;
  let tgt=walker.waypoints[targetIdx];
  let guard=0;
  while(tgt.x===walker.x&&tgt.y===walker.y&&guard<walker.waypoints.length){
   walker.wpIndex=targetIdx;
   targetIdx=(walker.wpIndex+1)%walker.waypoints.length;
   tgt=walker.waypoints[targetIdx];
   guard++;
  }
  const rx=Number.isFinite(walker.renderX)?walker.renderX:walker.x;
  const ry=Number.isFinite(walker.renderY)?walker.renderY:walker.y;
  if(Math.hypot(rx-walker.x,ry-walker.y)>0.02){
   let targetPt=null;
   if(walker.pausedFromSeg&&Math.hypot(walker.pausedFromSeg.toX-rx,walker.pausedFromSeg.toY-ry)>0.02&&(typeof canStepTo!=='function'||canStepTo(walker.pausedFromSeg.toX,walker.pausedFromSeg.toY,walker))){
    targetPt={x:walker.pausedFromSeg.toX,y:walker.pausedFromSeg.toY};
   }else if(typeof canStepTo!=='function'||canStepTo(walker.x,walker.y,walker)){
    targetPt={x:walker.x,y:walker.y};
   }else{
    const alt=chooseNpcNextStep(walker,tgt,canStepTo);
    if(alt)targetPt={x:alt.toX,y:alt.toY};
   }
   if(!targetPt){
    walker.yieldMs=1100;
    walker.yieldCount=(walker.yieldCount||0)+1;
    return {event:'yield',moving:false,stridePhase:walker.stridePhase};
   }
   const dx=targetPt.x-rx,dy=targetPt.y-ry;
   const dist=Math.max(0.05,Math.hypot(dx,dy));
   const dir=headingFromDelta(dx,dy,walker.heading);
   walker.seg={fromX:rx,fromY:ry,toX:targetPt.x,toY:targetPt.y,dir,progress:0,dist};
   walker.pausedFromSeg=null;
   walker.heading=dir;
  }else{
   walker.pausedFromSeg=null;
   const nxt=chooseNpcNextStep(walker,tgt,canStepTo);
   if(!nxt){
    walker.yieldMs=1100;
    walker.yieldCount=(walker.yieldCount||0)+1;
    return {event:'yield',moving:false,stridePhase:walker.stridePhase};
   }
   walker.seg=nxt;
   walker.heading=nxt.dir;
  }
 }
 walker.seg.progress+=(safeDt*loc.speed)/(walker.seg.dist||1);
 walker.stridePhase=((walker.stridePhase||0)+safeDt*loc.strideHz)%1;
 while(walker.seg&&walker.seg.progress>=1){
  const overflow=(walker.seg.progress-1)*(walker.seg.dist||1);
  walker.x=walker.seg.toX;
  walker.y=walker.seg.toY;
  walker.stepsCompleted++;
  let targetIdx=(walker.wpIndex+1)%walker.waypoints.length;
  let tgt=walker.waypoints[targetIdx];
  let waypointPause=0;
  let pausedWaypoint=null;
  if(walker.x===tgt.x&&walker.y===tgt.y){
   const prevWpIndex=walker.wpIndex;
   walker.wpIndex=targetIdx;
   if(targetIdx===0&&prevWpIndex>0)walker.loopsCompleted=(walker.loopsCompleted||0)+1;
   if((tgt.pauseMs||0)>0){
    waypointPause=tgt.pauseMs;
    pausedWaypoint=tgt;
   }else{
    targetIdx=(walker.wpIndex+1)%walker.waypoints.length;
    tgt=walker.waypoints[targetIdx];
   }
  }
  const didApproachStop=Boolean(walker.approachStopPending&&walker.approachHoldMs>0);
  if(didApproachStop||walker.approachHoldMs>0||waypointPause>0){
   walker.seg=null;
   walker.renderX=walker.x;
   walker.renderY=walker.y;
   if(pausedWaypoint&&waypointPause>=8000){
    walker.midRestGlanceMs=Math.round(waypointPause*0.52);
    walker.midRestGlanceSpec={
     action:pausedWaypoint.restGlance||(pausedWaypoint.roleAction==='tend_perch'?'tend_perch':pausedWaypoint.roleAction==='star_gaze'?'star_gaze':'glance_sound'),
     lookAt:pausedWaypoint.lookAt||null,
     waypoint:pausedWaypoint
    };
   }
   if(didApproachStop){
    walker.approachStopPending=false;
    if(walker.pendingApproachFace){
     walker.heading=walker.pendingApproachFace;
     walker.pendingApproachFace=null;
    }
    if(walker.approachActionPending){
     walker.roleActionPending=walker.approachActionPending;
     walker.approachActionPending=null;
    }
    if(pausedWaypoint)walker.pauseMs=waypointPause;
    return {event:'approach-stop',moving:false,stridePhase:walker.stridePhase,waypoint:pausedWaypoint,action:walker.roleActionPending};
   }
   walker.approachStopPending=false;
   if(pausedWaypoint){
    walker.pauseMs=waypointPause;
    if(!walker.roleActionPending){
     walker.roleActionPending=pausedWaypoint.roleAction
      ?{action:pausedWaypoint.roleAction,scanDirs:pausedWaypoint.scanDirs||null,lookAt:pausedWaypoint.lookAt||null,waypoint:pausedWaypoint}
      :(pausedWaypoint.lookAt?{action:'look_at',lookAt:pausedWaypoint.lookAt,waypoint:pausedWaypoint}:null);
    }
    return {event:'waypoint-pause',moving:false,stridePhase:walker.stridePhase,waypoint:pausedWaypoint,action:walker.roleActionPending};
   }
   return {event:'approach-stop',moving:false,stridePhase:walker.stridePhase,action:walker.roleActionPending};
  }
  const nxt=chooseNpcNextStep(walker,tgt,canStepTo);
  if(!nxt){
   walker.seg=null;
   walker.renderX=walker.x;
   walker.renderY=walker.y;
   walker.yieldMs=1100;
   walker.yieldCount=(walker.yieldCount||0)+1;
   return {event:'yield',moving:false,stridePhase:walker.stridePhase};
  }
  nxt.progress=overflow;
  walker.seg=nxt;
  walker.heading=nxt.dir;
 }
 if(walker.seg){
  walker.renderX=walker.seg.fromX+(walker.seg.toX-walker.seg.fromX)*walker.seg.progress;
  walker.renderY=walker.seg.fromY+(walker.seg.toY-walker.seg.fromY)*walker.seg.progress;
  return {event:'move',moving:true,stridePhase:walker.stridePhase,progress:walker.seg.progress};
 }
 walker.renderX=walker.x;
 walker.renderY=walker.y;
 return {event:'none',moving:false,stridePhase:walker.stridePhase};
}

export function pauseNpcWalkerForTalk(walker,talkHeading=null,canOccupyTile=null){
 if(!walker)return null;
 walker.pausedForTalk=true;
 walker.roleActionPending=null;
 walker.approachHoldMs=0;
 walker.approachStopPending=false;
 walker.pendingApproachFace=null;
 walker.approachActionPending=null;
 walker.midRestGlanceMs=0;
 walker.midRestGlanceSpec=null;
 const curRx=Number.isFinite(walker.renderX)?walker.renderX:walker.x;
 const curRy=Number.isFinite(walker.renderY)?walker.renderY:walker.y;
 if(walker.seg){
  const {fromX,fromY,toX,toY,progress}=walker.seg;
  walker.pausedFromSeg={toX,toY};
  const fTx=Math.round(fromX),fTy=Math.round(fromY);
  const canFrom=typeof canOccupyTile!=='function'||canOccupyTile(fTx,fTy,walker);
  const canTo=typeof canOccupyTile!=='function'||canOccupyTile(toX,toY,walker);
  const pickTo=(progress>=0.5&&canTo)||(!canFrom&&canTo);
  walker.x=pickTo?toX:fTx;
  walker.y=pickTo?toY:fTy;
  walker.seg=null;
 }
 walker.renderX=curRx;
 walker.renderY=curRy;
 if(talkHeading){
  walker.heading=talkHeading;
  walker.talkHeading=talkHeading;
 }
 return {x:walker.x,y:walker.y,renderX:walker.renderX,renderY:walker.renderY,heading:walker.heading};
}

export function resumeNpcWalker(walker,postTalkPauseMs=1800){
 if(!walker)return;
 walker.pausedForTalk=false;
 walker.talkHeading=null;
 walker.approachHoldMs=0;
 walker.approachStopPending=false;
 walker.pendingApproachFace=null;
 walker.approachActionPending=null;
 walker.midRestGlanceMs=0;
 walker.midRestGlanceSpec=null;
 walker.approachCooldownMs=Math.max(walker.approachCooldownMs||0,5000);
 walker.pauseMs=Math.max(walker.pauseMs||0,postTalkPauseMs);
}

export function validateNpcRoute(spec,canOccupyFn,canEdgeFn=null){
 const wps=spec?.waypoints;
 if(!Array.isArray(wps)||!wps.length){
  return {ok:false,errors:[`${spec?.id||'unknown'}: empty waypoints`]};
 }
 const errors=[];
 for(let i=0;i<wps.length;i++){
  const wp=wps[i];
  if(typeof canOccupyFn==='function'&&!canOccupyFn(wp.x,wp.y,spec)){
   errors.push(`${spec.id} wp[${i}](${wp.x},${wp.y}) blocked`);
  }
 }
 if(wps.length>=2){
  for(let i=0;i<wps.length;i++){
   const start=wps[i],tgt=wps[(i+1)%wps.length];
   let cx=start.x,cy=start.y,guard=0;
   while((cx!==tgt.x||cy!==tgt.y)&&guard<40){
    const dx=tgt.x-cx,dy=tgt.y-cy;
    const cands=[];
    if(Math.abs(dx)>=Math.abs(dy)){
     if(dx!==0)cands.push([cx+Math.sign(dx),cy]);
     if(dy!==0)cands.push([cx,cy+Math.sign(dy)]);
    }else{
     if(dy!==0)cands.push([cx,cy+Math.sign(dy)]);
     if(dx!==0)cands.push([cx+Math.sign(dx),cy]);
    }
    const pick=cands.find(([nx,ny])=>
     (typeof canOccupyFn!=='function'||canOccupyFn(nx,ny,spec))&&
     (typeof canEdgeFn!=='function'||canEdgeFn(cx,cy,nx,ny,spec))
    );
    if(!pick){
     errors.push(`${spec.id} leg[${i}] (${cx},${cy})->(${tgt.x},${tgt.y}) unreachable`);
     break;
    }
    cx=pick[0];cy=pick[1];guard++;
   }
   if(cx!==tgt.x||cy!==tgt.y){
    errors.push(`${spec.id} leg[${i}] did not converge (${start.x},${start.y})->(${tgt.x},${tgt.y})`);
   }
  }
 }
  return {ok:errors.length===0,errors};
}

// ───────────────────────── S6a · Visible Encounter Patrol Rules ─────────────────────────
function patrolRelativeCoords(patrol,target){
 const px=Math.round(Number(patrol?.x??0)),py=Math.round(Number(patrol?.y??0));
 const tx=Math.round(Number(target?.x??0)),ty=Math.round(Number(target?.y??0));
 const dx=tx-px,dy=ty-py;
 const heading=patrol?.heading||'left';
 if(heading==='right')return {forward:dx,lateral:Math.abs(dy),dx,dy,px,py,tx,ty};
 if(heading==='left')return {forward:-dx,lateral:Math.abs(dy),dx,dy,px,py,tx,ty};
 if(heading==='down')return {forward:dy,lateral:Math.abs(dx),dx,dy,px,py,tx,ty};
 if(heading==='up')return {forward:-dy,lateral:Math.abs(dx),dx,dy,px,py,tx,ty};
 return {forward:-dx,lateral:Math.abs(dy),dx,dy,px,py,tx,ty};
}

function isWallTile(grid,x,y){
 if(!Array.isArray(grid)||!grid.length)return false;
 if(y<0||y>=grid.length)return true;
 const row=grid[y];
 if(!row||x<0||x>=row.length)return true;
 return row[x]==='#';
}

function hasPatrolLineOfSight(grid,px,py,tx,ty){
 if(!Array.isArray(grid)||!grid.length)return true;
 if(isWallTile(grid,tx,ty))return false;
 const dx=tx-px,dy=ty-py;
 const maxAxis=Math.max(Math.abs(dx),Math.abs(dy));
 if(maxAxis<=1){
  // Pure diagonal step: blocked if both orthogonal corners are walls.
  if(Math.abs(dx)===1&&Math.abs(dy)===1){
   if(isWallTile(grid,px+dx,py)&&isWallTile(grid,px,py+dy))return false;
  }
  return true;
 }
 const samples=maxAxis*4;
 const seen=new Set();
 for(let i=1;i<samples;i++){
  const t=i/samples;
  const sx=Math.round(px+dx*t);
  const sy=Math.round(py+dy*t);
  if((sx===px&&sy===py)||(sx===tx&&sy===ty))continue;
  const k=sx+','+sy;
  if(seen.has(k))continue;
  seen.add(k);
  if(isWallTile(grid,sx,sy))return false;
 }
 // Also check direct orthogonal line along heading when lateral === 1 so thin walls directly ahead block sight.
 if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dy)===1){
  const stepX=Math.sign(dx);
  for(let cx=px+stepX;cx!==tx;cx+=stepX){
   if(isWallTile(grid,cx,py)&&isWallTile(grid,cx,ty))return false;
  }
 }else if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dx)===1){
  const stepY=Math.sign(dy);
  for(let cy=py+stepY;cy!==ty;cy+=stepY){
   if(isWallTile(grid,px,cy)&&isWallTile(grid,tx,cy))return false;
  }
 }
 return true;
}

export function patrolSees(patrol,target,grid,sight){
 if(!patrol||!target)return false;
 const maxSight=Number.isFinite(sight)?sight:(Number.isFinite(patrol.sight)?patrol.sight:3);
 if(maxSight<=0)return false;
 const {forward,lateral,px,py,tx,ty}=patrolRelativeCoords(patrol,target);
 if(forward<1||forward>maxSight||lateral>1)return false;
 return hasPatrolLineOfSight(grid,px,py,tx,ty);
}

export function contactKind(patrol,soren,state={}){
 if(!patrol||!soren)return null;
 const px=Math.round(Number(patrol.x??0)),py=Math.round(Number(patrol.y??0));
 const sx=Math.round(Number(soren.x??0)),sy=Math.round(Number(soren.y??0));
 const manhattan=Math.abs(sx-px)+Math.abs(sy-py);
 if(manhattan>1)return null;
 if(state?.alerted||state?.spotted||patrol.alerted)return 'spotted';
 const {forward}=patrolRelativeCoords(patrol,soren);
 const behind=forward<0;
 const pinged=Boolean(state?.pinged||patrol.pinged);
 if(behind||pinged)return 'ambush';
 return 'meet';
}

export function encounterBattleSetup(kind){
 if(kind==='ambush')return {calmRound1:true,allHunting:false};
 if(kind==='spotted')return {calmRound1:false,allHunting:true};
 return {calmRound1:false,allHunting:false};
}

export function applyEncounterContactSetup(cfg,kind){
 if(!cfg||typeof cfg!=='object')return cfg;
 const setup=encounterBattleSetup(kind);
 if(setup.calmRound1){
  cfg.calmRound1=true;
 }else if(setup.allHunting){
  cfg.calmRound1=false;
  cfg.initialAlert=Math.max(Number(cfg.initialAlert)||0,2);
  if(Array.isArray(cfg.enemies)){
   cfg.enemies=cfg.enemies.map(e=>({...e,hunting:true}));
  }
 }
 return cfg;
}

export function stepPatrolChase(walker,target,dt,canStepTo,speedMult=1.5,cfg=MOTION_CONFIG){
 if(!walker||!target)return {event:'none',moving:false,stridePhase:walker?.stridePhase||0};
 const safeDt=Math.max(0,Math.min(Number(dt)||0,cfg.maxDtSec||0.05));
 const loc=locomotionFor(walker.id);
 const chaseSpeed=(loc.speed||2.4)*(Number(speedMult)||1.5);
 const tx=Math.round(Number(target.x??0)),ty=Math.round(Number(target.y??0));
 if(!walker.seg){
  if(Math.abs(tx-walker.x)+Math.abs(ty-walker.y)<=1){
   walker.heading=headingFromDelta(tx-walker.x,ty-walker.y,walker.heading);
   walker.renderX=walker.x;
   walker.renderY=walker.y;
   return {event:'contact',moving:false,stridePhase:walker.stridePhase||0};
  }
  const nxt=chooseNpcNextStep(walker,{x:tx,y:ty},canStepTo);
  if(!nxt){
   walker.heading=headingFromDelta(tx-walker.x,ty-walker.y,walker.heading);
   return {event:'blocked',moving:false,stridePhase:walker.stridePhase||0};
  }
  walker.seg=nxt;
  walker.heading=nxt.dir;
 }
 walker.seg.progress+=(safeDt*chaseSpeed)/(walker.seg.dist||1);
 walker.stridePhase=((walker.stridePhase||0)+safeDt*(loc.strideHz||2.1)*(Number(speedMult)||1.5))%1;
 while(walker.seg&&walker.seg.progress>=1){
  const overflow=(walker.seg.progress-1)*(walker.seg.dist||1);
  walker.x=walker.seg.toX;
  walker.y=walker.seg.toY;
  walker.stepsCompleted=(walker.stepsCompleted||0)+1;
  if(Math.abs(tx-walker.x)+Math.abs(ty-walker.y)<=1){
   walker.seg=null;
   walker.renderX=walker.x;
   walker.renderY=walker.y;
   walker.heading=headingFromDelta(tx-walker.x,ty-walker.y,walker.heading);
   return {event:'contact',moving:false,stridePhase:walker.stridePhase||0};
  }
  const nxt=chooseNpcNextStep(walker,{x:tx,y:ty},canStepTo);
  if(!nxt){
   walker.seg=null;
   walker.renderX=walker.x;
   walker.renderY=walker.y;
   return {event:'blocked',moving:false,stridePhase:walker.stridePhase||0};
  }
  nxt.progress=overflow;
  walker.seg=nxt;
  walker.heading=nxt.dir;
 }
 if(walker.seg){
  walker.renderX=walker.seg.fromX+(walker.seg.toX-walker.seg.fromX)*walker.seg.progress;
  walker.renderY=walker.seg.fromY+(walker.seg.toY-walker.seg.fromY)*walker.seg.progress;
  return {event:'move',moving:true,stridePhase:walker.stridePhase||0,progress:walker.seg.progress};
 }
 walker.renderX=walker.x;
 walker.renderY=walker.y;
 return {event:'none',moving:false,stridePhase:walker.stridePhase||0};
}

