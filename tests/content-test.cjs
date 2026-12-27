const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);for(const file of ['data/kilder.js',...fs.readdirSync(path.join(root,'emner')).sort().map(f=>'emner/'+f)])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox);
const {EMNER,KILDER}=sandbox;assert.equal(EMNER.length,7);assert.equal(EMNER.reduce((s,m)=>s+m.credits,0),60);let ids=new Set(),q=0,outs=0,gaps=[];
for(const m of EMNER){
 for(const [kind,arr] of Object.entries(m.outcomes)){
  for(let i=0;i<arr.length;i++){
   outs++;const found=m.lessons.some(l=>l.map.split(';').map(x=>x.trim()).find(x=>x.startsWith(kind))?.slice(1).split(',').map(Number).includes(i+1));if(!found)gaps.push(m.code+' '+kind+(i+1));
  }
 }
 for(const l of m.lessons){assert(!ids.has(l.id));ids.add(l.id);assert(l.minutes>=20&&l.minutes<=40);assert(l.extra&&l.deep&&l.goals.length&&l.body.length>=3);assert(l.questions.length>=5&&l.questions.length<=8);assert(l.questions.some(q=>q.type==='open'));assert(l.questions.some(q=>q.type==='choice'));for(const s of l.sources){assert(KILDER[s],s);assert(KILDER[s][1].startsWith('https://'))}for(const a of l.questions){q++;assert(a.exp&&a.q);if(a.type==='choice'){assert(a.correct>=0&&a.correct<a.options.length);assert(a.options.length>=2)}else assert(a.criteria)}
  for(let p of l.map.split(';')){p=p.trim();let kind=p[0];assert(m.outcomes[kind]);for(let n of p.slice(1).split(',').map(Number))assert(n>=1&&n<=m.outcomes[kind].length,'invalid '+l.id+' '+kind+n)}
 }
}
assert.equal(gaps.length,0,'Udekkede: '+gaps.join(', '));assert.equal(ids.size,33);assert.equal(q,165);console.log('OK: '+EMNER.length+' emner, 60 stp., '+ids.size+' økter, '+q+' spørsmål, '+outs+' emneutfall med minst én kobling.');
