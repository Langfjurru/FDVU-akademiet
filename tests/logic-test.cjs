const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
let saved={};
function run(hash,init){
 const elements=new Map(),element=(name)=>{if(!elements.has(name))elements.set(name,{innerHTML:'',textContent:'',hidden:false,value:'',handlers:{},classList:{remove(){},toggle(){return true}},setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},addEventListener(n,f){this.handlers[n]=f},showModal(){},click(){},getAttribute(){return ''}});return elements.get(name)};
 const doc={querySelector:element,querySelectorAll(){return []},createElement:element};
 const ctx={document:doc,location:{hash},localStorage:{getItem(k){return saved[k]||null},setItem(k,v){saved[k]=v}},console,URL,Blob,Intl,confirm:()=>true,setTimeout(){},clearTimeout(){}};
 ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};
 vm.createContext(ctx);for(const file of ['data/kilder.js',...fs.readdirSync(path.join(root,'emner')).sort().map(f=>'emner/'+f),'assets/app.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);return {ctx,element,eval:s=>vm.runInContext(s,ctx)};
}
let x=run('#oversikt');assert(x.element('#main').innerHTML.includes('33 økter'));const ids=x.eval('lessons.map(x=>x.id)');for(const id of ids){x=run('#okt/'+id);assert.equal((x.element('#main').innerHTML.match(/<fieldset>/g)||[]).length,5);assert(x.element('#main').innerHTML.includes('Supplerende lesestoff'))}
for(const m of x.eval('E.map(x=>x.slug)')){x=run('#prove/'+m);assert((x.element('#main').innerHTML.match(/<fieldset>/g)||[]).length>=6)}
saved={};x=run('#okt/L1');
let form=x.element('#quiz-form');
form.handlers.input({target:{name:'q0',type:'radio',value:'1'}});
form.handlers.input({target:{name:'q1',type:'radio',value:'0'}});
form.handlers.input({target:{name:'q2',type:'textarea',value:'0,4 / 8 = 5 %'}});
form.handlers.submit({preventDefault(){}});assert(x.element('#score').textContent.includes('2 av 2 riktig'));x.element('#complete').handlers.click();let data=JSON.parse(saved['fdvu-akademiet-ftb08n-v1']);assert.equal(data.completed.L1,true);assert.equal(data.last,'L1');assert.equal(data.results.L1.correct,2);assert.equal(data.answers.L1[2],'0,4 / 8 = 5 %');
let exported=JSON.stringify(data);x=run('#okt/L1');assert(x.element('#main').innerHTML.includes('0,4 / 8 = 5 %'));assert(x.element('#main').innerHTML.includes('✓ Fullført'));assert(x.element('#main').innerHTML.includes('2 av 2 riktig'));
x=run('#oversikt');assert(x.element('#main').innerHTML.includes('Fortsett der du slapp'));assert(x.element('#main').innerHTML.includes('href="#okt/L1"'));assert(x.element('#main').innerHTML.includes('1 av 33 økter'));
x.element('#reset').handlers.click();assert(!JSON.parse(saved['fdvu-akademiet-ftb08n-v1']).completed.L1);
(async()=>{
 await x.element('#import').handlers.change({target:{files:[{size:exported.length,text:async()=>exported}],value:''}});
 assert.equal(JSON.parse(saved['fdvu-akademiet-ftb08n-v1']).completed.L1,true);assert(x.element('#progress-msg').textContent.includes('importert'));
 let before=saved['fdvu-akademiet-ftb08n-v1'];await x.element('#import').handlers.change({target:{files:[{size:10,text:async()=>'bad json'}],value:''}});assert.equal(saved['fdvu-akademiet-ftb08n-v1'],before);assert(x.element('#progress-msg').textContent.includes('mislyktes'));
 x=run('#dekning');assert.equal((x.element('#main').innerHTML.match(/<tr><td>/g)||[]).length,147);assert(!x.element('#main').innerHTML.includes('<td></td>'));
 x=run('#case');assert(Math.abs(x.eval('lcc(.04,14,1.25,1,1)')-31.207)<.01);assert.equal(x.eval('lcc(0,14,1.25,1,1)'),39);
 console.log('OK: 33 øktvisninger, 7 prøver, fasit/score, svar, fullføring, serialisering, ny VM (simulert reload), fortsett, import/reset, avvist feilimport, 147 utfallsrader, LCC. DOM og localStorage er simulert; dette er ikke en nettlesertest.');
})().catch(e=>{console.error(e);process.exit(1)});
