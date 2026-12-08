/* Original clock-to-message experience. Drafts stay in memory, never storage. */
(() => {
  'use strict';
  const copy = {
    ja: { title:'ふたりだけの秘密メッセージ',description:'時計に隠して、そっと気持ちを伝える',group:'ふたりのメッセージ',label:'伝える言葉',examples:'例文から選ぶ',placeholder:'伝えたい言葉を入力してください',help:'時計を相手に見せてからタップすると、言葉が5秒間だけ現れます。もう一度タップでも時計に戻せます。',privacy:'文章は保存・送信しません。このページを再読み込みすると消えます。',exit:'終了するには画面を2秒長押し',start:'時計画面を開く',empty:'伝える言葉を入力してください。',samples:['今日も好き','もう少し、一緒にいたい','手、つないでもいい？','さっきはごめんね','今日はありがとう'] },
    en: { title:'Our Secret Message',description:'A quiet message hidden in a clock',group:'Messages for two',label:'Your message',examples:'Choose a phrase',placeholder:'Write something you want to say',help:'Show the clock, then tap to reveal your words for 5 seconds. Tap again to return to the clock sooner.',privacy:'Your words are not saved or sent. Reloading this page clears them.',exit:'To exit, hold the screen for 2 seconds.',start:'OPEN THE CLOCK',empty:'Enter a message first.',samples:['I still have a crush on you','Can we stay a little longer?','Can I hold your hand?','I’m sorry about earlier','Thank you for today'] }
  };
  const text = language => copy[language] || copy.en;
  copy.ja.lines='120文字・6行まで入力できます。';copy.en.lines='Use up to 120 characters and 6 lines.';
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  Object.assign(copy.ja,{description:'ふたつの光が重なると、気持ちが開く',help:'ふたりで画面に1本ずつ指を置いてください。ふたつの光が重なると、言葉が現れます。どちらかが指を離すと、光の粒になって消えて時計へ戻ります。PCではFとJを同時に押し続けて試せます。',exit:'1本指で画面を2秒長押しすると終了できます。ふたりで触れている間は終了しません。'});
  Object.assign(copy.en,{description:'Two lights meet. A quiet message opens.',help:'Each of you places one finger on the screen. When the two lights meet, your words appear. Lift either finger and the words dissolve into light, returning to the clock. On a computer, hold F and J together.',exit:'Hold one finger for 2 seconds to exit. Holding two fingers keeps the experience open.'});
  let draft=null,view=null,controller=null,clockTimer=0,revealTimer=0,pairActive=false;
  const now = language => new Intl.DateTimeFormat(language,{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
  function setup(language){
    const c=text(language),value=draft===null?c.samples[0]:draft;
    return '<h1>'+c.title+'</h1><p class="muted">'+c.description+'</p><div class="secret-preview" aria-hidden="true"><span>'+now(language)+'</span><i>♡</i></div><div class="panel secret-settings"><label for="secret-message">'+c.label+'</label><textarea id="secret-message" maxlength="120" rows="3" placeholder="'+c.placeholder+'">'+escape(value)+'</textarea><small id="secret-count">'+Array.from(value).length+' / 120</small><p id="secret-error" role="status"></p><p>'+c.examples+'</p><div class="secret-phrases">'+c.samples.map((phrase,i)=>'<button type="button" class="secondary" data-secret-example="'+i+'">'+escape(phrase)+'</button>').join('')+'</div><p class="effect-help">'+c.help+'</p><p class="secret-privacy">'+c.privacy+'</p><p class="start-note">'+c.exit+'</p><button id="start">'+c.start+'</button></div>';
  }
  function bind(language){
    const field=document.getElementById('secret-message'),start=document.getElementById('start');
    const update=()=>{draft=field.value;const tooLong=draft.split('\n').length>6;document.getElementById('secret-count').textContent=Array.from(draft).length+' / 120';start.disabled=!draft.trim()||tooLong;document.getElementById('secret-error').textContent=tooLong?text(language).lines:''};
    field.addEventListener('input',update);
    document.querySelectorAll('[data-secret-example]').forEach(button=>button.onclick=()=>{field.value=text(language).samples[Number(button.dataset.secretExample)];update()});
    start.disabled=!field.value.trim()||field.value.split('\n').length>6;
  }
  function read(language){
    const field=document.getElementById('secret-message'),value=(field?.value??draft??text(language).samples[0]).trim();
    if(!value||value.split('\n').length>6){const error=document.getElementById('secret-error');if(error)error.textContent=value?text(language).lines:text(language).empty;field?.focus();return null}
    draft=field?.value??value;return value;
  }
  function stop(){
    const wasActive=!!view;
    controller?.abort();controller=null;clearInterval(clockTimer);clearTimeout(revealTimer);clockTimer=revealTimer=0;pairActive=false;
    view?.remove();view=null;document.getElementById('stage')?.classList.remove('secret-active');
    if(wasActive)queueMicrotask(()=>document.getElementById('start')?.focus());
  }
  function start(stage,language,value){
    stop();stage.classList.add('secret-active');controller=new AbortController();const signal=controller.signal;
    view=document.createElement('div');view.id='secret-view';view.dataset.mode='clock';
    view.innerHTML='<div class="secret-clock"><time id="secret-time"></time><p id="secret-date"></p></div><div class="secret-lights" aria-hidden="true"></div><div class="secret-reveal" hidden><span aria-hidden="true">♡</span><p id="secret-words" hidden></p></div><div class="secret-dust" aria-hidden="true"></div>';
    view.querySelector('#secret-words').textContent=value;stage.append(view);
    const clock=view.querySelector('.secret-clock'),message=view.querySelector('.secret-reveal'),words=view.querySelector('#secret-words'),lights=view.querySelector('.secret-lights'),dust=view.querySelector('.secret-dust');
    const points=new Map(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const fit=()=>{
      const words=view.querySelector('#secret-words');words.style.fontSize='';
      const style=getComputedStyle(view),available=view.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
      let size=parseFloat(getComputedStyle(words).fontSize);
      while(message.scrollHeight>available&&size>12){size--;words.style.fontSize=size+'px'}
    };
    const updateClock=()=>{if(!view)return;view.querySelector('#secret-time').textContent=now(language);view.querySelector('#secret-date').textContent=new Intl.DateTimeFormat(language,{month:'long',day:'numeric',weekday:'short'}).format(new Date())};
    function hide(immediate=false){
      clearTimeout(revealTimer);revealTimer=0;if(!view)return;
      const hadMessage=view.dataset.mode==='message',bounds=words.getBoundingClientRect();
      words.hidden=true;message.hidden=true;dust.replaceChildren();
      if(hadMessage&&!immediate&&!reduced.matches){
        view.dataset.mode='dissolving';clock.hidden=true;
        for(let i=0;i<36;i++){
          const speck=document.createElement('i'),angle=i*2.39996;
          speck.style.left=(bounds.left+bounds.width*((i*.618)%1))+'px';speck.style.top=(bounds.top+bounds.height*((i*.381)%1))+'px';
          speck.style.setProperty('--dx',(Math.cos(angle)*(24+i%7*9))+'px');speck.style.setProperty('--dy',(-24-Math.sin(angle)*35-i%5*8)+'px');speck.style.setProperty('--delay',(i%6*18)+'ms');dust.append(speck);
        }
        revealTimer=setTimeout(()=>{if(!view)return;dust.replaceChildren();view.dataset.mode='clock';clock.hidden=false;updateClock()},780);
      }else{view.dataset.mode='clock';clock.hidden=false;updateClock()}
    }
    function paintLights(){
      lights.replaceChildren();const pair=[...points.values()].slice(0,2);
      pair.forEach((p,i)=>{
        const dot=document.createElement('i');dot.className='secret-touch';dot.style.left=p.x+'px';dot.style.top=p.y+'px';dot.dataset.tone=String(i);lights.append(dot);
        if(points.size===2){const orb=document.createElement('i');orb.className='secret-orb';orb.dataset.tone=String(i);orb.style.setProperty('--from-x',p.x+'px');orb.style.setProperty('--from-y',p.y+'px');orb.style.setProperty('--to-x',(stage.clientWidth*.5)+'px');orb.style.setProperty('--to-y',(stage.clientHeight*.43)+'px');lights.append(orb)}
      });
    }
    function sync(){
      pairActive=points.size>=2;
      if(points.size===2){
        if(view.dataset.mode==='joining'||view.dataset.mode==='message')return;
        hide(true);view.dataset.mode='joining';paintLights();
        revealTimer=setTimeout(()=>{
          if(!view||points.size!==2||document.hidden)return;
          view.dataset.mode='message';clock.hidden=true;message.hidden=false;words.hidden=false;fit();
        },reduced.matches?120:1100);
      }else{
        if(view.dataset.mode==='joining'||view.dataset.mode==='message')hide();
        paintLights();
      }
    }
    const point=e=>{const r=stage.getBoundingClientRect();return {x:Math.max(0,Math.min(r.width,e.clientX-r.left)),y:Math.max(0,Math.min(r.height,e.clientY-r.top))}};
    stage.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse'&&e.button!==0)return;
      points.set(e.pointerId,point(e));stage.setPointerCapture(e.pointerId);sync();
    },{signal,capture:true});
    stage.addEventListener('pointermove',e=>{
      if(!points.has(e.pointerId))return;points.set(e.pointerId,point(e));
      const index=[...points.keys()].indexOf(e.pointerId),dot=lights.querySelectorAll('.secret-touch')[index];
      if(dot){const p=points.get(e.pointerId);dot.style.left=p.x+'px';dot.style.top=p.y+'px'}
    },{signal});
    const release=e=>{if(!points.delete(e.pointerId))return;sync()};
    stage.addEventListener('pointerup',release,{signal});stage.addEventListener('lostpointercapture',release,{signal});
    stage.addEventListener('pointercancel',e=>{points.delete(e.pointerId);pairActive=points.size>=2;hide(true);paintLights()},{signal});
    window.addEventListener('keydown',e=>{
      const key=e.key.toLowerCase();if(!['f','j'].includes(key)||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(e.repeat)return;
      points.set('key-'+key,{x:stage.clientWidth*(key==='f'?.24:.76),y:stage.clientHeight*.68});sync();
    },{signal});
    window.addEventListener('keyup',e=>{if(points.delete('key-'+e.key.toLowerCase()))sync()},{signal});
    window.addEventListener('blur',()=>{points.clear();pairActive=false;hide(true);paintLights()},{signal});
    window.addEventListener('resize',()=>{if(view?.dataset.mode==='message')fit()},{signal});
    document.addEventListener('visibilitychange',()=>{points.clear();pairActive=false;hide(true);paintLights();clearInterval(clockTimer);clockTimer=0;if(!document.hidden)clockTimer=setInterval(updateClock,1000)},{signal});
    updateClock();clockTimer=setInterval(updateClock,1000);
  }
  window.SecretMessage={setup,bind,read,start,stop,text,isPairGesture:()=>pairActive};
})();
