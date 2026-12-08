const exploreThemes=[['crypto','Crypto Everywhere','暗号資産ばかり'],['dolls','Doll Collector','人形コレクター'],['potato','Potato Obsession','じゃがいも愛好家'],['hobbies','Weird Hobbies','謎の趣味'],['women','Fashion Models (Women)','女性モデル'],['men','Fashion Models (Men)','男性モデル'],['animals','Funny Animals','おもしろ動物']];
const feedPhotos=Object.fromEntries(exploreThemes.map(([theme])=>[theme,Array.from({length:32},(_,i)=>i)]));
const feedTitlesJa={
crypto:['コインとマーケット','チャートを眺める','ウォレットのある机','銀色のトークン','採掘の舞台裏','スマホとコイン','積み重なるコイン','赤いチャートの日','デスクの記録','ファンとケーブル','ふたつのコイン','カフェで眺める画面','緑のチャート','青い布の上で','基板の小さな世界','夕方のワークスペース'],
dolls:['レースのドレス','縫いかけの小さな友達','木の人形と青いカップ','ドールハウスの子供部屋','ガラスの中の森の子','陶器の人形コレクション','刺繍の表情','木の入れ子人形','赤いコートの人形','パッチワークの上で','小さな傘を持って','ぬいぐるみのいる棚','小さな服作り','旅する青いドレス','布うさぎとマフラー','日だまりのコレクション'],
potato:['畑からの収穫','ローズマリーのロースト','ほくほくベイクドポテト','土の中からこんにちは','いろいろな品種','なめらかマッシュポテト','手作りポテトチップス','じゃがいもの花','フライパンのこんがり焼き','くるくるポテト','小さなニョッキ作り','揚げたてコロッケ','小さな芽の観察','カフェのフライドポテト','重なるポテトグラタン','洗いたての新じゃが'],
hobbies:['山あいのミニ鉄道','引き出しの鉱石たち','小さな温室','盆栽のある机','ミニチュアの本屋さん','木のスプーン作り','時計の歯車を集めて','小さな急須コレクション','帆船模型の途中','押し花のアルバム','人形サイズのニット','木のビー玉コース','手のひらの小さな家','窓辺のビー玉','折り紙の鶴たち','マッチ棒の椅子'],
women:['街角のトレンチコート','カフェのニット','光の中のリネンスーツ','デニムの日','庭を歩くブルー','黒のテーラードスタイル','本屋さんとカーディガン','白いシャツの午後','秋のイエローコート','窓辺のタートルネック','ギャラリーのスカート','冬のダウンジャケット','ロフトのテラコッタ','駅前のネイビー','テラスのピンクブラウス','川沿いのカジュアル'],
men:['街角のネイビーブレザー','窓辺のリネンシャツ','チャコールのスーツ','カフェのレザージャケット','本屋さんのボーダーニット','秋のキャメルコート','オリーブのオーバーシャツ','デニムの休日','白いシャツとサスペンダー','グリーンのカーディガン','歩道橋のボンバージャケット','駅前のツイード','グレーのスウェット','雨の日のマスタード','ギャラリーのタートルネック','テラスのブルーシャツ'],
animals:['へそ天のお昼寝','どろんこの鼻','あひるの一歩','箱からこんにちは','うさぎのおやつ','クッションにあごのせ','首をかしげるインコ','やぎのどアップ','ぷかぷかラッコ','ほおばるハムスター','もふもふアルパカ','ぴんと立つ耳','木の陰からちらり','ペンギンのお散歩','植木鉢のねこ','親子でひと休み']};
const feedTitlesEn={
crypto:['Coins and markets','Watching the chart','A wallet on the desk','Silver token','Inside the mining rig','Phone and coins','Stacks of coins','Red chart day','Desk journal','Fans and cables','Two coins','A chart at the cafe','Green chart','On blue cloth','A tiny circuit world','Evening workspace'],
dolls:['Lace dress','A little stitched friend','Wood and a blue cup','Dollhouse nursery','Under a glass dome','Porcelain collection','An embroidered smile','Wooden nesting dolls','A little red coat','On a patchwork quilt','A tiny umbrella','Friends on the shelf','Making tiny clothes','Blue dress in a trunk','Cloth rabbit and scarf','A sunlit collection'],
potato:['Fresh from the garden','Rosemary roast','Fluffy baked potato','Harvesting day','So many varieties','Creamy mashed potatoes','Homemade potato chips','Potato blossoms','Golden skillet slices','Spiral potato','Making little gnocchi','Fresh croquettes','A tiny sprout','Cafe fries','Layered potato gratin','Freshly washed potatoes'],
hobbies:['Mountain model railway','Mineral drawers','A tiny greenhouse','Bonsai workbench','Miniature bookshop','Carving wooden spoons','Watch gears','Tiny teapot collection','Building a model ship','Pressed flower album','Doll-sized knitting','Wooden marble run','Little model houses','Marbles by the window','Origami cranes','A matchstick chair'],
women:['City trench coat','Cafe knitwear','Linen in the light','Denim day','Garden blues','Black tailoring','Bookshop cardigan','White shirt afternoon','Autumn yellow','Window-side turtleneck','Gallery skirt','Winter puffer','Terracotta in the loft','Navy by the station','Pink on the terrace','Riverside casual'],
men:['City navy blazer','Linen by the window','Charcoal tailoring','Cafe leather jacket','Bookshop stripes','Autumn camel coat','Olive overshirt','A denim weekend','Shirt and suspenders','Green cardigan','Footbridge bomber jacket','Station tweed','Gray sweatshirt','Rainy-day mustard','Gallery turtleneck','Terrace blue'],
animals:['Upside-down nap','A muddy nose','One duck step','Hello from the box','Rabbit snack time','Chin on a cushion','Curious parakeet','Goat close-up','Floating otter','Hamster snack','Fluffy alpaca','Ears up','Peeking around a tree','Penguin stroll','Cat in a flowerpot','Donkey family rest']};


// Every packaged post has one permanent identity and numeric view count.
const feedSnapshotTitles={
crypto:[['机の上の朝','Morning at the desk'],['ガレージの採掘機','Garage mining rig'],['コインの保管','Keeping a coin'],['ウォレットを試す','Trying a wallet'],['夜の窓とチャート','Charts in the night window'],['カフェで朝ごはん','Cafe breakfast'],['ノートの上の銀色','Silver on a notebook'],['サーバーの通路','Server aisle'],['画面を近くから','A screen close-up'],['ケーブルのある机','A desk full of cables'],['引き出しのコイン','Coin in a drawer'],['夜のモニター','Night monitors'],['外で眺めるコイン','A coin outdoors'],['手書きのメモ','Handwritten notes'],['組み立ての途中','Assembly in progress'],['朝の作業台','Morning workbench']],
dolls:[['蚤の市で見つけた子','Flea-market find'],['小さな袖を縫う','Sewing a tiny sleeve'],['夜のコレクション棚','Collection after dark'],['一緒に小さな旅','A little travel companion'],['靴とくつ下','Shoes and socks'],['髪を整える時間','Brushing doll hair'],['ポケットからちらり','Peeking from a pocket'],['指先サイズのキッチン','Fingertip-sized kitchen'],['引っ越しの箱の中','In a moving box'],['作業台の新入り','New friend on the bench'],['ソファに集合','Friends on the sofa'],['小さなパーツを観察','Inspecting tiny parts'],['ドールハウス制作中','Dollhouse in progress'],['雨の日の窓辺','Rainy windowsill'],['手のひらの人形','A doll in a palm'],['服とリボンの箱','Box of clothes and ribbons']],
potato:[['家のポテトカレー','Potato curry at home'],['皮むきの途中','Peeling potatoes'],['買い物帰りのじゃがいも','Potato shopping'],['じゅうじゅうポテト焼き','Sizzling potato pancakes'],['キャンプの晩ごはん','Camp dinner'],['雨上がりの畑','The garden after rain'],['ハートみたいな形','Almost a heart'],['フォークでつぶして','Mashing with a fork'],['お弁当のポテトサラダ','Lunchbox potato salad'],['焼きたてポテトパン','Fresh potato bread'],['水滴とじゃがいも','Potato after washing'],['夜の屋台ポテト','Night-stall potatoes'],['紫の断面','Purple potato slices'],['じゃがいもスタンプ','Potato stamping'],['ボウルで混ぜて','Tossing the potatoes'],['買ってきたばかり','Just brought home']],
hobbies:[['途中のダンボールハウス','Cardboard house in progress'],['線路をつなぐ','Joining tiny tracks'],['ボトルキャップの引き出し','Bottle-cap drawer'],['窓辺の苔テラリウム','Moss by the window'],['パズルとお茶','Puzzle and tea'],['粘土の小さな野菜','Tiny clay vegetables'],['木の鳥を彫る','Carving a wooden bird'],['手作りのルアー','Handmade fishing lures'],['葉っぱの記録','Collecting leaves'],['模型ロケット制作中','Model rocket in progress'],['指先の紙の本','A tiny paper book'],['手作りの迷路','Homemade marble maze'],['夜の小さな水槽','A tiny aquarium at night'],['変わった石たち','Unusual pebbles'],['折り紙の途中','Origami in progress'],['端材のミニベンチ','Mini bench from wood scraps']],
women:[['玄関でコーデ確認','Outfit check in the hallway'],['雨のバス停','Rainy bus stop'],['カフェで笑った瞬間','A laugh at the cafe'],['いつものコート','An everyday coat'],['歩きながら一枚','A frame on a walk'],['風の駅のホーム','Windy station platform'],['アパートの階段で','Apartment steps'],['夜のウインドーに映って','Evening window reflection'],['公園のニット帽','A beanie at the park'],['庭でふり返る','Turning in the backyard'],['洗濯待ちの一枚','Waiting at the laundromat'],['家でくつろぐニット','A sweater at home'],['コーヒー片手に','Coffee on the footpath'],['ベランダの光','Balcony light'],['買い物帰りのマフラー','Shopping-day scarf'],['スニーカーの日','Sneaker outfit check']],
men:[['玄関のミラーで','Hallway mirror check'],['雨の日の上着','A jacket for the rain'],['カフェでひと休み','A cafe break'],['家を出る前に','Before leaving home'],['街を歩いた一瞬','A moment on a city walk'],['駅で風に吹かれて','Wind at the station'],['階段でひと休み','Resting on the steps'],['夜のガラスに映って','An evening reflection'],['公園のフリース','Fleece at the park'],['庭で笑った瞬間','A smile in the backyard'],['コインランドリーにて','At the laundromat'],['家のカーディガン','A cardigan at home'],['コーヒーを買ったあと','After getting coffee'],['ベランダのシャツ','A shirt on the balcony'],['街なかのマフラー','Scarf in the shopping street'],['今日のスニーカー','Today in sneakers']],
animals:[['袋の中が気になる','What is in the bag?'],['ぶるぶる水しぶき','Shaking off the water'],['雨の日のハト','Pigeon on a rainy day'],['ソファにもたれて','Leaning on the sofa'],['葉っぱを乗せたカメ','Tortoise with a leaf'],['窓に映るもう一匹','Another cat in the window'],['うさぎののびのび','Rabbit stretch'],['頭にわらが一本','A strand of hay'],['あひるのすれ違い','Ducks going different ways'],['散歩のおみやげ','A leaf from the walk'],['鉢をわたるかたつむり','Snail on a garden pot'],['マグカップをのぞく','Inspecting a mug'],['ハンモックでぐっすり','Asleep in a hammock'],['おうまさんの鼻','Horse nose close-up'],['タオルに埋もれて','Among clean towels'],['やぎのおやつ時間','Goat snack time']]
};
for(const [theme,titles] of Object.entries(feedSnapshotTitles)){
  feedTitlesJa[theme].push(...titles.map(pair=>pair[0]));
  feedTitlesEn[theme].push(...titles.map(pair=>pair[1]));
}
const feedLabels={
en:{home:'Home',search:'Search',create:'New post',likes:'Liked posts',profile:'Profile',fiction:'Fictional photo posts · AI-generated',disclaimer:'Fictional social feed. Hold for 2 seconds to exit.',back:'← Back',close:'Close',like:'Like',liked:'Liked',all:'All themes',query:'Search posts',queryHint:'Search captions or themes',theme:'Theme',more:'More posts',end:'You have seen every post in this collection.',empty:'No posts here yet.',noResults:'No matching posts.',yourPosts:'Your posts',localProfile:'My demo profile',localOnly:'Posts and likes stay in this browser.',postCaption:'Caption',postImage:'Choose a photo',savePost:'Save in this browser',newPostTitle:'Create a fictional post',saved:'Saved',removed:'Like removed',storageError:'Could not save. Browser storage may be full or unavailable.',imageError:'Choose a readable JPEG, PNG or WebP image up to 20 MB.',captionError:'Enter a caption and choose a photo.',results:'posts',uploaded:'Your local photo',profileHelp:'Your local posts and saved likes.',noLikes:'Open a post and tap Like to save it here.',noOwnPosts:'Create a post with your own photo.',createHelp:'Choose a photo and caption for this local demo.',processing:'Preparing photo…'},
ja:{home:'ホーム',search:'検索',create:'新規投稿',likes:'いいね',profile:'プロフィール',fiction:'AI生成の架空の写真投稿です',disclaimer:'架空のSNSおすすめ画面です。2秒長押しで終了できます。',back:'← 戻る',close:'閉じる',like:'いいね',liked:'いいね済み',all:'すべてのテーマ',query:'投稿を検索',queryHint:'投稿文やテーマで検索',theme:'テーマ',more:'もっと見る',end:'この一覧の投稿をすべて表示しました。',empty:'投稿はまだありません。',noResults:'一致する投稿がありません。',yourPosts:'自分の投稿',localProfile:'マイ・デモプロフィール',localOnly:'投稿といいねは、このブラウザー内に保存します。',postCaption:'投稿文',postImage:'写真を選ぶ',savePost:'このブラウザーに保存',newPostTitle:'架空の投稿を作成',saved:'保存しました',removed:'いいねを解除しました',storageError:'保存できませんでした。ブラウザーの保存領域が不足しているか、利用できません。',imageError:'20MB以下のJPEG・PNG・WebP画像を選んでください。',captionError:'投稿文を入力し、写真を選んでください。',results:'件',uploaded:'自分の写真',profileHelp:'このブラウザーで作成した投稿と、いいねの記録です。',noLikes:'投稿を開いて「いいね」を押すと、ここに保存できます。',noOwnPosts:'自分の写真で投稿を作成できます。',createHelp:'このデモに表示する写真と投稿文を選んでください。',processing:'写真を準備中…'}
};
Object.assign(feedLabels.en,{mixedFiction:'Fictional feed · includes your local photos',localPostNote:'Fictional post · your local photo',resultOne:'post'});
Object.assign(feedLabels.ja,{mixedFiction:'架空の投稿一覧です・自分の写真を含みます',localPostNote:'このブラウザー内だけの架空の写真投稿です'});
let exploreController=new AbortController(),exploreObserver=null,exploreHold=null,exploreData=null;
let exploreSession={view:'home',query:'',theme:'all',limit:18};
const feedText=key=>(feedLabels[lang]||feedLabels.en)[key]||feedLabels.en[key];
const feedEscape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const feedTheme=value=>Object.hasOwn(feedPhotos,value)?value:'crypto';
const feedThemeName=theme=>{const item=exploreThemes.find(item=>item[0]===theme);return item?item[lang==='ja'?2:1]:theme};
function resetExploreSession(){exploreSession={view:'home',query:'',theme:'all',limit:18}}
function normalizeExplorePost(post){
  if(!post||typeof post.id!=='string'||!/^local:[a-z0-9-]+$/i.test(post.id)||typeof post.image!=='string'||!/^data:image\/(?:jpeg|png|webp);base64,/.test(post.image)||typeof post.caption!=='string')return null;
  return {id:post.id,image:post.image,caption:post.caption.slice(0,160),theme:feedTheme(post.theme),createdAt:Number.isFinite(post.createdAt)?post.createdAt:0};
}
function getExploreData(refresh=false){
  if(exploreData&&!refresh)return exploreData;
  let stored;try{stored=JSON.parse(readPreference('exploreData','{}'))}catch{stored={}}
  const legacyPosts=Array.isArray(stored?.posts)?stored.posts.map(normalizeExplorePost).filter(Boolean):[];
  const likes=new Set(Array.isArray(stored?.likes)?stored.likes.filter(id=>typeof id==='string'):[]),posts=[];
  // Each new post/like is an independent record. Concurrent tabs never replace
  // the whole collection, and the original record remains a read-only fallback.
  try{for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);if(!key)continue;
    if(key.startsWith('explorePost:')){
      let post;try{post=normalizeExplorePost(JSON.parse(localStorage.getItem(key)))}catch{continue}
      if(post&&key==='explorePost:'+post.id)posts.push(post);
    }else if(key.startsWith('exploreLike:')){
      const id=key.slice('exploreLike:'.length),value=localStorage.getItem(key);
      if(value==='1')likes.add(id);else if(value==='0')likes.delete(id);
    }
  }}catch{}
  posts.sort((a,b)=>b.createdAt-a.createdAt||b.id.localeCompare(a.id));
  const unique=new Map();for(const post of [...posts,...legacyPosts])if(!unique.has(post.id))unique.set(post.id,post);
  exploreData={posts:[...unique.values()],likes:[...likes]};return exploreData;
}
function storeExploreRecord(key,value){
  try{localStorage.setItem(key,value);exploreData=null;return true}catch{return false}
}
window.addEventListener('storage',event=>{
  if(event.key!==null&&event.key!=='exploreData'&&!event.key.startsWith('explorePost:')&&!event.key.startsWith('exploreLike:'))return;
  exploreData=null;
  if(!document.getElementById('exploreContent')||selected!=='__explore_live')return;
  if(exploreSession.view==='profile')refreshExploreContent();
  else{document.querySelector('.explore-note').textContent=feedText(getExploreData().posts.length?'mixedFiction':'fiction');refreshFeedResults()}
  const dialog=document.getElementById('explorePost');
  if(dialog?.open){const liked=getExploreData().likes.includes(dialog.dataset.postId),button=dialog.querySelector('#likePost');button.setAttribute('aria-pressed',String(liked));button.textContent=(liked?'♥ ':'♡ ')+(liked?feedText('liked'):feedText('like'))}
});
function feedViews(theme,index){
  if(theme==='crypto'&&index===0)return 184000;
  let hash=2166136261;for(const c of theme+':'+index)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;
  return 1200+(hash%24000)*100;
}
function formatFeedViews(value){return new Intl.NumberFormat(lang,{notation:'compact',maximumFractionDigits:1}).format(value)}
function packagedPost(theme,index){return {id:theme+':'+index,theme,photo:index,caption:(lang==='ja'?feedTitlesJa:feedTitlesEn)[theme][index],views:feedViews(theme,index)}}
function themePosts(theme){
  const kind=feedTheme(theme),items=[];
  for(let i=0;i<16;i++)items.push(packagedPost(kind,i),packagedPost(kind,i+16));
  return items;
}
function allFeedPosts(){
  return [...getExploreData().posts.map(p=>({...p,photo:-1,views:0})),...exploreThemes.flatMap(([theme])=>themePosts(theme))];
}
function photoMarkup(index,theme){
  const kind=feedTheme(theme),cell=index%16,url='assets/'+kind+(index>=16?'-snapshots':'-feed')+'.webp';
  return '<div class="explore-photo" data-atlas="'+kind+'"><svg viewBox="'+(cell%4*3)+' '+(Math.floor(cell/4)*4)+' 3 4" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="'+url+'" width="12" height="16" preserveAspectRatio="none"/></svg></div>';
}
function postPhotoMarkup(post){return post.image?'<div class="explore-photo"><img alt="'+feedEscape(post.caption)+'" src="'+post.image+'"></div>':photoMarkup(post.photo,post.theme)}
function exploreCard(post,interactive=true){
  const saved=getExploreData().likes.includes(post.id);
  return '<div class="explore-tile" '+(interactive?'role="button" tabindex="0" ':'')+'data-post-id="'+feedEscape(post.id)+'" data-photo="'+post.photo+'" data-theme="'+post.theme+'" data-views="'+post.views+'" data-caption="'+feedEscape(post.caption)+'" aria-label="'+feedEscape(post.caption)+'">'+postPhotoMarkup(post)+(saved?'<strong class="saved-mark" aria-label="'+feedText('liked')+'">♥</strong>':'')+'<div class="tile-meta"><p class="tile-copy">'+feedEscape(post.caption)+'</p><small class="tile-views">◉ '+formatFeedViews(post.views)+'</small></div></div>';
}
function exploreTile(i,theme,interactive=true){const post=themePosts(theme)[i];return post?exploreCard(post,interactive):''}
function feedIcon(key){
  const paths={home:'<path d="m3 10 9-7 9 7v10H5V10m4 10v-7h6v7"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',create:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7v10M7 12h10"/>',likes:'<path d="M20 5c-3-3-7-1-8 1-1-2-5-4-8-1-4 5 2 10 8 15 6-5 12-10 8-15Z"/>',profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'};
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[key]+'</svg>';
}
function feedNavButton(key,compact=false){
  const action=key==='create'?'data-feed-action="create"':'data-feed-view="'+key+'"';
  return '<button type="button" '+action+' aria-label="'+feedText(key)+'" '+(key===exploreSession.view?'aria-current="page"':'')+'>'+feedIcon(key)+(compact?'':'<small>'+feedText(key)+'</small>')+'</button>';
}
function visibleFeedPosts(){
  let posts=allFeedPosts();
  if(exploreSession.view==='home')posts=posts.filter(p=>p.theme===feedTheme(cfg('exploreTheme','crypto')));
  else if(exploreSession.view==='likes')posts=posts.filter(p=>getExploreData().likes.includes(p.id));
  else if(exploreSession.view==='profile')posts=posts.filter(p=>p.image);
  else{
    const query=exploreSession.query.normalize('NFKC').toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    posts=posts.filter(p=>(exploreSession.theme==='all'||p.theme===exploreSession.theme)&&query.every(word=>{
      const source=p.image?p.caption:[feedTitlesJa[p.theme][p.photo],feedTitlesEn[p.theme][p.photo],...exploreThemes.find(item=>item[0]===p.theme)].join(' ');
      return source.normalize('NFKC').toLocaleLowerCase().includes(word);
    }));
  }
  return posts;
}
function feedResultsMarkup(){
  if(exploreSession.view==='home')return endlessFeedMarkup();
  const posts=visibleFeedPosts(),shown=posts.slice(0,exploreSession.limit);
  const empty=exploreSession.view==='likes'?feedText('noLikes'):exploreSession.view==='profile'?feedText('noOwnPosts'):feedText('noResults');
  const unit=new Intl.PluralRules(lang).select(posts.length)==='one'?feedText('resultOne'):feedText('results');
  return '<p class="feed-result-count" id="feedResultCount">'+posts.length+' '+unit+'</p><div class="explore-grid" id="exploreGrid">'+shown.map(p=>exploreCard(p)).join('')+'</div>'+(posts.length?exploreSession.limit<posts.length?'<div id="feedMore"><button type="button" class="secondary" data-feed-action="more">'+feedText('more')+'</button></div>':'<p class="feed-end" role="status">'+feedText('end')+'</p>':'<p class="feed-empty">'+empty+'</p>');
}
function feedContentMarkup(){
  const view=exploreSession.view;let content='<h2 class="feed-heading">'+(view==='home'?feedThemeName(feedTheme(cfg('exploreTheme','crypto'))):feedText(view))+'</h2>';
  if(view==='search')content+='<div class="feed-search"><label for="feedQuery">'+feedText('query')+'</label><input id="feedQuery" type="search" maxlength="80" placeholder="'+feedText('queryHint')+'" value="'+feedEscape(exploreSession.query)+'"><label for="feedThemeFilter">'+feedText('theme')+'</label><select id="feedThemeFilter"><option value="all">'+feedText('all')+'</option>'+exploreThemes.map(([theme])=>'<option value="'+theme+'" '+(theme===exploreSession.theme?'selected':'')+'>'+feedThemeName(theme)+'</option>').join('')+'</select></div>';
  if(view==='profile')content+='<section class="feed-profile"><h3>'+feedText('localProfile')+'</h3><p>'+feedText('profileHelp')+'</p><p>'+feedText('yourPosts')+': '+getExploreData().posts.length+' · '+feedText('likes')+': '+getExploreData().likes.length+'</p><button type="button" data-feed-action="create">'+feedText('create')+'</button><small>'+feedText('localOnly')+'</small></section>';
  return content+'<div id="feedResults">'+feedResultsMarkup()+'</div>';
}
function exploreMarkup(){
  return '<button class="secondary" id="exploreExit">'+feedText('back')+'</button><div class="explore-frame"><div class="explore-top"><strong>DISCOVER <small>• DEMO</small></strong><div class="feed-top-actions">'+feedNavButton('search',true)+feedNavButton('likes',true)+'</div></div><p class="explore-note">'+feedText(getExploreData().posts.length?'mixedFiction':'fiction')+'</p><section id="exploreContent">'+feedContentMarkup()+'</section></div><nav class="explore-bar feed-nav" aria-label="'+feedText('home')+'">'+['home','search','create','likes','profile'].map(key=>feedNavButton(key)).join('')+'</nav><p id="feedStatus" role="status" class="feed-status"></p><p class="explore-disclaimer">'+feedText('disclaimer')+'</p>';
}
function setupExploreScroll(){
  measureFeedRows();
  exploreObserver?.disconnect();const marker=document.getElementById('feedMore');if(!marker)return;
  exploreObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))moreExplorePosts()},{rootMargin:'60px'});
  exploreObserver.observe(marker);
}
function refreshFeedResults(){document.getElementById('feedResults').innerHTML=feedResultsMarkup();setupExploreScroll()}
function refreshExploreContent(){
  document.querySelector('.explore-note').textContent=feedText(getExploreData().posts.length?'mixedFiction':'fiction');
  document.getElementById('exploreContent').innerHTML=feedContentMarkup();
  document.querySelectorAll('[data-feed-view]').forEach(button=>{if(button.dataset.feedView===exploreSession.view)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current')});
  setupExploreScroll();
}
// Shuffle within eight-photo blocks on later passes: all 32 photos appear in
// each pass, with at least 24 other photos between repeats across boundaries.
function repeatFeedPost(posts,index){
  const cycle=Math.floor(index/posts.length),position=index%posts.length;
  if(!cycle)return posts[position];
  const start=Math.floor(position/8)*8,block=posts.slice(start,start+8);
  let seed=2166136261;for(const c of posts[0].theme+':'+cycle+':'+start)seed=Math.imul(seed^c.charCodeAt(0),16777619)>>>0;
  for(let i=block.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[block[i],block[j]]=[block[j],block[i]]}
  return block[position-start];
}
function endlessFeedMarkup(){
  const posts=visibleFeedPosts(),own=posts.filter(p=>p.image),packaged=posts.filter(p=>!p.image);
  const start=exploreSession.windowStart||0,end=Math.min(exploreSession.limit,start+90),items=[];
  for(let i=start;i<end;i++){
    const post=i<own.length?own[i]:repeatFeedPost(packaged,i-own.length);
    items.push(exploreCard(post).replace('data-post-id=', 'data-feed-index="'+i+'" data-post-id='));
  }
  const pitch=exploreSession.rowPitch||((Math.min(innerWidth,580)-12)/3*4/3+3);
  return '<div id="feedTopSpace" aria-hidden="true" style="height:'+(start/3*pitch)+'px"></div><div class="explore-grid" id="exploreGrid">'+items.join('')+'</div><div id="feedMore"><button type="button" class="secondary" data-feed-action="more">'+feedText('more')+'</button></div>';
}
function measureFeedRows(){
  const tile=document.querySelector('#exploreGrid .explore-tile');if(!tile)return;
  exploreSession.rowPitch=tile.getBoundingClientRect().height+parseFloat(getComputedStyle(tile.parentElement).rowGap||0);
  const spacer=document.getElementById('feedTopSpace');if(spacer)spacer.style.height=((exploreSession.windowStart||0)/3*exploreSession.rowPitch)+'px';
}
function restoreEarlierFeedRows(){
  if(exploreSession.view!=='home'||!exploreSession.windowStart)return;
  const spacer=document.getElementById('feedTopSpace');if(!spacer)return;
  const top=spacer.getBoundingClientRect().top+scrollY,pitch=exploreSession.rowPitch;
  if(scrollY>=top+spacer.offsetHeight-pitch*2)return;
  exploreSession.windowStart=Math.max(0,Math.floor((scrollY-top)/pitch/4)*12);refreshFeedResults();
}
function moreExplorePosts(){
  if(exploreSession.view==='home'){
    measureFeedRows();const end=Math.min(exploreSession.limit,(exploreSession.windowStart||0)+90)+12;
    exploreSession.limit=Math.max(exploreSession.limit,end);exploreSession.windowStart=Math.max(0,end-90);refreshFeedResults();return;
  }
  const count=visibleFeedPosts().length;if(exploreSession.limit>=count)return;exploreSession.limit=Math.min(count,exploreSession.limit+12);refreshFeedResults();
}
function navigateExplore(view){exploreSession.view=view;exploreSession.limit=18;exploreSession.windowStart=0;refreshExploreContent();scrollTo(0,0);if(view==='search')document.getElementById('feedQuery').focus({preventScroll:true})}
function showExplorePost(id){
  const post=allFeedPosts().find(p=>p.id===id);if(!post)return;
  let dialog=document.getElementById('explorePost');if(!dialog){dialog=document.createElement('dialog');dialog.id='explorePost';document.body.append(dialog)}
  dialog.dataset.postId=id;
  const liked=getExploreData().likes.includes(id);
  dialog.innerHTML='<div class="post-actions"><button id="closePost" class="secondary">'+feedText('close')+'</button><button id="likePost" aria-pressed="'+liked+'">'+(liked?'♥ ':'♡ ')+(liked?feedText('liked'):feedText('like'))+'</button></div><div class="post-photo">'+postPhotoMarkup(post)+'</div><p>'+feedEscape(post.caption)+'</p><small class="post-views" data-views="'+post.views+'">◉ '+formatFeedViews(post.views)+'</small><small class="post-fiction">'+feedText(post.image?'localPostNote':'fiction')+'</small><p id="postSaveStatus" role="status"></p>';
  dialog.querySelector('#closePost').onclick=()=>dialog.close();
  dialog.querySelector('#likePost').onclick=()=>{
    const has=dialog.querySelector('#likePost').getAttribute('aria-pressed')==='true';
    if(!storeExploreRecord('exploreLike:'+id,has?'0':'1')){dialog.querySelector('#postSaveStatus').textContent=feedText('storageError');return}
    const button=dialog.querySelector('#likePost');button.setAttribute('aria-pressed',String(!has));button.textContent=(!has?'♥ ':'♡ ')+(!has?feedText('liked'):feedText('like'));
    dialog.querySelector('#postSaveStatus').textContent=feedText(has?'removed':'saved');refreshExploreContent();
  };
  if(!dialog.open)dialog.showModal();
}
async function prepareExploreImage(file){
  if(!file||file.size>20*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('image');
  const url=URL.createObjectURL(file);
  try{
    const image=new Image();image.src=url;await image.decode();
    const scale=Math.min(1,960/Math.max(image.width,image.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(image.width*scale));c.height=Math.max(1,Math.round(image.height*scale));c.getContext('2d').drawImage(image,0,0,c.width,c.height);
    return c.toDataURL('image/jpeg',.82);
  }finally{URL.revokeObjectURL(url)}
}
function showExploreComposer(){
  let dialog=document.getElementById('exploreComposer');if(!dialog){dialog=document.createElement('dialog');dialog.id='exploreComposer';document.body.append(dialog)}
  dialog.innerHTML='<button type="button" class="secondary" id="closeComposer">'+feedText('close')+'</button><h2>'+feedText('newPostTitle')+'</h2><p>'+feedText('createHelp')+'</p><form id="feedPostForm"><label for="postCaption">'+feedText('postCaption')+'</label><textarea id="postCaption" maxlength="160" required rows="3"></textarea><label for="postTheme">'+feedText('theme')+'</label><select id="postTheme">'+exploreThemes.map(([theme])=>'<option value="'+theme+'" '+(theme===feedTheme(cfg('exploreTheme','crypto'))?'selected':'')+'>'+feedThemeName(theme)+'</option>').join('')+'</select><label for="postImage">'+feedText('postImage')+'</label><input id="postImage" type="file" accept="image/jpeg,image/png,image/webp" required><img id="postImagePreview" alt="'+feedText('uploaded')+'" hidden><p id="composerStatus" role="status"></p><button type="submit" id="saveFeedPost">'+feedText('savePost')+'</button></form><small>'+feedText('localOnly')+'</small>';
  let pendingImage='',imageTask=null,revision=0;
  const composerRun=String(Number(dialog.dataset.run||0)+1);dialog.dataset.run=composerRun;
  const active=()=>dialog.open&&dialog.dataset.run===composerRun;
  const status=dialog.querySelector('#composerStatus'),submit=dialog.querySelector('#saveFeedPost');
  dialog.querySelector('#closeComposer').onclick=()=>dialog.close();
  dialog.querySelector('#postImage').onchange=e=>{
    const current=++revision;pendingImage='';submit.disabled=true;status.textContent=feedText('processing');dialog.querySelector('#postImagePreview').hidden=true;
    imageTask=prepareExploreImage(e.target.files[0]).then(source=>{
      if(current!==revision||!active())return;pendingImage=source;const preview=dialog.querySelector('#postImagePreview');preview.src=source;preview.hidden=false;status.textContent='';
    }).catch(()=>{if(current===revision&&active())status.textContent=feedText('imageError')}).finally(()=>{if(current===revision&&active())submit.disabled=false});
  };
  dialog.querySelector('#feedPostForm').onsubmit=async e=>{
    e.preventDefault();if(imageTask)await imageTask;if(!active())return;
    const caption=dialog.querySelector('#postCaption').value.trim();if(!caption||!pendingImage){status.textContent=feedText('captionError');return}
    const post={id:'local:'+(crypto.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),caption,image:pendingImage,theme:dialog.querySelector('#postTheme').value,createdAt:Date.now()};
    if(!storeExploreRecord('explorePost:'+post.id,JSON.stringify(post))){status.textContent=feedText('storageError');return}
    dialog.close();navigateExplore('profile');document.getElementById('feedStatus').textContent=feedText('saved');
  };
  dialog.showModal();
}
function exitExplore(){
  document.getElementById('explorePost')?.close();document.getElementById('exploreComposer')?.close();exploreObserver?.disconnect();exploreController.abort();clearTimeout(exploreHold);selected='explore';render();scrollTo(0,0);
}
function bindExplore(){
  exploreController.abort();exploreController=new AbortController();exploreObserver?.disconnect();clearTimeout(exploreHold);
  const signal=exploreController.signal;
  window.addEventListener('scroll',restoreEarlierFeedRows,{signal,passive:true});
  window.addEventListener('resize',()=>{measureFeedRows();restoreEarlierFeedRows()},{signal,passive:true});
  document.getElementById('exploreExit').onclick=exitExplore;
  app.addEventListener('click',e=>{
    const nav=e.target.closest('[data-feed-view]');if(nav){navigateExplore(nav.dataset.feedView);return}
    const action=e.target.closest('[data-feed-action]')?.dataset.feedAction;
    if(action==='create'){showExploreComposer();return}if(action==='more'){moreExplorePosts();return}
    const tile=e.target.closest('#exploreGrid [data-post-id]');if(tile)showExplorePost(tile.dataset.postId);
  },{signal});
  app.addEventListener('keydown',e=>{const tile=e.target.closest('#exploreGrid [data-post-id]');if(tile&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showExplorePost(tile.dataset.postId)}},{signal});
  app.addEventListener('input',e=>{if(e.target.id==='feedQuery'){exploreSession.query=e.target.value;exploreSession.limit=18;refreshFeedResults()}},{signal});
  app.addEventListener('change',e=>{if(e.target.id==='feedThemeFilter'){exploreSession.theme=e.target.value;exploreSession.limit=18;refreshFeedResults()}},{signal});
  let origin=null;
  const cancel=()=>{clearTimeout(exploreHold);origin=null};
  document.addEventListener('pointerdown',e=>{
    if(e.target.closest('button,select,input,textarea,label,#exploreComposer'))return;
    origin={x:e.clientX,y:e.clientY};clearTimeout(exploreHold);exploreHold=setTimeout(exitExplore,2000);
  },{signal});
  document.addEventListener('pointerup',cancel,{signal});
  document.addEventListener('pointermove',e=>{if(origin&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>10)cancel()},{signal});
  document.addEventListener('pointercancel',cancel,{signal});
  setupExploreScroll();
}
