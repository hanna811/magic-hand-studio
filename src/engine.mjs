export const gestures={Open_Palm:'张开手掌',Closed_Fist:'握拳',Thumb_Up:'竖拇指',Thumb_Down:'倒拇指',Victory:'剪刀手',Pointing_Up:'食指向上',ILoveYou:'我爱你手势（可选）',None:'无指令'};
export const commands=new Set(['Thumb_Up','Thumb_Down','Victory','Closed_Fist','Pointing_Up','ILoveYou','Open_Palm']);
export const configs={A:{threshold:0,hold:0,cooldown:0,latch:false,activation:false},B:{threshold:.8,hold:0,cooldown:0,latch:false,activation:false},C:{threshold:.8,hold:350,cooldown:650,latch:true,activation:false},D:{threshold:.8,hold:350,cooldown:650,latch:true,activation:true}};
export const demoConfig={...configs.D,threshold:.65,hold:200,cooldown:500};
export class GestureGate {
 constructor(config=configs.D){this.config={...config};this.reset();}
 reset(){this.active=!this.config.activation;this.candidate=null;this.since=0;this.last=-Infinity;this.latched=null;}
 setActive(active){this.reset();this.active=Boolean(active);}
 step(label,score,t){const c=this.config; if(!commands.has(label)||score<c.threshold){this.candidate=null;this.latched=null;return null;} if(label!==this.candidate){this.candidate=label;this.since=t;this.latched=null;} if(t-this.since<c.hold || t-this.last<c.cooldown || (c.latch&&this.latched===label))return null;
 if(c.activation&&label==='Open_Palm'){this.active=true;this.last=t;this.latched=label;return {type:'activate',label,t};}
 if(c.activation&&label==='Closed_Fist'){this.active=false;this.last=t;this.latched=label;return {type:'lock',label,t};}
 if(!this.active)return null;this.last=t;this.latched=label;return {type:'command',label,t};}
}
export function pinchRatio(points){if(!points||points.length!==21)return Infinity;const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);return dist(points[4],points[8])/Math.max(dist(points[0],points[9]),.001);}
export function summarize(rows){let intended=rows.filter(r=>r.intended),non=rows.filter(r=>!r.intended),ok=intended.filter(r=>r.correct);return {trials:rows.length,success:ok.length,intended:intended.length,successRate:intended.length?ok.length/intended.length:null,falseTriggers:non.filter(r=>r.events>0).length,nonIntent:non.length,falseRate:non.length?non.filter(r=>r.events>0).length/non.length:null,extraEvents:rows.reduce((s,r)=>s+Math.max(0,r.events-(r.correct?1:0)),0),meanLatency:ok.length?ok.reduce((s,r)=>s+r.latency,0)/ok.length:null};}
export function csv(rows){if(!rows.length)return '';let keys=Object.keys(rows[0]);return [keys.join(','),...rows.map(r=>keys.map(k=>'"'+String(r[k]??'').replaceAll('"','""')+'"').join(','))].join('\n');}
