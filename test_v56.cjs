const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let out={},doc={getElementById:id=>out[id]??={innerHTML:'',textContent:'',value:''},documentElement:{style:{setProperty(){}}},addEventListener(){},querySelectorAll(){return[]}};
let ctx=vm.createContext({console,Math,document:doc,window:{},GameAudio:{scene(){}},localStorage:{getItem(){return null},setItem(){}},clearInterval(){},setInterval(){},setTimeout,structuredClone,alert:m=>{throw Error(m)},confirm:()=>true});
const run=s=>vm.runInContext(s,ctx);
for(let f of ['data.js','engine.js','ui.js'])run(fs.readFileSync(f,'utf8').replace(/init\(\);\s*$/,''));
(async()=>{
run("create('Test','TST','Coach','#fff','❄');page='Paramètres';settingsTab='Tests';render()");
assert(out.app.innerHTML.includes('Code administrateur'));assert(!out.app.innerHTML.includes('Simuler jusqu’aux récompenses'));assert(!out.app.innerHTML.includes('7836'));
run("runEventTest('duel')");assert.equal(run('testEvent'),null);
assert.equal(run("authenticateAdmin56('1234')"),false);assert(out.app.innerHTML.includes('Code incorrect'));
assert.equal(run("authenticateAdmin56('7836')"),true);assert(out.app.innerHTML.includes('Simuler jusqu’aux récompenses'));
run("page='Recrutement';render()");assert(out.app.innerHTML.includes('Hommes · 2/6'));assert(out.app.innerHTML.includes('Femmes · 2/6'));assert(out.app.innerHTML.includes('Budget disponible'));assert.equal((out.nav.innerHTML.match(/class="navGroup56 /g)||[]).length,3);
run("recruit(S.pool.find(a=>a.g==='M').id);render()");assert(out.app.innerHTML.includes('Hommes · 3/6'));run("page='Fédération';render()");assert(out.app.innerHTML.includes('Budget disponible'));
let result=JSON.parse(run(`JSON.stringify((()=>{let age=[0,0,0,0,0],profile=[0,0,0,0],min=100,max=0,sum=0;for(let i=0;i<40000;i++){let d=drawNewcomer56();age[d.ageGroup]++;profile[d.profile]++;min=Math.min(min,d.target);max=Math.max(max,d.target);sum+=d.target}return {age:age.map(n=>n/400),profile:profile.map(n=>n/400),min,max,mean:sum/40000}})())`));
assert(result.age.every((n,i)=>Math.abs(n-[15,35,30,15,5][i])<1.4));assert(result.profile.every((n,i)=>Math.abs(n-[40,40,17,3][i])<1.4));assert(result.min>=45&&result.max<=86);
console.log('Recrues 40 000 tirages',result);
run("page='Paramètres';render()");await run('startFastSeason54()');
assert.equal(run('S.phase'),'ceremony');assert.equal(run('S.ceremonyIndex'),0);assert.equal(run('S.records.length'),run('CAL.length'));assert(out.app.innerHTML.includes('podium'));assert.equal(run('S.turnover54'),undefined);
run("let a56=athleteBy(standings('wc','M',null)[0].id);profileId=a56.id;page='Profil';render()");
let html=out.app.innerHTML, titles=['Statistiques','Coupe du monde','Médailles mondiales','Médailles olympiques','Globes de cristal','Évolution'];let last=-1;for(let t of titles){let i=html.indexOf('<h2>'+t+'</h2>');assert(i>last,t);last=i}
assert(html.includes('Classement Coupe du monde 2026–2027 : <strong>1e</strong>'));assert(!html.includes('effectif actuel'));
let id=run('a56.id');run("S.phase='annual';S.year=2027;S.phase='recruit';render()");assert(out.app.innerHTML.includes('Classement Coupe du monde 2026–2027 : <strong>1e</strong>'));
run('a56.retired=true;render()');assert(out.app.innerHTML.includes('<p>Retraité</p>'));assert(!out.app.innerHTML.includes('Classement Coupe du monde 2026–2027 :'));
run(`S.records=[{year:2026,e:{c:'world',t:'SM',g:'X'},rows:[{ids:['${id}','${id}'],legs:[{id:'${id}'},{id:'${id}'}]}]}]`);assert.equal(run("JSON.stringify(medalCounts56(a56,'world'))"),'[[0,0,0],[1,0,0]]');assert.equal(run("uniqueHistory56([{year:2026,c:'wc',t:'SM',date:'12-01'},{year:2026,c:'wc',t:'SM',date:'12-01'}]).length"),1);
console.log('V5.6 OK : verrouillage admin, navigation, budget, recrutement, cérémonie, classements historiques, profils et médailles.');
})().catch(e=>{console.error(e);process.exit(1)});
