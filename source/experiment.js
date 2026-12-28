// refresh every statistic with the trained pilots
const {Worker,isMainThread,parentPort,workerData:w}=require('worker_threads');const fs=require('fs');const LI=['buc','arw','gla'],HE=['sab','f7a','war','cut','red'];
if(!isMainThread){const M=require('./sim.js')();Object.assign(M.TAC,JSON.parse(fs.readFileSync('tac.json')));const B=JSON.parse(fs.readFileSync('base.json')),o={mx:{},d1:{},own:{},pw:{},cap:{},x:{},vg:{},up:[0,0]},sm=k=>k.split('|').some(x=>!M.BY[x].big);
 const go=(g,k,A,C,t,i)=>{const f=(i>>1)&1,s=i*7919+13,r=f?M.run(C,A,t.pw===2?{pw:3}:t,s,240):M.run(A,C,t,s,240),c=o[g][k]||(o[g][k]=g==='d1'?[0,0,0,0]:[0,0,0]);c[r.win===2?2:r.win^f]++;if(g==='d1')c[3]+=r.t;return[r,f]};
 const PRE={e:.41,p:.46,m:.41,def:.6,sh:.9,reg:.8,delay:.67};
 for(let i=w;i<240;i+=2)for(const a of LI)for(const b of HE)for(const mm of[1,0]){go('cap',a+'|'+b+'|'+mm,[a],[b],{mm},i);if(i<120)for(const[n,t]of[['old',PRE],['oldguns',{...PRE,m:0}],['guns',{m:0}]])go('x',n+mm,[a],[b],{...t,mm},i)}
 parentPort.postMessage('cap');
 for(const k of[1,.6,.4,.3,.2]){const g0=M.BY.war1.guns;M.BY.war1.guns=g0.map(g=>{g=[...g];g[3]*=k;return g});for(const a of LI)for(let i=w;i<100;i+=2){const[r,f]=go('vg',''+k,[a],['war1'],{},i);const z=o.vg['h'+k]||(o.vg['h'+k]=[0,0]);z[0]+=r.st[1-f].hit;z[1]+=r.st[1-f].fired/k}M.BY.war1.guns=g0}
 for(let i=w;i<30;i+=2)for(const k in B.d1)if(sm(k)){const[a,b]=k.split('|');go('d1',k,[a],[b],{},i)}
 parentPort.postMessage('d1');
 for(let i=w;i<40;i+=2){for(const k in B.mx)if(sm(k)){const[a,b]=k.split('|'),[A,C]=M.line(a,b,'crew');const[r]=go('mx',k,A,C,{},i);r.kills.forEach(q=>{if(q.ttk>1){o.up[0]+=q.up;o.up[1]++}})}if(i%10<2)parentPort.postMessage('mx '+i)}
 for(let i=w;i<100;i+=2)for(const k in B.own)if(sm(k)){const[a,b]=k.split('|');go('own',k,[a],[b],{},i)}
 for(let i=w;i<200;i+=2)for(const k in B.pw)if(sm(k))go('pw',k,[k],[k],{pw:2},i);
 parentPort.postMessage({o})}
else{const P=[];for(const k of[0,1])new Worker(__filename,{workerData:k}).on('message',m=>{if(!m.o)return console.log(k,m);P.push(m.o);if(P.length<2)return;const B=JSON.parse(fs.readFileSync('base.json')),R={};for(const g in P[0])R[g]=Array.isArray(P[0][g])?P[0][g].map((x,i)=>x+P[1][g][i]):Object.fromEntries(Object.keys(P[0][g]).map(c=>[c,P[0][g][c].map((x,i)=>Math.round(x+P[1][g][c][i]))]));fs.writeFileSync('all.json',JSON.stringify(R));for(const g of['mx','d1','own','pw','cap'])Object.assign(B[g],R[g]);B.up=R.up;B.n=0;for(const g of['mx','cap','own','pw','d1'])for(const c in B[g])B.n+=B[g][c][0]+B[g][c][1]+B[g][c][2];fs.writeFileSync('base.json',JSON.stringify(B));console.log('DONE')}).on('error',e=>console.log(e))}
