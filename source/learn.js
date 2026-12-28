// Pilots learn by fighting each other (cross-entropy method, self-play). Reward: winning. No ship stats change, and no tier list is used.
const {Worker,isMainThread,parentPort,workerData:w}=require('worker_threads');const fs=require('fs'),mk=require('./sim.js');
const LO=[.4,.08,0,.2,1500,4,0,.15,.4,0,0,0,0,0],HI=[1,1,.9,1,8000,60,14,.95,3,.8,1,1.5,120,1],lim=mm=>[mm?LO:[150,...LO.slice(1)],mm?HI:[700,...HI.slice(1)]];
const dec=(u,mm)=>{const[l,h]=lim(mm);return u.map((x,i)=>+(l[i]+(h[i]-l[i])*Math.max(0,Math.min(1,x))).toPrecision(4))},enc=(v,mm)=>{const[l,h]=lim(mm);return v.map((x,i)=>Math.max(0,Math.min(1,(x-l[i])/(h[i]-l[i]))))};
const MM=+(process.argv[2]??1),GEN=+(process.argv[3]||14),POP=+(process.argv[5]||20),OPP=+(process.argv[6]||20),EL=5,key=MM?'cap':'free',TEAM=+(process.argv[4]||1),tm=i=>Array(TEAM).fill(i),out0=TEAM>1?'team':key;
const M=mk(),T0=JSON.parse(fs.readFileSync('tac0.json'));
const IDS=MM?M.EVERY.filter(s=>!s.big&&s.id!=='ecl').map(s=>s.id):['buc','arw','gla','sab','f7a','war','cut','red','m80','wlf'];
let seed=0;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},gs=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(6.2831853*rnd());
const form=(b,x)=>M.SHORT[b]&&x<.5?b+M.SHORT[b][0]:b==='hur'&&x<.5?'hur1':b;
const score=(r,k)=>{const d=r.hp[k]-r.hp[1-k];return r.win===2?.25+.25*d:(r.win===k?1:0)+.15*d};
if(!isMainThread){Object.assign(M.TAC,T0);
 parentPort.on('message',({job,mean,sd,g,ids})=>{const P={};for(const i of IDS)P[i]=dec(mean[i],MM);const out={};
  for(const a of ids){seed=g*1e5+IDS.indexOf(a)*977;
   if(job==='gen'){const C=[];for(let c=0;c<POP;c++)C.push(c?mean[a].map((m,i)=>Math.max(0,Math.min(1,m+gs()*sd[a][i]))):mean[a]);
    const F=[];for(let f=0;f<OPP;f++){let o;do o=IDS[rnd()*IDS.length|0];while(o===a);F.push([form(o,rnd()),form(a,rnd()),f&1,rnd()*1e9|0,o])}
    const sc=C.map(u=>{const th=dec(u,MM);let s=0;for(const[o,me,k,sd2,ob]of F){const r=k?M.run(tm(o),tm(me),{mm:MM,tac1:th,tac0:P[ob]},sd2,240):M.run(tm(me),tm(o),{mm:MM,tac0:th,tac1:P[ob]},sd2,240);s+=score(r,k)}return s/OPP});
    const e=sc.map((s,i)=>[s,i]).sort((x,y)=>y[0]-x[0]).slice(0,EL).map(x=>C[x[1]]);const nm=mean[a].map((m,i)=>.3*m+.7*e.reduce((q,x)=>q+x[i],0)/EL),ns=sd[a].map((q,i)=>Math.max(.05,.4*q+.6*Math.sqrt(e.reduce((z,x)=>z+(x[i]-nm[i])**2,0)/EL)));out[a]=[nm,ns]}
   else{ // exam: trained against untrained, unseen seeds, same opponents (all untrained)
    let n=0,W=0,V=0,D=0;for(const o of IDS)if(o!==a)for(let f=0;f<2;f++){const s=7e8+n*7919,k=f,opp=form(o,rnd()),me=form(a,rnd()),go=th=>k?M.run(tm(opp),tm(me),{mm:MM,tac1:th,tac0:T0[key][o]},s,240):M.run(tm(me),tm(opp),{mm:MM,tac0:th,tac1:T0[key][o]},s,240);const x=go(P[a]),y=go(T0[key][a]);W+=x.win===2?.5:+(x.win===k);V+=y.win===2?.5:+(y.win===k);D+=x.win===2;n++}out[a]=[W/n,V/n,D/n]}}
  parentPort.postMessage(out)})}
else{const mean={},sd={};for(const i of IDS){const[v,g]=T0[key][i];const W0=fs.existsSync('warm.json')?JSON.parse(fs.readFileSync('warm.json')).o[i]:null;mean[i]=enc(W0?[...W0.slice(0,2).map((x,k)=>MM?x:[v,g][k]),.35,.8,...W0.slice(4,5),40,...W0.slice(6),60,.4]:[v,g,.35,.8,3000,40,2,.55,1.2,.3,.7,.3,60,.4],MM);sd[i]=Array(14).fill(.2);for(const k of[2,3,4,5,12,13])sd[i][k]=.32}
 const W=[0,1].map(k=>new Worker(__filename,{workerData:k,argv:process.argv.slice(2)}));const ask=(job,g)=>Promise.all(W.map((x,k)=>new Promise((ok,no)=>{x.once('message',ok);x.once('error',no);x.postMessage({job,mean,sd,g,ids:IDS.filter((_,i)=>i%2===k)})}))).then(r=>Object.assign({},...r));
 W.forEach(x=>x.setMaxListeners(0));if(TEAM>1){const L=JSON.parse(fs.readFileSync('learned_cap.json')).o;for(const i of IDS){mean[i]=enc(L[i],MM);sd[i]=Array(14).fill(.22)}}
 (async()=>{const log=[];const exam=async g=>{const r=await ask('exam',g),v=Object.values(r),m=i=>v.reduce((a,x)=>a+x[i],0)/v.length;log.push([g,+m(0).toFixed(3),+m(1).toFixed(3),+m(2).toFixed(3)]);console.log('gen',g,'trained',m(0).toFixed(3),'untrained',m(1).toFixed(3),'undecided',m(2).toFixed(3))};
  await exam(0);for(let g=1;g<=GEN;g++){const r=await ask('gen',g);for(const a in r)[mean[a],sd[a]]=r[a];if(g%2===0||g===GEN)await exam(g);const o={};for(const i of IDS)o[i]=dec(mean[i],MM);fs.writeFileSync('learned_'+out0+'.json',JSON.stringify({log,o,sd}))}
  console.log('DONE');process.exit()})()}
