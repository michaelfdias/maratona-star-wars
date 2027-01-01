const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const data=vm.runInNewContext(html.slice(html.indexOf('const sections='),html.indexOf('const expandedSynopses'))+';({sections,synopses})');
const films=data.sections.flatMap(s=>s.items);
// Independent expected inventory, deliberately not derived from the catalog under test.
const expected={
'a-new-hope-1977':1977,'empire-strikes-back-1980':1980,'return-of-the-jedi-1983':1983,
'phantom-menace-1999':1999,'attack-of-the-clones-2002':2002,'revenge-of-the-sith-2005':2005,
'force-awakens-2015':2015,'last-jedi-2017':2017,'rise-of-skywalker-2019':2019,
'clone-wars-2008':2008,'rogue-one-2016':2016,'solo-2018':2018,'mandalorian-and-grogu-2026':2026,
'holiday-special-1978':1978,'caravan-of-courage-1984':1984,'battle-for-endor-1985':1985};
test('complete inventory, no duplicate IDs, correct release years and synopses',()=>{
 assert.equal(films.length,16);assert.equal(new Set(films.map(f=>f.id)).size,16);
 assert.deepEqual([...films.map(f=>f.id)].sort(),Object.keys(expected).sort());
 assert.deepEqual(Object.keys(data.synopses).sort(),Object.keys(expected).sort());
 for(const f of films){assert.equal(f.year,expected[f.id]);assert.ok(f.pt&&f.en&&f.note);assert.ok(data.synopses[f.id].length>50);assert.equal(f.future,false);}
});
test('cinema films follow release order and optional TV extras close the list',()=>{
 const cinema=films.filter(f=>f.group!=='optional'),tv=films.filter(f=>f.group==='optional');
 assert.deepEqual([...films.map(f=>f.id)],[...cinema,...tv].map(f=>f.id));
 for(const list of [cinema,tv])for(let i=1;i<list.length;i++)assert.ok(list[i-1].year<list[i].year,list[i].id);
});
test('filter membership: 9 saga, 13 cinema, 16 total',()=>{
 assert.equal(films.filter(f=>f.group==='saga').length,9);
 assert.equal(films.filter(f=>f.group!=='optional').length,13);
 assert.deepEqual([...films.filter(f=>f.group==='optional').map(f=>f.id)].sort(),['battle-for-endor-1985','caravan-of-courage-1984','holiday-special-1978']);
});
test('all scripts compile, local routes resolve and sharing has no stale catalog',()=>{
 for(const file of ['index.html','sobre/index.html','ordem-recomendada/index.html','privacidade/index.html']){
  const text=fs.readFileSync(path.join(root,file),'utf8');
  for(const script of text.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(script[1]);
  assert.ok(!text.includes('maratona-marvel/'));assert.ok(!text.includes('cloudflareinsights.com'));
  const share=new URL(text.match(/href="(https:\/\/wa.me\/\?text=[^"]+)"/)[1]).searchParams.get('text');
  assert.match(share,/Star Wars/);assert.ok(share.endsWith('https://michaelfdias.com.br/maratona-star-wars/'));assert.ok(!text.includes('michaelfdias.github.io'));assert.doesNotMatch(share,/Marvel|X-Men|70 filmes/);
  for(const match of text.matchAll(/(?:href|src)="(\/maratona-star-wars\/[^"?]*)/g)){
   let local=path.join(root,match[1].replace('/maratona-star-wars/',''));if(local.endsWith('/')||fs.statSync(local).isDirectory())local=path.join(local,'index.html');assert.ok(fs.existsSync(local),local);
  }
 }
});
