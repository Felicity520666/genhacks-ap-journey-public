export type TankFirstResponse={net:string;final:string;maxTime:string;maxVolume:string;reason:string;explanation:string};
export type TankTransferResponse={minTime:string;minimum:string;final:string;reason:string};
export type TankChallengeState={version:1;phase:'first'|'feedback'|'transfer'|'complete';first:TankFirstResponse|null;transfer:TankTransferResponse|null;explanationReviewed:boolean;rewarded:boolean};
export const DEFAULT_TANK_CHALLENGE:TankChallengeState={version:1,phase:'first',first:null,transfer:null,explanationReviewed:false,rewarded:false};
export const FIRST_KEY={net:6,final:16,maxTime:4,maxVolume:18,reason:'sign-change'} as const;
export const TRANSFER_KEY={minTime:2,minimum:10,final:18,reason:'negative-then-positive'} as const;
const numeric=(value:string,key:number)=>{const n=Number(value.trim().replace('−','-'));return Number.isFinite(n)&&Math.abs(n-key)<1e-9};
export function gradeFirst(x:TankFirstResponse){const points={net:numeric(x.net,FIRST_KEY.net),final:numeric(x.final,FIRST_KEY.final),maxTime:numeric(x.maxTime,FIRST_KEY.maxTime),maxVolume:numeric(x.maxVolume,FIRST_KEY.maxVolume),reason:x.reason===FIRST_KEY.reason};return{points,earned:Object.values(points).filter(Boolean).length,possible:5};}
export function gradeTransfer(x:TankTransferResponse){const points={minTime:numeric(x.minTime,TRANSFER_KEY.minTime),minimum:numeric(x.minimum,TRANSFER_KEY.minimum),final:numeric(x.final,TRANSFER_KEY.final),reason:x.reason===TRANSFER_KEY.reason};return{points,earned:Object.values(points).filter(Boolean).length,possible:4};}
export function restoreTankChallenge(value:unknown):TankChallengeState{const x=value as Partial<TankChallengeState>|null;if(!x||x.version!==1||!['first','feedback','transfer','complete'].includes(String(x.phase)))return{...DEFAULT_TANK_CHALLENGE};return{...DEFAULT_TANK_CHALLENGE,...x,first:x.first??null,transfer:x.transfer??null};}
