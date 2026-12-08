const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
async function run({page,output=path.join(__dirname,'..','docs','validation')}){
  fs.mkdirSync(output,{recursive:true});const report=[];
  await page.goto(new URL('/',page.url()).href);
  await page.evaluate(()=>{lang='ja';settings={sound:0,vibrate:0};render()});
  await page.locator('[data-id="bugs"]').click();
  await page.evaluate(async()=>{await Arthropods.ready;window.originalReady=Arthropods.isReady;Arthropods.isReady=()=>false;Arthropods.ready=new Promise(resolve=>window.finishAssetWait=resolve)});
  await page.locator('#start').click();assert.equal(await page.locator('#start').isEnabled(),false);
  await page.locator('#back').click();await page.evaluate(()=>finishAssetWait(true));await page.waitForTimeout(100);
  assert.equal(await page.locator('#stage').isVisible(),false);assert.equal(await page.evaluate(()=>running),false);
  await page.locator('[data-id="bugs"]').click();
  await page.evaluate(()=>{Arthropods.ready=new Promise(resolve=>window.finishAssetWait=resolve)});
  await page.locator('#start').click();await page.keyboard.press('Escape');assert.equal(await page.locator('#start').isEnabled(),true);
  await page.evaluate(()=>finishAssetWait(true));await page.waitForTimeout(100);assert.equal(await page.locator('#stage').isVisible(),false);
  await page.evaluate(()=>{Arthropods.isReady=originalReady});await page.locator('#start').click();await page.locator('#stage').waitFor({state:'visible'});await page.keyboard.press('Escape');
  report.push({check:'Back and Escape cancel pending asset starts; disabled launch prevents double starts; retry works',passed:true});
  await page.evaluate(()=>{
    window.solid=color=>{const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,1,1);return c.toDataURL('image/png')};
    localStorage.setItem('backgroundImage',solid('#ff0000'));window.originalSetItem=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){if(key==='backgroundImage')throw new DOMException('Simulated full storage','QuotaExceededError');return originalSetItem.call(this,key,value)};
  });
  const blue=await page.evaluate(()=>solid('#0000ff'));
  await page.locator('#background-file').setInputFiles({name:'blue.png',mimeType:'image/png',buffer:Buffer.from(blue.split(',')[1],'base64')});
  await page.waitForFunction(()=>backgroundNotice==='backgroundSessionOnly');assert.match(await page.locator('#background-status').textContent(),/保存できません/);
  await page.screenshot({path:path.join(output,'qa-background-session-only.png'),fullPage:true,scale:'css'});
  for(let i=0;i<2;i++){
    await page.locator('#start').click();await page.waitForFunction(()=>running&&state.time>0);
    const pixel=await page.evaluate(()=>{state.entities=[];backdrop();return [...ctx.getImageData(Math.round(W/2)*dpr,Math.round(H/2)*dpr,1,1).data]});assert.ok(pixel[2]>240&&pixel[0]<10,JSON.stringify(pixel));await page.keyboard.press('Escape');
  }
  assert.ok(await page.evaluate(()=>localStorage.getItem('backgroundImage')===solid('#ff0000')));
  await page.evaluate(()=>{Storage.prototype.setItem=originalSetItem});
  report.push({check:'Full storage shows a warning, retains existing saved data and keeps the new photo across restarts',passed:true});
  await page.evaluate(()=>{
    window.originalDecode=Image.prototype.decode;let calls=0;
    Image.prototype.decode=function(){const promise=originalDecode.call(this);return ++calls===1?promise.then(()=>new Promise(resolve=>window.finishFirstImage=resolve)):promise};
  });
  const red=await page.evaluate(()=>solid('#ff0000')),green=await page.evaluate(()=>solid('#00ff00'));
  await page.locator('#background-file').setInputFiles({name:'slow-red.png',mimeType:'image/png',buffer:Buffer.from(red.split(',')[1],'base64')});await page.waitForFunction(()=>typeof window.finishFirstImage==='function');
  await page.locator('#background-file').setInputFiles({name:'latest-green.png',mimeType:'image/png',buffer:Buffer.from(green.split(',')[1],'base64')});await page.waitForFunction(()=>backgroundNotice==='backgroundSaved');await page.evaluate(()=>finishFirstImage());await page.waitForTimeout(100);
  await page.locator('#start').click();await page.waitForFunction(()=>running&&state.time>0);
  assert.ok(await page.evaluate(()=>{state.entities=[];backdrop();const p=ctx.getImageData(Math.round(W/2)*dpr,Math.round(H/2)*dpr,1,1).data;return p[1]>240&&p[0]<10}));await page.keyboard.press('Escape');await page.evaluate(()=>{Image.prototype.decode=originalDecode});
  await page.locator('#background-file').setInputFiles({name:'invalid.png',mimeType:'image/png',buffer:Buffer.from('not an image')});await page.waitForFunction(()=>backgroundNotice==='backgroundError');assert.match(await page.locator('#background-status').textContent(),/読み込めません/);
  assert.equal(await page.locator('[data-key="bugScale"] option[value="2.4"]').textContent(),'特大 (240%)');await page.locator('#language').selectOption('en');assert.equal(await page.locator('[data-key="bugScale"] option[value="2.4"]').textContent(),'Extra large (240%)');
  report.push({check:'Latest photo selection wins, invalid images show errors, and large/extra-large labels differ in JP/EN',passed:true});
  await page.evaluate(()=>{backgroundSessionSource=null;backgroundLoad=null;backgroundImage=null;backgroundNotice='';localStorage.removeItem('backgroundImage');settings={sound:0,vibrate:0};save();selected=null;render()});
  fs.writeFileSync(path.join(output,'qa-regression-results.json'),JSON.stringify(report,null,2)+'\n');return report;
}
module.exports={run};
if(require.main===module)(async()=>{
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
  try{const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:8765');console.log(await run({page}));assert.deepEqual(errors,[]);console.log('PASS: cancellation, photo persistence and image-selection regressions')}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
