import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { PARK_ART, type ParkBeat } from '../data/parkVisuals';
import { contentRect, continuationOffset, gliderFlight, PARK_CANVAS, PARK_DEPTH_PATH, PARK_DURATION, PARK_GRIP, PARK_SWINGS, parkRunnerSample, RUN_FRAMES, type ParkChild, type ParkMotion, type RunnerSample } from '../data/parkMotion';
import './ParkStoryVisual.css';

const GLIDER = PARK_ART + 'star-glider.webp';
const CAST = PARK_ART + 'cast-v2/';
const CHILDREN=['girl','boy'] as const;
const {width:W,height:H}=PARK_CANVAS;
const GLIDER_BEATS=['take','throw','chalk','retrieve'] as const;
type GliderBeat=typeof GLIDER_BEATS[number];

function ChildPose({ child, pose, className = '' }: { child: ParkChild; pose: string; className?: string }) {
  return <img className={className} src={CAST + child + '-' + pose + '.webp'} alt="" draggable={false}/>;
}
function SwingKids() {
  return <div className="park-landmarks park-cast-plane" data-park-cast="seated">
    {CHILDREN.map(child => {
      const seat=PARK_SWINGS[child];
      const style={
        '--seat-x': `${seat.x*100}%`,
        '--seat-y': `${seat.seatY*100}%`,
        '--seat-height': `${seat.h*100}%`,
        '--pelvis-y': `${seat.pelvisY/seat.spriteHeight*100}%`,
      } as CSSProperties;
      return <div className={`park-seat park-seat--${child}`} key={child} style={style}
        data-seat-contact-x={seat.x} data-seat-contact-y={seat.seatY} data-seat-pelvis-y={seat.pelvisY}>
      <ChildPose child={child} pose="seat"/>
      </div>;
    })}
  </div>;
}
function DepthMask({ id }: {id:string}) {
  return <defs><mask id={id} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width={W} height={H} style={{maskType:'luminance'}}>
    <rect width={W} height={H} fill="white"/>
    {PARK_DEPTH_PATH.map((d,i)=><path key={i} d={d} fill="black"/>)}
  </mask></defs>;
}
type CastSnapshot = { motion:ParkMotion; poses:Record<ParkChild,RunnerSample> };
function RunningKids({ motion, previous, onSample }: { motion: ParkMotion; previous?: CastSnapshot; onSample: (snapshot:CastSnapshot)=>void }) {
  const id=useId();
  const [elapsed,setElapsed]=useState(0);
  const [narrow,setNarrow]=useState(()=>typeof matchMedia==='function'&&matchMedia('(max-width: 700px)').matches);
  // Capture only the prior beat's snapshot; later frames update the parent ref.
  const initial=useRef(previous).current;
  const adjacent=initial && ((initial.motion==='outbound'&&motion==='return')||(initial.motion==='return'&&motion==='leave'));
  const poses=Object.fromEntries(CHILDREN.map(child=>{
    const prior=adjacent?initial?.poses[child]:undefined;
    const offset=continuationOffset(child,initial?.motion,motion,prior,narrow);
    const p=parkRunnerSample(child,motion,elapsed+offset,narrow);
    if(prior&&!prior.hidden&&elapsed<.18){const u=Math.min(1,elapsed/.18),blend=u*u*(3-2*u);
      return [child,{...p,x:prior.x+(p.x-prior.x)*blend,y:prior.y+(p.y-prior.y)*blend,h:prior.h+(p.h-prior.h)*blend}];}
    return [child,p];
  })) as Record<ParkChild,RunnerSample>;
  useEffect(()=>{onSample({motion,poses});},[elapsed,narrow,motion]);
  useEffect(()=>{
    const m=matchMedia('(prefers-reduced-motion: reduce)');
    const n=matchMedia('(max-width: 700px)');
    const resize=()=>setNarrow(n.matches);
    let raf=0;
    function restart(){
      cancelAnimationFrame(raf);
      if(m.matches){setElapsed(PARK_DURATION[motion]+.11);return;}
      setElapsed(0);
      const start=performance.now();
      const tick=(now:number)=>{
        const t=Math.min(PARK_DURATION[motion]+.11,(now-start)/1000);
        setElapsed(t);
        if(t<PARK_DURATION[motion]+.11)raf=requestAnimationFrame(tick);
      };
      raf=requestAnimationFrame(tick);
    }
    resize();restart();n.addEventListener('change',resize);m.addEventListener('change',restart);
    return()=>{cancelAnimationFrame(raf);n.removeEventListener('change',resize);m.removeEventListener('change',restart);};
  },[motion]);
  return <svg className={`park-landmarks park-cast-plane park-cast-plane--${motion}`} data-park-cast={motion}
    viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
    <DepthMask id={id}/>
    <g mask={`url(#${id})`} data-park-tree-occlusion="foreground-contours">
      {CHILDREN.map(child=>{
        const p=poses[child];
        // All authored running poses share 360x340 and their ground baseline
        // is y=328; preserve intentional airborne foot clearance in the frames.
        const seated=p.seated;
        const w=seated?(child==='girl'?130:127):360;
        const h=seated?(child==='girl'?294:298):340;
        const foot=seated?h:328;
        const scale=p.h*H/h;
        return <g key={child} data-park-runner={child} data-pose={p.pose} visibility={p.hidden?'hidden':'visible'} transform={`translate(${p.x*W} ${p.y*H}) scale(${scale})`}>
          {!seated&&<ellipse cx="0" cy="1" rx="57" ry="5" fill="#503a22" opacity=".22"/>}
          <image href={CAST+child+'-'+p.pose+'.webp'} x={-w/2} y={-foot} width={w} height={h}/>
        </g>;
      })}
    </g>
  </svg>;
}

/** One plane only. Its hold and flight start are read from the actual rendered
 * child's registered palm, in the very same coordinate system as the background.
 * No plane is shown at an invented viewport location while a pose is loading. */
function HandGlider({beat}:{beat:GliderBeat}) {
  const id=useId();
  const svg=useRef<SVGSVGElement>(null);
  const plane=useRef<SVGGElement>(null);
  const imageRef=useRef<SVGImageElement>(null);
  const fingers=useRef<SVGGElement>(null);
  const fingerImage=useRef<SVGImageElement>(null);
  const fingerClip=useRef<SVGPathElement>(null);
  const marks=useRef<(SVGEllipseElement|null)[]>([]);
  useEffect(()=>{
    const root=svg.current, actor=plane.current, image=imageRef.current;
    if(!root||!actor||!image)return;
    let active=true,raf=0,start:number|undefined;
    let art:{w:number;h:number;left:number;top:number;visibleW:number;visibleH:number}|undefined;
    const began=performance.now();
    let lastValid:{x:number;y:number;size:number}|undefined;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const asset=new Image();
    asset.src=GLIDER;
    void asset.decode().then(()=>{
      if(!active||!asset.naturalWidth)return;
      // Use the visible paper, not transparent margins, for the fold anchor.
      const w=asset.naturalWidth,h=asset.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;
      let l=w,r=0,t=h,b=0;
      try{
        const ctx=c.getContext('2d')!;ctx.drawImage(asset,0,0);
        const rgba=ctx.getImageData(0,0,w,h).data;
        for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(rgba[(y*w+x)*4+3]>32){l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1);}
      }catch{l=0;r=w;t=0;b=h;}
      if(r>l&&b>t){art={w,h,left:l,top:t,visibleW:r-l,visibleH:b-t};wake();}
    },()=>undefined);
    function tick(now:number){
      if(!active||!root||!actor||!image)return;
      const scene=root.getBoundingClientRect();
      const stage=root.closest('.story__stage');
      const candidates=Array.from(stage?.querySelectorAll<HTMLImageElement>('img[data-park-grip]')??[]);
      // Incoming actor is only usable once its crossfade is practically complete.
      const child=candidates.find(img=>img.complete&&img.naturalWidth&&Number(getComputedStyle(img.parentElement!).opacity)>.9);
      const grip=child&&PARK_GRIP[child.dataset.parkGrip??''];
      const rect=child&&contentRect(child.getBoundingClientRect(),child.naturalWidth,child.naturalHeight);
      if(rect&&grip&&scene.width&&scene.height){
        lastValid={x:(rect.left+rect.width*grip.x-scene.left)/scene.width,
          y:(rect.top+rect.height*grip.y-scene.top)/scene.height,size:rect.height*.20/scene.width*W};
        root.dataset.gripStatus='ready';
      }else if(!lastValid){root.dataset.gripStatus=child&&!grip?'needs-calibration':'waiting-for-pose';}
      if(!lastValid||!art){actor.setAttribute('visibility','hidden');if(now-began<1800)raf=requestAnimationFrame(tick);return;}
      if(start===undefined)start=now;
      const p=lastValid;
      const short=matchMedia('(max-width: 700px)').matches;
      const visibleLeft=Math.max(0,-scene.left/scene.width);
      const visibleRight=Math.min(1,(window.innerWidth-scene.left)/scene.width);
      const landings=[{x:.43,y:.600},{x:.51,y:.595},{x:.59,y:.590}].map((q,i)=>short?{x:Math.max(visibleLeft+.035,Math.min(visibleRight-.035,p.x-.08+(i-1)*.035)),y:q.y}:q);
      const elapsed=media.matches?100000:(now-start)/1000;
      let x=p.x,y=p.y,scale=1,angle=-5,visible=true,landed=0,opacity=1,held=beat==='take';
      if(beat==='throw'||beat==='retrieve'){
        held=elapsed<=.24;
        const end=beat==='throw'?{x:.113,y:.555}:landings[1];
        const flight=gliderFlight(p,end,Math.max(0,(elapsed-.24)/1.9),beat==='throw');
        ({x,y,scale,angle,visible}=flight);
      }else if(beat==='chalk'){
        const cycle=1.75,attempt=Math.min(2,Math.floor(elapsed/cycle));
        const phase=elapsed-attempt*cycle;held=phase<=.20;
        const flight=gliderFlight(p,landings[attempt],Math.max(0,(phase-.20)/1.10));
        ({x,y,scale,angle,visible}=flight);
        landed=attempt+(flight.landed?1:0);
        // A brief cut between attempts represents resetting the glider by hand,
        // rather than making a landed plane teleport back across the park.
        if(attempt<2&&phase>1.42)opacity=Math.max(0,1-(phase-1.42)/.21);
        if(attempt>0&&phase<.15)opacity=Math.min(opacity,phase/.15);
      }
      const size=p.size*scale;
      const unit=size/art.visibleW;
      // The provided plane points right. Mirror just the plane, never the child.
      // Grip is its rear/interior lower fold, aligned to the upturned palm.
      image.setAttribute('width',String(art.w*unit));image.setAttribute('height',String(art.h*unit));
      image.setAttribute('transform',`translate(${(art.left+art.visibleW*.28)*unit} ${-(art.top+art.visibleH*.78)*unit}) scale(-1 1)`);
      actor.setAttribute('transform',`translate(${x*W} ${y*H}) rotate(${angle})`);
      actor.setAttribute('visibility',visible?'visible':'hidden');actor.setAttribute('opacity',String(opacity));
      // Reuse only the exact original fingertips above the paper fold while
      // held. This is an occlusion layer of the SAME rendered image, not new
      // anatomy or a separate character. At release the plane leaves the hand.
      if(fingers.current&&fingerImage.current&&fingerClip.current){
        const show=held&&child&&rect&&grip?.fingerPath&&child.naturalWidth&&child.naturalHeight;
        fingers.current.setAttribute('visibility',show?'visible':'hidden');
        if(show&&child&&rect&&grip?.fingerPath){
          const sx=rect.width/scene.width*W/child.naturalWidth,sy=rect.height/scene.height*H/child.naturalHeight;
          fingers.current.setAttribute('transform',`translate(${(rect.left-scene.left)/scene.width*W} ${(rect.top-scene.top)/scene.height*H}) scale(${sx} ${sy})`);
          fingerImage.current.setAttribute('href',child.currentSrc||child.src);
          fingerImage.current.setAttribute('width',String(child.naturalWidth));fingerImage.current.setAttribute('height',String(child.naturalHeight));
          fingerClip.current.setAttribute('d',grip.fingerPath);
        }
      }
      for(let i=0;i<marks.current.length;i++){
        const mark=marks.current[i];
        if(mark){mark.setAttribute('cx',String(landings[i].x*W));mark.setAttribute('cy',String(landings[i].y*H));mark.setAttribute('visibility',i<landed?'visible':'hidden');}
      }
      // No endless render loop once held or landed. Resize, pose load or
      // transition completion wakes it again without restarting the beat.
      const end=beat==='take'?0:beat==='chalk'?5.25:2.15;
      if(elapsed<end)raf=requestAnimationFrame(tick);
    }
    function wake(){if(!active)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
    const stage=root.closest('.story__stage');
    const observer=new MutationObserver(wake);
    if(stage)observer.observe(stage,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-park-grip','src']});
    const resize=new ResizeObserver(wake);resize.observe(root);
    stage?.addEventListener('transitionend',wake);window.addEventListener('resize',wake);media.addEventListener('change',wake);
    wake();
    return()=>{active=false;cancelAnimationFrame(raf);observer.disconnect();resize.disconnect();stage?.removeEventListener('transitionend',wake);window.removeEventListener('resize',wake);media.removeEventListener('change',wake);};
  },[beat]);
  return <svg ref={svg} className="park-landmarks park-hand-glider" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
    data-park-glider={beat} data-grip-status="waiting-for-pose">
    <DepthMask id={id}/>
    <defs><clipPath id={id+'-grip'} clipPathUnits="userSpaceOnUse"><path ref={fingerClip} d=""/></clipPath></defs>
    {beat==='chalk'&&[0,1,2].map(i=><ellipse key={i} ref={el=>{marks.current[i]=el;}} visibility="hidden" rx="35" ry="6" fill="none"
      stroke={['#fff7d3','#f0cbea','#c6e6ff'][i]} strokeWidth="3" strokeDasharray="7 5"/>)}
    <g mask={beat==='throw'?`url(#${id})`:undefined}>
      <g ref={plane} visibility="hidden"><image ref={imageRef} href={GLIDER} width="0" height="0"/></g>
    </g>
    <g ref={fingers} visibility="hidden"><image ref={fingerImage} clipPath={`url(#${id}-grip)`}/></g>
  </svg>;
}

export default function ParkStoryVisual({ beat, team }: { beat: ParkBeat; team: boolean }) {
  const latest=useRef<CastSnapshot|undefined>(undefined);
  const onSample=(snapshot:CastSnapshot)=>{latest.current=snapshot;};
  useEffect(() => {
    const poses = ['seat', ...['left','right'].flatMap(direction=>RUN_FRAMES.map(frame=>direction+'-'+frame))];
    for (const child of CHILDREN) for (const pose of [...poses, child === 'girl' ? 'idle' : 'found']) {
      const image = new Image();
      image.src = CAST + child + '-' + pose + '.webp';
      void image.decode().catch(() => undefined);
    }
    const image=new Image();image.src=GLIDER;void image.decode().catch(()=>undefined);
  }, []);
  const hasGlider=(GLIDER_BEATS as readonly string[]).includes(beat);
  const continuingDeparture = (beat === 'chalk' || beat === 'bridge') && latest.current?.motion === 'leave';
  return <div className="park-visual" data-park-beat={beat} aria-hidden="true">
    {beat === 'spot' ? <RunningKids key="outbound" motion="outbound" previous={latest.current} onSample={onSample}/>
      : beat === 'found' ? <RunningKids key="return" motion="return" previous={latest.current} onSample={onSample}/>
      : (beat === 'flatten' || continuingDeparture) && team ? <RunningKids key="leave" motion="leave" previous={latest.current} onSample={onSample}/>
      : !team && <SwingKids/>}
    {hasGlider && <HandGlider key={beat} beat={beat as GliderBeat}/>}
    {(beat === 'throw' || beat === 'leaves' || beat === 'lost') && <div className="park-landmarks">
      <div className="park-wind">
        {[0, 1, 2, 3].map(i => <i key={i} style={{ '--leaf': i } as CSSProperties}/>)}
      </div>
    </div>}
    {beat === 'stones' && <div className="park-stones">
      <i/><i/><i/><img src={GLIDER} alt="" draggable={false}/>
    </div>}
  </div>;
}
