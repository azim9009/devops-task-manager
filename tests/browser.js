/* global document, innerWidth */
// Для этого дополнительного теста нужен установленный Chrome.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const {createApp} = require('../src/app');

async function check() {
  const app=await createApp({filename:':memory:',staticDir:'dist'});
  const server=app.listen(0,'127.0.0.1');
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const p=await browser.newPage({viewport:{width:1380,height:900},reducedMotion:'reduce'});
    p.setDefaultTimeout(4500);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    const click=s=>p.locator(s).first().click();
    const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url());
    await p.goto('http://127.0.0.1:'+server.address().port);
    await p.waitForSelector('article');
    await p.evaluate(()=>document.fonts.ready);
    const shot=async name=>p.screenshot({path:'test-results/'+name+'.png'});
    await shot('home');
    await click('#add');
    await p.fill('[name=title]','Тест <img src=x>');
    await p.fill('textarea','поиск123');
    await p.selectOption('[name=priority]',{label:'Высокий'});
    await click('dialog .primary');
    await p.waitForSelector('dialog',{state:'hidden'});
    await p.fill('#search','поиск123');
    await p.waitForSelector('article');
    assert.equal(await p.locator('article').count(),1);
    assert.equal(await p.locator('article img').count(),0);
    await click('.task');
    await click('dialog [data-action=edit]');
    await p.fill('[name=title]','Исправлено');
    await click('dialog .primary');
    await p.getByText('Исправлено').waitFor();
    await click('article input');
    await p.waitForSelector('article.complete');
    await click('article input');
    await p.waitForSelector('article:not(.complete)');
    await click('article [data-action=edit]');
    await click('dialog [data-action=remove]');
    await click('dialog .secondary');
    assert.equal(await p.locator('article').count(),1);
    await click('.task');
    await click('dialog [data-action=remove]');
    await click('dialog .danger');
    await p.waitForSelector('.empty');
    await click('#reset');
    await click('#filters');
    for(const [k,v] of [['category','DevOps'],['priority','Высокий'],['status','В процессе']]) {
      await p.selectOption('[data-filter='+k+']',{label:v});
    }
    assert.equal(await p.locator('article').count(),1);
    await click('#reset');
    await p.selectOption('[data-filter=sort]',{label:'По приоритету'});
    assert.match(await p.locator('article').first().innerText(),/Высокий/);
    await click('#profile');
    await p.fill('[name=name]','Студент');
    await click('#prefs .primary');
    await click('#theme');
    await p.reload();
    await p.waitForSelector('#prefs');
    assert.equal(await p.inputValue('[name=name]'),'Студент');
    assert.equal(await p.locator('html').getAttribute('data-theme'),'dark');
    await click('.stats');
    await shot('dark');
    await click('#theme');
    for(const width of [320,390,768,1024,1440]) {
      await p.setViewportSize({width,height:850});
      for(const route of ['all','today','next','doing','done','late','settings','stats','home']) {
        if(width<=1010) await click('#menu');
        await click('nav .'+route);
        await noOverflow();
      }
      if(width===390) await shot('mobile');
      await click('#add');
      assert.ok(await p.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth));
      await click('dialog [data-action=close]');
    }
    assert.deepEqual(errors,[]);
    console.log('Chrome OK: CRUD, filters, settings, 9 sections x 5 widths, no JS errors');
  } finally {
    await browser.close();
    server.close();
    await app.locals.close();
  }
}
check().catch(err=>{console.error(err);process.exit(1);});
