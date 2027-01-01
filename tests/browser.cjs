const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base='http://127.0.0.1:3000/maratona-star-wars/';await page.goto(base);
 assert.equal(await page.locator('.movie').count(),16);
 await page.evaluate(()=>localStorage.setItem('marvel-watchlist-v1',JSON.stringify({'iron-man-2008':{watched:true}})));
 await page.locator('[data-filter="saga"]').click();assert.equal(await page.locator('.movie').count(),9);
 await page.locator('[data-filter="recommended"]').click();assert.equal(await page.locator('.movie').count(),13);
 for(const [term,ids] of [['imperio',['empire-strikes-back-1980']],['Episodio IV',['a-new-hope-1977']],['guerra nas estrelas',['a-new-hope-1977']],['contra ataca',['empire-strikes-back-1980']]]){await page.locator('#search').fill(term);assert.deepEqual(await page.locator('.check').evaluateAll(els=>els.map(e=>e.dataset.id)),ids,term);}
 await page.locator('#search').fill('Grogu');assert.equal(await page.locator('.movie').count(),1);
 await page.locator('.check').check();await page.reload();assert.equal(await page.locator('.check').isChecked(),true);assert.equal(await page.locator('#search').inputValue(),'Grogu');
 assert.equal(await page.locator('#watched').innerText(),'1');
 assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('marvel-watchlist-v1'))['iron-man-2008'].watched));
 await page.locator('#search-clear').click();await page.locator('[data-filter="all"]').click();
 await page.locator('.synopsis-toggle').first().click();assert.equal(await page.locator('.synopsis-toggle').first().getAttribute('aria-expanded'),'true');
 await page.locator('#open-settings').click();await page.locator('#theme').selectOption('oled');await page.locator('#ratings').check();await page.locator('#dates').check();await page.locator('#chronological').check();await page.locator('#close-settings').click();
 assert.deepEqual(await page.locator('.section-heading-title').allInnerTexts(),['Década de 1970','Década de 1980','Década de 1990','Década de 2000','Década de 2010','Década de 2020']);
 assert.equal(await page.locator('html').getAttribute('data-theme'),'oled');
 const movie=page.locator('.movie').filter({has:page.locator('[data-id="mandalorian-and-grogu-2026"]')});
 await movie.locator('[data-value="4"]').click();await movie.locator('.date').fill('2026-12-31');
 await page.reload();assert.equal(await movie.locator('[data-value="4"]').getAttribute('aria-pressed'),'true');assert.equal(await movie.locator('.date').inputValue(),'2026-12-31');
 const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise;const stream=await download.createReadStream();let content='';for await(const chunk of stream)content+=chunk;const backup=JSON.parse(content);assert.equal(backup.catalog,'star-wars');
 let dialogs=0;page.on('dialog',async d=>{dialogs++;await d.accept()});
 const rejected=page.waitForEvent('dialog');await page.locator('#import').setInputFiles({name:'marvel.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({progress:{'iron-man-2008':{watched:true}}}))});await rejected;await page.waitForFunction(()=>document.getElementById('import').value==='');assert.equal(dialogs,1);assert.equal(await page.locator('#watched').innerText(),'1');
 await movie.locator('.check').uncheck();await page.locator('#import').setInputFiles({name:'star-wars.json',mimeType:'application/json',buffer:Buffer.from(content)});await page.waitForFunction(()=>document.getElementById('watched').textContent==='1');assert.equal(await page.locator('#watched').innerText(),'1');
 for(const route of ['sobre/','ordem-recomendada/','privacidade/']){const response=await page.goto(base+route);assert.equal(response.status(),200);assert.equal(await page.locator('html').getAttribute('data-theme'),'oled');}
 await page.goto(base);await page.setViewportSize({width:375,height:812});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile horizontal overflow');
 await page.locator('#open-settings').click();await page.locator('#minimal').check();await page.locator('#close-settings').click();await page.locator('#mini-open').click();assert.equal(await page.locator('#mini-open').getAttribute('aria-expanded'),'true');await page.locator('#mini-close').click();
 await page.evaluate(()=>{localStorage.removeItem('star-wars-display-v1')});await page.reload();await page.screenshot({path:'/workspace/star-wars-mobile.png',fullPage:true});await page.setViewportSize({width:1280,height:900});await page.screenshot({path:'/workspace/star-wars-desktop.png',fullPage:true});
 assert.deepEqual(errors,[]);console.log('PASS: filters, search, persistence, isolation, synopsis, OLED, ratings, dates, sorting, backup round trip, foreign backup rejection, routes and mobile layout.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
