// Coordinates are in the park painting, not the viewport. Heights are fractions
// of the painted canvas, and y is the planted foot/contact baseline.
export type ParkChild = 'girl' | 'boy';
export type ParkMotion = 'outbound' | 'return' | 'leave';
export type ParkPoint = { t: number; x: number; y: number; h: number };
export const PARK_SWINGS = {
  girl: { x: .3355, seatY: .442, h: .088, spriteHeight: 294, pelvisY: 188 },
  boy: { x: .3762, seatY: .442, h: .09, spriteHeight: 298, pelvisY: 190 },
} as const;
export const PARK_DURATION = { outbound: 3.0, return: 3.45, leave: 3.45 } as const;
export const RUN_FRAMES = ['a','down','b','up'] as const;
export const PARK_CANVAS = { width: 1600, height: 900 } as const;

function swingAnchor(child: ParkChild) {
  const seat = PARK_SWINGS[child];
  return {
    x: seat.x,
    y: seat.seatY + seat.h * (1 - seat.pelvisY / seat.spriteHeight),
    h: seat.h,
  };
}

function points(child: ParkChild, endX: number, endY: number, endH: number) {
  const boy = child === 'boy';
  const seat = swingAnchor(child);
  const hidden = { x: boy ? .033 : .024, y: .521, h: .133 };
  // The low portion of this route runs behind BOTH flowering bushes and trunk.
  // Only after emerging to their right do the children approach the foreground.
  const treeRoute = [
    hidden, { x: .084, y: .528, h: .133 }, { x: .146, y: .54, h: .137 },
    { x: .218, y: .55, h: .145 },
  ];
  const returnPath = [...treeRoute, { x: Math.max(.29, endX * .70), y: .579, h: .18 },
    { x: endX, y: endY, h: endH }];
  const leavePath = [...returnPath].reverse();
  const outbound = [seat, { x: seat.x - .010, y: .545, h: .115 },
    { x: .27 + (boy ? .025 : 0), y: .55, h: .12 },
    ...treeRoute.slice().reverse()];
  return { outbound: outbound.map((p,i)=>({...p,t:[0,.14,.29,.44,.65,.83,1][i]})),
    return: returnPath.map((p,i)=>({...p,t:[0,.15,.29,.44,.68,1][i]})),
    leave: leavePath.map((p,i)=>({...p,t:[0,.32,.56,.71,.85,1][i]})) };
}

/** Shape-preserving cubic Hermite interpolation, local extrema do not overshoot.
 * The path has continuous first derivatives at intermediate waypoints. */
function valueAt(path: readonly ParkPoint[], t: number, key: 'x'|'y'|'h') {
  if (t <= 0) return path[0][key];
  if (t >= 1) return path[path.length-1][key];
  const i = path.findIndex((p,j)=>j < path.length-1 && t >= p.t && t < path[j+1].t);
  const a=path[i], b=path[i+1], dt=b.t-a.t, u=(t-a.t)/dt;
  const secant=(j:number)=>(path[j+1][key]-path[j][key])/(path[j+1].t-path[j].t);
  function tangent(j:number) {
    if(j===0 || j===path.length-1) return 0;
    const l=secant(j-1), r=secant(j);
    return l*r<=0 ? 0 : 2*l*r/(l+r);
  }
  return (2*u*u*u-3*u*u+1)*a[key]+(u*u*u-2*u*u+u)*dt*tangent(i)
    +(-2*u*u*u+3*u*u)*b[key]+(u*u*u-u*u)*dt*tangent(i+1);
}
export function parkRunnerSample(child: ParkChild, motion: ParkMotion, elapsed: number, narrow=false) {
  const boy = child==='boy';
  const end = narrow ? (boy ? [.43,.64,.18] : [.38,.63,.17]) : (boy ? [.62,.638,.245] : [.546,.631,.23]);
  const duration = PARK_DURATION[motion];
  const time = Math.max(0, elapsed-(boy ? .10 : 0));
  const t = Math.min(1, time/duration);
  const path=points(child,end[0],end[1],end[2])[motion];
  const done = t===1;
  const seated = motion==='outbound' && t<.14;
  const direction = motion==='return'?'right':'left';
  const pose = seated?'seat':motion==='return'&&done?(boy?'found':'idle'):direction+'-'+RUN_FRAMES[Math.floor(Math.max(0,time-(motion==='outbound'?duration*.14:0))/.118)%4];
  return { t, x:valueAt(path,t,'x'), y:valueAt(path,t,'y'), h:seated?PARK_SWINGS[child].h:valueAt(path,t,'h'),
    pose, done, hidden: done && motion!=='return', seated };
}
export const PARK_DEPTH_PATH = [
  // Trunk, roots and the two flowering shrubs on the 1600 × 900 painting.
  'M0 0H185 Q165 59 144 122 Q158 136 198 111 L236 88 Q198 139 157 169 Q143 186 135 217 Q121 259 118 296 Q116 332 117 367 Q112 401 117 444 Q116 476 125 500 Q132 527 151 538 Q169 546 193 554 Q168 565 132 558 Q100 555 81 536 L0 540Z',
  // Flowering shrubs in front of the route: individual curved leaf masses, not
  // a screen-height vertical boundary. Overlap the tree roots naturally.
  'M0 515 Q10 501 23 509 Q27 483 42 490 Q51 491 52 511 Q68 505 72 523 Q85 523 87 544 Q97 563 79 573 Q49 585 0 579Z',
  'M119 482 Q128 468 139 469 Q133 450 151 450 Q154 434 172 434 Q181 435 186 449 Q204 441 212 459 Q226 458 234 479 Q250 474 253 495 Q266 497 265 519 Q274 529 253 540 Q229 546 200 544 Q171 556 147 536 Q127 522 119 482Z',
] as const;

export function contentRect(rect: {left:number;top:number;width:number;height:number}, naturalW:number,naturalH:number) {
  if (!naturalW || !naturalH || !rect.width || !rect.height) return undefined;
  const scale=Math.min(rect.width/naturalW,rect.height/naturalH);
  const width=naturalW*scale,height=naturalH*scale;
  return {left:rect.left+(rect.width-width)/2,top:rect.top+rect.height-height,width,height};
}
export type Grip = { x: number; y: number; fingerPath?: string };
export const PARK_GRIP: Partial<Record<string, Grip>> = {
  // Verified against the ORIGINAL 768x1152 open-palm sprites in the reference.
  childF01: {x: 357/768, y: 309/1152, fingerPath:'M316 268 L337 265 L365 280 L365 266 L377 262 L389 279 L394 296 L380 316 L348 307 L318 293 Z'},
  childM01: {x: 306/768, y: 346/1152, fingerPath:'M255 307 L275 303 L297 320 L297 302 L306 299 L322 311 L337 324 L337 345 L310 352 L280 343 L255 328 Z'},
  childF02: {x: 213/768, y: 319/1152, fingerPath:'M153 315 Q163 307 179 308 L201 313 L213 321 L209 333 L184 336 L160 329Z'},
  childM02: {x: 251/768, y: 348/1152, fingerPath:'M196 337 Q207 330 224 333 L246 339 L256 349 L251 362 L228 361 L199 350Z'},
};

export type GliderPoint = {x:number;y:number;scale:number;angle:number;visible:boolean;landed:boolean};
export function gliderFlight(start:{x:number;y:number},end:{x:number;y:number},progress:number,hiddenAtEnd=false):GliderPoint {
  const t=Math.max(0,Math.min(1,progress));
  // Continuous cubic arc. No teleport at release. Initial ascent, then a
  // wind-carried descent, and a gradual change in apparent depth.
  const s=1-t;
  const x=s*s*s*start.x+3*s*s*t*(start.x+(end.x-start.x)*.28)+3*s*t*t*(start.x+(end.x-start.x)*.72)+t*t*t*end.x;
  const y=s*s*s*start.y+3*s*s*t*(start.y-.19)+3*s*t*t*(end.y-.17)+t*t*t*end.y;
  return { x,y,scale:1-.42*t,angle:-5+19*Math.sin(Math.PI*t)-8*t,visible:!(hiddenAtEnd&&t===1),landed:t===1 };
}

export type RunnerSample=ReturnType<typeof parkRunnerSample>;
/** A fast dialogue advance must not put a child at an unrelated endpoint. */
export function continuationOffset(child:ParkChild, previous:ParkMotion|undefined, next:ParkMotion, prior:RunnerSample|undefined, narrow=false) {
  if(!prior||prior.hidden)return 0;
  const delay=child==='boy' ? .10 : 0;
  if(previous==='return'&&next==='leave')return (1-prior.t)*PARK_DURATION.leave+delay;
  if(previous==='outbound'&&next==='return'){
    let best=0,distance=Infinity;
    for(let i=0;i<=100;i++){
      const t=i/100;const p=parkRunnerSample(child,next,t*PARK_DURATION[next]+delay,narrow);
      const d=(p.x-prior.x)**2+(p.y-prior.y)**2+(p.h-prior.h)**2*.35;
      if(d<distance){distance=d;best=t;}
    }
    return best*PARK_DURATION[next]+delay;
  }
  return 0;
}
