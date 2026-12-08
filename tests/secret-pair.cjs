const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
async function run({page,output=path.join(__dirname,'..','docs','validation')}){
  fs.mkdirSync(output,{recursive:true});const report=[];
  const cdp=await page.context().newCDPSession(page);
  const left={id:11,x:80,y:575,radiusX:9,radiusY:9},right={id:22,x:310,y:575,radiusX:9,radiusY:9};
  const touch=(type,points=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  const reveal=async()=>{await touch('touchStart',[left]);await touch('touchStart',[left,right]);await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='message')};
  const end=async()=>{await touch('touchEnd');await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='clock')};
  const keys=async()=>{await page.keyboard.down('f');await page.keyboard.down('j');await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='message')};
  const unkeys=async()=>{await page.keyboard.up('j');await page.keyboard.up('f');await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='clock')};
  try{
    await page.evaluate(()=>{if(selected==='__explore_live')exitExplore();exit();selected=null;lang='ja';render()});
    await page.locator('[data-id="secret"]').click();
    const field=page.locator('#secret-message'),start=page.locator('#start');
    assert.match(await page.locator('.effect-help').textContent(),/ふたり/);
    await field.fill(' ');assert.equal(await start.isEnabled(),false);
    await field.fill('1\n2\n3\n4\n5\n6\n7');assert.equal(await start.isEnabled(),false);
    await page.locator('[data-secret-example="1"]').click();assert.equal(await field.inputValue(),'もう少し、一緒にいたい');
    const words='好き ♡ <img src=x onerror=alert(1)>';
    await field.fill(words);await page.locator('#language').selectOption('en');assert.equal(await field.inputValue(),words);assert.match(await page.locator('.effect-help').textContent(),/Each of you/);await page.locator('#language').selectOption('ja');
    await start.click();assert.ok(await page.locator('#secret-time').isVisible());assert.equal(await page.locator('#hint').isVisible(),false);
    await page.screenshot({path:path.join(output,'secret-pair-clock.png'),scale:'css'});
    await page.touchscreen.tap(190,350);assert.equal(await page.locator('#secret-words').isVisible(),false);
    await touch('touchStart',[left]);assert.equal(await page.locator('.secret-touch').count(),1);
    await touch('touchStart',[left,right]);assert.equal(await page.locator('.secret-orb').count(),2);
    assert.equal(await page.locator('#secret-words').isVisible(),false);
    await touch('touchEnd');await page.waitForTimeout(1300);assert.ok(await page.locator('#secret-time').isVisible());assert.equal(await page.locator('#secret-words').isVisible(),false);
    report.push({check:'one finger cannot reveal; early release cancels the joining animation',passed:true});
    await reveal();assert.equal(await page.locator('#secret-words').textContent(),words);assert.equal(await page.locator('#secret-words img').count(),0);
    await page.waitForTimeout(5200);assert.ok(await page.locator('#secret-words').isVisible());assert.ok(await page.locator('#stage').isVisible());
    // End just one real touch point while the other stays down.
    await touch('touchEnd',[left]);assert.equal(await page.locator('#secret-words').isVisible(),false);assert.equal(await page.locator('.secret-touch').count(),1);
    assert.ok(await page.locator('.secret-dust i').count()>0);
    await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='clock');await touch('touchEnd');
    report.push({check:'real two-touch hold beyond five seconds, no accidental exit, either finger releases the message',passed:true});
    await reveal();await touch('touchCancel');assert.equal(await page.locator('#secret-words').isVisible(),false);assert.ok(await page.locator('#secret-time').isVisible());
    await reveal();await touch('touchStart',[left,right,{id:33,x:195,y:650,radiusX:9,radiusY:9}]);assert.equal(await page.locator('#secret-words').isVisible(),false);await touch('touchEnd');
    await touch('touchStart',[left]);await page.waitForTimeout(2250);await touch('touchEnd');await page.locator('#stage').waitFor({state:'hidden'});assert.equal(await page.locator('#secret-view').count(),0);
    report.push({check:'touch cancellation, third finger and one-finger two-second exit',passed:true});
    await start.click();await page.keyboard.down('f');await page.waitForTimeout(1250);assert.equal(await page.locator('#secret-words').isVisible(),false);await page.keyboard.down('j');await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='message');
    await page.keyboard.up('j');assert.equal(await page.locator('#secret-words').isVisible(),false);await page.keyboard.up('f');await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='clock');
    await keys();await page.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});assert.equal(await page.locator('#secret-words').isVisible(),false);assert.ok(await page.locator('#secret-time').isVisible());await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});await unkeys();
    await page.keyboard.press('Escape');await start.click();await page.waitForTimeout(1400);assert.ok(await page.locator('#secret-time').isVisible());await page.keyboard.press('Escape');
    report.push({check:'F+J keyboard preview, background privacy and clean restart',passed:true});
    await field.fill('あ'.repeat(120));
    for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}]){
      await page.setViewportSize(viewport);await start.click();await keys();await page.waitForFunction(()=>getComputedStyle(document.querySelector('.secret-reveal')).opacity==='1');const box=await page.locator('.secret-reveal').boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=viewport.width+1&&box.y+box.height<=viewport.height+1,JSON.stringify({viewport,box}));await unkeys();await page.keyboard.press('Escape');
    }
    await page.emulateMedia({reducedMotion:'reduce'});await field.fill('好き\nありがとう\nまた会いたい');await start.click();await keys();assert.equal(await page.locator('.secret-reveal').evaluate(el=>getComputedStyle(el).animationName),'none');await unkeys();assert.equal(await page.locator('.secret-dust i').count(),0);await page.keyboard.press('Escape');await page.emulateMedia({reducedMotion:'no-preference'});
    assert.ok(await page.evaluate(()=>Object.values(localStorage).every(value=>!value.includes('好き ♡ <img')&&!value.includes('好き\nありがとう\nまた会いたい'))));await page.reload();await page.locator('[data-id="secret"]').click();assert.notEqual(await field.inputValue(),'好き\nありがとう\nまた会いたい');
    report.push({check:'plain-text input, JP/EN, 120 characters, portrait/landscape, reduced motion and no saved messages',passed:true});
    await page.setViewportSize({width:390,height:844});await page.locator('[data-secret-example="1"]').click();await start.click();await touch('touchStart',[left]);await touch('touchStart',[left,right]);
    await page.screenshot({path:path.join(output,'secret-pair-joining.png'),scale:'css'});await page.waitForFunction(()=>document.querySelector('#secret-view')?.dataset.mode==='message');await page.waitForFunction(()=>getComputedStyle(document.querySelector('.secret-reveal')).opacity==='1');await page.screenshot({path:path.join(output,'secret-pair-message.png'),scale:'css'});await touch('touchEnd',[left]);await page.screenshot({path:path.join(output,'secret-pair-dissolve.png'),scale:'css'});await end();await page.keyboard.press('Escape');await page.locator('#back').click();
    fs.writeFileSync(path.join(output,'secret-pair-results.json'),JSON.stringify(report,null,2)+'\n');return report;
  }finally{await cdp.detach()}
}
async function standalone(){
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
  try{const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8765/')&&!r.url().startsWith('data:'))external.push(r.url())});await page.goto('http://127.0.0.1:8765');console.log(await run({page}));assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS: two-person secret message, no browser exceptions or external requests')}finally{await browser.close()}
}
module.exports={run,standalone};if(require.main===module)standalone().catch(e=>{console.error(e);process.exitCode=1});
