const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

async function run({page, output = path.join(__dirname, '..', 'docs', 'validation')}) {
  fs.mkdirSync(output, {recursive:true});
  const home = async () => {
    await page.evaluate(() => { if(selected==='__explore_live')exitExplore(); exit(); selected=null; settings.delay=0; render(); });
  };
  const open = async id => { await home(); await page.locator('[data-id="'+id+'"]').click(); };
  const tiles = () => page.locator('#exploreGrid .explore-tile').evaluateAll(nodes=>nodes.map(n=>({index:Number(n.dataset.feedIndex),id:n.dataset.postId,photo:n.dataset.photo,caption:n.dataset.caption})));
  const report={themes:[],light:{}};
  for(const theme of ['crypto','dolls','potato','hobbies','women','men','animals']){
    await open('explore'); await page.locator('[data-key="exploreTheme"]').selectOption(theme); await page.locator('#start').click();
    const seen=new Map();
    for(let batch=0;batch<25;batch++){
      const current=await tiles();assert.ok(current.length<=90);
      for(const p of current)seen.set(p.index,p.id);
      const last=current.at(-1).index;
      await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
      await page.waitForFunction(previous=>Number(document.querySelector('#exploreGrid .explore-tile:last-child')?.dataset.feedIndex)>previous,last);
    }
    for(const p of await tiles())seen.set(p.index,p.id);
    const ordered=[...seen].sort((a,b)=>a[0]-b[0]),recent=new Map();let minGap=Infinity;
    assert.ok(ordered.at(-1)[0]>=300);
    assert.equal(new Set(ordered.slice(0,32).map(p=>p[1])).size,32);
    for(const [index,id] of ordered){if(recent.has(id))minGap=Math.min(minGap,index-recent.get(id));recent.set(id,index)}
    assert.ok(minGap>=25,'No repeats within 24 intervening posts: '+theme);
    assert.equal(await page.locator('.feed-end').count(),0);
    assert.equal(await page.locator('#feedMore').count(),1);
    await page.evaluate(()=>scrollTo(0,0));
    await page.waitForFunction(()=>document.querySelector('#exploreGrid .explore-tile')?.dataset.feedIndex==='0');
    assert.equal((await tiles())[0].id,theme+':0');
    assert.ok(await page.locator('#exploreGrid .explore-tile').first().isVisible());
    if(theme==='animals')await page.screenshot({path:path.join(output,'current-endless-feed.png'),fullPage:false});
    report.themes.push({theme,logicalPosts:ordered.at(-1)[0]+1,minRepeatDistance:minGap,maxMounted:90});
    console.log('PASS: '+theme+' — '+(ordered.at(-1)[0]+1)+' posts, repeat distance '+minGap+', at most 90 mounted');
  }
  // Repeated cards retain a single post identity and a single saved like.
  await page.locator('#exploreGrid .explore-tile').first().click();
  const id=await page.locator('#explorePost').getAttribute('data-post-id');
  await page.locator('#likePost').click();await page.locator('#closePost').click();
  await page.locator('.feed-nav [data-feed-view="likes"]').click();
  assert.equal(await page.locator('#exploreGrid [data-post-id="'+id+'"]').count(),1);
  await page.locator('#exploreGrid [data-post-id="'+id+'"]').click();await page.locator('#likePost').click();await page.locator('#closePost').click();
  await page.locator('.feed-nav [data-feed-view="search"]').click();
  await page.locator('#feedThemeFilter').selectOption('animals');
  for(let i=0;i<3&&await page.locator('#feedMore').count();i++){
    const count=await page.locator('#exploreGrid .explore-tile').count();await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
    await page.waitForFunction(n=>document.querySelectorAll('#exploreGrid .explore-tile').length>n,count);
  }
  assert.equal(await page.locator('#exploreGrid .explore-tile').count(),32);
  assert.equal(await page.locator('.feed-end').count(),1);
  await page.locator('.feed-nav [data-feed-view="home"]').click();
  const before=await tiles();await page.locator('#language').selectOption('ja');
  assert.deepEqual((await tiles()).map(p=>p.id),before.map(p=>p.id));
  for(const width of [320,768,1440,390]){
    await page.setViewportSize({width,height:844});
    for(let i=0;i<8;i++){
      const last=(await tiles()).at(-1).index;await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
      await page.waitForFunction(n=>Number(document.querySelector('#exploreGrid .explore-tile:last-child')?.dataset.feedIndex)>n,last);
    }
    await page.evaluate(()=>scrollTo(0,0));await page.waitForFunction(()=>document.querySelector('#exploreGrid .explore-tile')?.dataset.feedIndex==='0');
  }
  await open('backlight');
  await page.locator('[data-key="background"]').selectOption('dark');await page.locator('[data-key="strength"]').selectOption('1');await page.locator('#start').click();
  await page.waitForFunction(()=>running&&!!state.backlightSurface);
  const sample=()=>page.evaluate(()=>{
    const read=(x,y)=>[...ctx.getImageData(Math.round(x*W*dpr),Math.round(y*H*dpr),1,1).data];
    return {edge:read(.005,.19),center:read(.5,.5)};
  });
  report.light.dark=await sample();assert.ok(report.light.dark.edge[0]>report.light.dark.center[0]+15);
  assert.deepEqual(report.light.dark.center.slice(0,3),[22,24,25]);
  assert.equal(await page.locator('#hint').isVisible(),false);
  await page.screenshot({path:path.join(output,'current-backlight-dark.png')});
  await page.keyboard.press('Escape');await page.locator('[data-key="background"]').selectOption('light');await page.locator('#start').click();
  await page.waitForFunction(()=>running&&!!state.backlightSurface);report.light.light=await sample();
  assert.deepEqual(report.light.light.center.slice(0,3),[245,244,240]);
  await page.keyboard.press('Escape');
  await page.locator('#background-file').setInputFiles(path.join(__dirname,'..','assets','animals-feed.webp'));
  await page.waitForFunction(()=>settings.background==='photo'&&backgroundImage?.complete);
  await page.locator('#start').click();await page.waitForFunction(()=>running&&!!state.backlightSurface);
  assert.ok(await page.evaluate(()=>{const after=ctx.getImageData(Math.round(W*.5)*dpr,Math.round(H*.5)*dpr,1,1).data;backdrop();const before=ctx.getImageData(Math.round(W*.5)*dpr,Math.round(H*.5)*dpr,1,1).data;ScreenEffects.draw(selected,ctx,state,W,H,{strength:+cfg('strength',1)});return before.every((v,i)=>v===after[i])}));
  await page.screenshot({path:path.join(output,'current-backlight-photo.png')});
  await page.keyboard.press('Escape');await page.locator('[data-key="background"]').selectOption('screen');await page.locator('#start').click();
  await page.waitForFunction(()=>running&&!!state.backlightSurface);assert.equal((await sample()).center[3],0);
  await page.keyboard.press('Escape');await page.locator('[data-key="background"]').selectOption('dark');
  await page.locator('[data-key="strength"]').selectOption('0.6');await page.locator('#start').click();await page.waitForFunction(()=>running&&!!state.backlightSurface);const low=(await sample()).edge[0];
  await page.keyboard.press('Escape');await page.locator('[data-key="strength"]').selectOption('1.5');await page.locator('#start').click();await page.waitForFunction(()=>running&&!!state.backlightSurface);assert.ok((await sample()).edge[0]>low);
  await page.keyboard.press('Escape');await page.locator('[data-key="strength"]').selectOption('1');await page.locator('#language').selectOption('en');
  report.light.backgrounds=['dark','light','photo','current page'];report.light.strength=true;
  fs.writeFileSync(path.join(output,'endless-light-results.json'),JSON.stringify(report,null,2)+'\n');
  return report;
}
module.exports={run};
if(require.main===module)(async()=>{
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
  const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.env.TEST_URL||'http://127.0.0.1:8765');
    await page.evaluate(()=>{settings={sound:0,vibrate:0,delay:0};lang='en';save();render()});
    console.log(JSON.stringify(await run({page}),null,2));assert.deepEqual(errors,[]);console.log('PASS: endless feed, virtualization, navigation and light backgrounds');
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
