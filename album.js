'use strict';
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const id = (n,k='P') => k+String(n).padStart(2,'0');
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const title = (element, text) => {
  element.setAttribute('aria-label',text);
  element.title = text;
};
const press = (node, on) => node.setAttribute('aria-pressed',String(on));
const prefix = 'nandjou.noel26.';
const read = (key,fallback) => {
  try { return JSON.parse(localStorage.getItem(prefix+key)) ?? fallback } catch { return fallback }
};
const save = (key,value) => {
  try { localStorage.setItem(prefix+key,JSON.stringify(value)) } catch { /* browsing still works */ }
};
let en = read('language','fr') === 'en';
const t = (fr,eng) => en ? eng : fr;
const collages = [
  ['Joyeux Noël','Merry Christmas',[2,1,3,4]],
  ['À deux','The two of us',[5,6,8]],
  ['Les filles','The girls',[13,14,4]],
  ['Près du sapin','By the tree',[10,11,9,12]],
  ['Tout contre toi','Close to you',[15,16,17]],
  ['Un baiser','A kiss',[18,20,19,35]],
  ['Enjouée','Playtime',[21,22,23,24]],
  ['Sous les lumières','Under the lights',[25,26,27,28]],
  ['Sur ton dos','Piggyback rides',[29,30,31,32]],
  ['Entre nous','Just us',[1,33,3]],
  ['Complicité','Side by side',[36,37,39,40]],
  ['Fous rires','Fits of laughter',[7,38,34]]
];
const portraits = [
  ['Trois sourires au pied du sapin','Three smiles by the tree'],
  ['Quatre bonnets de Noël devant le sapin','Four Santa hats by the tree'],
  ['Trois en pyjama sur le tapis','Three in matching pajamas on the rug'],
  ['Trois visages, les mains sous le menton','Three faces resting on their hands'],
  ['Le couple devant le sapin','The couple by the tree'],
  ['Une main sur son épaule','A hand on his shoulder'],
  ['Un grand sourire dans ses bras','A big smile in his arms'],
  ['Une étreinte et deux sourires','A hug and two smiles'],
  ['Assis devant les cadeaux','Sitting in front of the presents'],
  ['De profil sur le pouf','Sideways on the ottoman'],
  ['Avec ses cadeaux de Noël','With his Christmas gifts'],
  ['Le fauteuil près du sapin','The armchair beside the tree'],
  ['Quatre grands sourires en rouge et noir','Four grins in red and black'],
  ['Les filles réunies devant le sapin','The girls gathered around the tree'],
  ['Joue contre joue en pyjama','Cheek to cheek in plaid'],
  ['Un éclat de rire à deux','Two sharing a laugh'],
  ['Côte à côte au pied du sapin','Side by side by the tree'],
  ['La tête penchée, tout sourire','Head tilted with a big smile'],
  ['Assise sur le pouf, jambes croisées','Sitting cross-legged on the ottoman'],
  ['Une pose devant les boules rouges','Posing by the red baubles'],
  ['Les bras ouverts en pyjama à carreaux','Arms open in plaid pajamas'],
  ['Un regard par-dessus l’épaule','A glance over the shoulder'],
  ['Le menton dans la main','Chin resting in one hand'],
  ['Allongée sur le tapis, pieds en l’air','On the rug, feet in the air'],
  ['Portrait en bonnet rouge','Portrait in a red Santa hat'],
  ['Un sourire au milieu des cadeaux','A smile among the presents'],
  ['Assis en tailleur devant le sapin','Sitting cross-legged by the tree'],
  ['Les mains jointes, sur le tapis','Hands together on the rug'],
  ['À deux devant les cadeaux','Two by the presents'],
  ['Un tour sur le dos, bras en l’air','Piggyback ride with arms in the air'],
  ['Sur le dos, pyjamas assortis','Matching pajamas on a piggyback ride'],
  ['À deux en équilibre près du sapin','Balancing together by the tree'],
  ['Le trio et les cadeaux','The trio with the presents'],
  ['Portée dans les bras en pyjama rouge','Carried in red plaid pajamas'],
  ['Un baiser envoyé à la caméra','A kiss blown to the camera'],
  ['Deux sourires dans le salon','Two smiles in the living room'],
  ['Les épaules côte à côte','Standing shoulder to shoulder'],
  ['Une étreinte dans le salon','A living room hug'],
  ['Un regard et un grand rire','A glance and a big laugh'],
  ['Deux sourires en pyjama assorti','Two grins in matching pajamas']
];
const videos = {
  unboxing:['Christmas Unboxing','Christmas Unboxing','0:36','unboxing'],
  V01:['La pose parfaite','The perfect pose','0:13','V01'],
  V02:['En chœur','All together','0:07','V02'],
  V03:['Fous rires','Fits of laughter','0:07','V03'],
  V04:['La surprise','The surprise','0:15','V04'],
  message:['Le message de Rouan','Rouan’s message','0:51','rouan']
};
const albums = {
  C:collages.map((_,i)=>id(i+1,'C')),
  P:portraits.map((_,i)=>id(i+1)),
  V:Object.keys(videos)
};
const originals=[...albums.P,...albums.C];
const favorites=new Set([].concat(read('favorites',[])).filter(x=>originals.includes(x)));
const items=tab=>tab==='F'?[...favorites]:albums[tab];
const nameOf=k=>k[0]==='P'?'Photo '+k.slice(1):t(...(videos[k]||collages[+k.slice(1)-1]));
const alt=k=>k[0]==='P'? t(...portraits[+k.slice(1)-1]):'Collage · '+nameOf(k);
const file=k=>videos[k]?k+'.mp4':'images/'+k+'.jpg';
const preview=k=>videos[k]?'art/'+videos[k][3]+'.webp':'preview/'+k+'.webp';
const downloadName=k=>'Nandjou-Noel-2026-'+(k==='unboxing'?'Christmas-Unboxing':k==='message'?'Rouan':k)+(videos[k]?'.mp4':'.jpg');
const download=k=>t('Télécharger ','Download ')+nameOf(k);
const texts = {
  jump:['Découvrir l’album','Explore the album'],
  downloadAll:['Télécharger l’album','Download album'],
  edition:['NOËL 2026','CHRISTMAS 2026'],
  gallery:['Nos souvenirs','Our memories'],
  collages:['Collages','Collages'], photos:['Photos','Photos'],
  favorites:['Favoris','Favorites'], slideshow:['Diaporama','Slideshow'],
  size:['40 photos, 12 collages et 6 films • ZIP, 99 Mo','40 photos, 12 collages and 6 films • ZIP, 99 MB'],
  imagesOnly:['Photos et collages uniquement • 54 Mo','Photos and collages only • 54 MB'],
  replay:videos.message, sign:['Famille Nandjou','Famille Nandjou'],
  share:['Partager l’album','Share album'],up:['Haut de page','Back to top'],
  download:['Télécharger','Download'],
  surprise:['Une surprise de Rouan','A surprise from Rouan'],
  view:['Voir le message','Watch the message'],
  resume:['Retour à l’album','Back to album']
};
const tx=key=>t(...texts[key]);
const tabButtons=$$('[data-tab]'), rail=$('.rail'), mosaic=$('#gallery'), viewer=$('#viewer'), film=$('#film');
const letter=$('.invitation'), message=$('#message'), stage=$('.stage'), sheet=$('.sheet');
let tab='C';
function translate(){
  document.documentElement.lang=en?'en':'fr';
  document.title='Famille Nandjou · '+ t('Noël 2026','Christmas 2026');
  $$('[data-i]').forEach(el=>el.textContent=tx(el.dataset.i));
  $('#lang').textContent=t('EN','FR');
  $('#lang').lang=t('en','fr');
  title($('#lang'),t('English','Français'));
  title($('#motion'),t('Neige animée','Falling snow'));
  title($('#show'),tx('slideshow'));
  for(const link of $$('[data-bundle]')) link.title=tx('size');
  for(const el of [$('#exit'),$('#dismiss'),$('#close-film')]) title(el,t('Fermer','Close'));
  for(const el of $$('[data-step]')) title(el,el.dataset.step==='1'?t('Suivante','Next'):t('Précédente','Previous'));
  for(const el of $$('[data-cover]')) title(el,alt(el.dataset.cover));
  $('.message').src=en?'art/signature-en.svg':'art/signature.svg';
  $('.message').alt=t('Joyeux Noël','Merry Christmas');
  render();
}
$('#lang').onclick=()=>{ en=!en;save('language',en?'en':'fr');translate() };
function likeText(k){return (favorites.has(k)?t('Retirer des favoris','Remove from favorites'):t('Ajouter aux favoris','Add to favorites'))+' · '+nameOf(k)}
function updateLike(node,k){press(node,favorites.has(k));title(node,likeText(k))}
function toggle(k){
  if(favorites.has(k)) favorites.delete(k); else favorites.add(k);
  save('favorites',[...favorites]);
  if(viewer.open) updateLike($('#like'),k);
  const btn=mosaic.querySelector('[data-like="'+k+'"]');
  if(btn) updateLike(btn,k);
  if(tab==='F'&&!viewer.open) render();
  $('#count').textContent=favorites.size;
}
function tile(k) {
  const movie=!!videos[k],figure=document.createElement('figure');
  figure.className='tile';
  const action=movie?t('Lire','Play'):t('Agrandir','Open');
  const label=movie?nameOf(k):alt(k);
  const play=movie?'<span class="circle">'+icon('play')+'</span><small>'+videos[k][2]+'</small>':'';
  const heart=movie?'':'<button class="tool" data-like="'+k+'">'+icon('heart')+'</button>';
  figure.innerHTML='<button class="open'+(movie?' movie':'')+'" data-open="'+k+'" aria-label="'+action+' · '+label+'">'+
    '<img loading="lazy" decoding="async" src="'+preview(k)+'" alt="'+label+'">'+play+'</button>'+
    '<figcaption><h3 class="'+(k[0]==='P'?'num':'')+'">'+nameOf(k)+'</h3>'+heart+
    '<a class="tool" href="'+file(k)+'" download="'+downloadName(k)+'" title="'+download(k)+'" aria-label="'+download(k)+'">'+icon('down')+'</a></figcaption>';
  if(!movie)updateLike(figure.querySelector('[data-like]'),k);
  return figure;
}
function render(){
  tabButtons.forEach(b=>press(b,b.dataset.tab===tab));
  $('#count').textContent=favorites.size;
  mosaic.dataset.view=tab;
  const list=items(tab);
  $('#show').hidden=tab==='V'||list.length<2;
  mosaic.replaceChildren(...list.map(tile));
  if(!list.length) mosaic.innerHTML='<div class="empty">'+icon('heart')+'<strong>'+t('Vos coups de cœur','Your favorites')+'</strong><p>'+
    t('Touchez le cœur sous une photo ou un collage pour le retrouver ici sur cet appareil.','Tap the heart below a photo or collage to save it here on this device.')+'</p></div>';
}
const requestedTab={'#films':'V','#photos':'P','#favoris':'F','#collages':'C'};
function switchTab(next,scroll=true) {
  tab=next;
  render();
  if(scroll) $('#album').scrollIntoView({block:'start',behavior:'instant'});
}
for (const b of tabButtons) b.onclick=()=>switchTab(b.dataset.tab);
mosaic.onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  const {open,like}=btn.dataset;
  if(like)toggle(like);
  else if(videos[open]) playFilm(open);
  else if(open) openViewer(items(tab),open);
};
$$('[data-cover]').forEach(btn=>btn.onclick=()=>openViewer(albums.P,btn.dataset.cover));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const snow=$('.dust');
for (let i=0;i<51;i++){
  const flake=document.createElement('i');
  flake.style.cssText='--x:'+Math.random()*100+'%;--size:'+(1+Math.random()*2.9)+'px;--speed:'+(12+Math.random()*15)+'s;--delay:-'+Math.random()*25+'s';
  snow.append(flake);
}
let snowy=read('snow',true);
function snowState(){
  $('#motion').hidden=reduced.matches;
  snow.hidden=reduced.matches||!snowy;
  press($('#motion'),!snow.hidden);
}
$('#motion').onclick=()=>{snowy=!snowy;save('snow',snowy);snowState()};
reduced.addEventListener?.('change',snowState);
snowState();

// The viewer keeps each collage's children together when navigating.
let deck=[], pos=0, parent=null, timer=0;
const current=()=>deck[pos];
const inside=$('.inside');
const playBtn=$('#autoplay');
function slide(on=false){
  clearInterval(timer);
  const run=on && deck.length>1;
  timer=run?setInterval(()=>{if(!document.hidden)step(1)},5000):0;
  playBtn.innerHTML=icon(run?'pause':'play');
  title(playBtn,run?t('Pause','Pause'):tx('slideshow'));
  press(playBtn,run);
}
function draw(){
  const k=current();
  zoomTo(1); pointers.clear();
  $('#position').textContent=(pos+1)+' / '+deck.length;
  $('#viewer-name').textContent=nameOf(k);
  playBtn.hidden=deck.length<=1;
  for(const step of $$('[data-step]'))step.hidden=deck.length<=1;
  updateLike($('#like'),k);
  const saveButton=$('#save');
  saveButton.href=file(k);
  saveButton.download=downloadName(k);
  title(saveButton,download(k));
  const pic=new Image();
  pic.alt=alt(k);
  pic.src=preview(k);
  sheet.replaceChildren(pic);
  const full=new Image();
  full.decoding='async';
  full.onload=()=>{if(pic.parentNode===sheet){full.alt=pic.alt;sheet.replaceChildren(full)}};
  full.src=file(k);
  inside.replaceChildren();
  if(k[0]==='C') {
    const kids=collages[+k.slice(1)-1][2].map(n=>id(n));
    inside.innerHTML='<span>'+t('Dans ce collage','In this collage')+'</span>';
    kids.forEach(child=>{
      const btn=document.createElement('button');
      btn.innerHTML='<img src="'+preview(child)+'" alt="'+alt(child)+'">';
      title(btn,nameOf(child)+' · '+alt(child));
      btn.onclick=()=>{
        slide();parent={deck,pos,k};deck=kids;pos=kids.indexOf(child);draw();
      };
      inside.append(btn);
    });
  } else if(parent) {
    const btn=document.createElement('button');
    btn.className='return';
    btn.innerHTML=icon('back')+'<img src="'+preview(parent.k)+'" alt="">'+t('Retour au collage','Back to collage');
    btn.onclick=backToParent;
    inside.append(btn);
  }
}
function backToParent(){
  slide(); deck=parent.deck;pos=parent.pos;parent=null;draw();
}
function openViewer(list,k,run=false) {
  if(!list.length||film.open||viewer.open)return;
  deck=list.slice();pos=Math.max(0,deck.indexOf(k));parent=null;
  viewer.showModal();draw();slide(run);
}
function step(delta){pos=(pos+delta+deck.length)%deck.length;draw()}
function navigate(delta){slide();step(delta)}
$('#exit').onclick=()=>viewer.close();
viewer.onclose=()=>{
  slide();pointers.clear();sheet.replaceChildren();inside.replaceChildren();
  if(tab==='F')render();
  invite();
};
$('#like').onclick=()=>toggle(current());
$$('[data-step]').forEach(b=>b.onclick=()=>navigate(Number(b.dataset.step)));
$('#show').onclick=()=>openViewer(items(tab),items(tab)[0],true);
playBtn.onclick=()=>{ zoomTo(1);slide(!timer) };
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')navigate(1);
  else if(e.key==='ArrowLeft')navigate(-1);
  else if(e.key===' ' && !e.target.closest('button,a')) playBtn.click();
  else if(e.key==='+'||e.key==='=')zoomTo(scale+.5);
  else if(e.key==='-')zoomTo(scale-.5);
  else if(e.key==='Backspace'&&parent)backToParent();
  else return;
  e.preventDefault();
};
// Pointer gestures work with a mouse, a thumb or a two-finger pinch.
const pointers=new Map();
let scale=1,x=0,y=0,start,priorTap,initial,dragging=false;
const bound=(a,b)=>Math.min(b,Math.max(-b,a));
function place(){
  const pic=sheet.firstElementChild;
  const w=stage.clientWidth,h=stage.clientHeight;
  const ratio=pic?.naturalWidth/pic?.naturalHeight || .8;
  x=bound(x,Math.max(0,(Math.min(w,h*ratio)*scale-w)/2));
  y=bound(y,Math.max(0,(Math.min(h,w/ratio)*scale-h)/2));
  sheet.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
}
function zoomTo(n,px=0,py=0){
  const next=Math.max(1,Math.min(5,n));
  if(next>1 && timer)slide();
  x=px-(px-x)*next/scale;
  y=py-(py-y)*next/scale;
  scale=next;
  if(scale===1)x=y=0;
  place();
  viewer.classList.toggle('zoomed',scale>1);
  $('#zoom').innerHTML=icon(scale>1?'less':'zoom');
  title($('#zoom'),scale>1?t('Réduire','Zoom out'):t('Agrandir','Zoom in'));
}
$('#zoom').onclick=()=>zoomTo(scale===1?2.3:1);
const point=e=>{
  const r=stage.getBoundingClientRect();
  return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2};
};
const pair=()=>{
  const [a,b]=pointers.values();
  return {d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};
};
stage.onpointerdown=e=>{
  if(e.button!==0)return;
  const p=point(e);
  stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,p);
  if(pointers.size===1){start={...p,time:performance.now()};dragging=false}
  if(pointers.size===2){initial=pair();dragging=true}
};
stage.onpointermove=e=>{
  const old=pointers.get(e.pointerId);
  if(!old)return;
  const p=point(e);pointers.set(e.pointerId,p);
  if(pointers.size===2){
    const q=pair();zoomTo(scale*q.d/initial.d,q.x,q.y);initial=q;
  } else if(pointers.size===1 && scale>1){
    x+=p.x-old.x;y+=p.y-old.y;place();
  }
};
stage.onpointerup=e=>{
  if(!pointers.delete(e.pointerId)||pointers.size||dragging)return;
  const p=point(e),dx=p.x-start.x,dy=p.y-start.y;
  if(scale===1&&Math.abs(dx)>39&&Math.abs(dx)>Math.abs(dy)*1.3){navigate(dx<0?1:-1);return}
  if(scale===1&&dy>100&&dy>Math.abs(dx)*1.4){viewer.close();return}
  if(Math.hypot(dx,dy)<10){
    const time=performance.now();
    if(e.pointerType==='mouse'||(priorTap&&time-priorTap.time<320&&Math.hypot(p.x-priorTap.x,p.y-priorTap.y)<40)){
      zoomTo(scale>1?1:2.5,p.x,p.y);priorTap=null;
    }else priorTap={time,...p};
  }
};
stage.onpointercancel=e=>pointers.delete(e.pointerId);
window.addEventListener('resize',()=>{if(viewer.open)place()});

// Show the greeting once, timed only while the page is visible.
let shown=read('surprise',false);
let remaining=7000, began=0, alarm=0;
function invite(){
  if(shown||document.hidden||film.open||viewer.open)return;
  if(remaining>0)return;
  letter.hidden=false;
  shown=true; save('surprise',true);
}
function countdown(){
  if(shown)return;
  if(document.hidden){
    if(began)remaining=Math.max(0,remaining-(performance.now()-began));
    began=0;clearTimeout(alarm);
  }else{
    began=performance.now();
    alarm=setTimeout(()=>{remaining=0;invite()},remaining);
  }
}
document.addEventListener('visibilitychange',countdown);
function hideLetter(){letter.hidden=true;shown=true;save('surprise',true);clearTimeout(alarm)}
$('#dismiss').onclick=hideLetter;
function playFilm(k){
  if(viewer.open||film.open||!videos[k])return;
  if(k==='message')hideLetter();
  $('#film-name').textContent=k==='message'?tx('surprise'):nameOf(k);
  const saveButton=$('#saveFilm');
  saveButton.href=file(k);saveButton.download=downloadName(k);
  title(saveButton,download(k));
  message.poster=preview(k);
  message.replaceChildren();
  if(k==='message'){
    for(const [code,label,src] of [['mul','Français + English','message'],['fr','Français','fr'],['en','English','en']]){
      const track=document.createElement('track');
      track.kind=code==='mul'?'captions':'subtitles';
      track.srclang=code;track.label=label;track.src=src+'.vtt';track.default=code==='mul';
      message.append(track);
    }
  }
  message.src=file(k);
  film.showModal();
  message.play().catch(()=>{ /* Native play remains available when autoplay is blocked. */ });
}
$$('[data-open-film]').forEach(b=>b.onclick=()=>playFilm('message'));
$$('[data-movie]').forEach(b=>b.onclick=()=>playFilm(b.dataset.movie));
$('#close-film').onclick=$('.resume').onclick=()=>film.close();
film.onclick=e=>{if(e.target===film)film.close()};
film.onclose=()=>{
  message.pause();message.removeAttribute('src');message.replaceChildren();message.load();invite();
};
$('#share').onclick=async()=>{
  const url=new URL('./',location.href).href;
  if(navigator.share){
    try { await navigator.share({title:document.title,url});return }
    catch(e){if(e.name==='AbortError')return}
  }
  try {
    await navigator.clipboard.writeText(url);
    $('#status').textContent=t('Lien copié !','Link copied!');
    setTimeout(()=>$('#status').textContent='',3000);
  } catch { prompt(t('Lien de l’album','Album link'),url) }
};
translate();
function visitLink(){
  if(requestedTab[location.hash]) switchTab(requestedTab[location.hash]);
  if(location.hash==='#unboxing'||location.hash==='#message')playFilm(location.hash.slice(1));
}
window.addEventListener('hashchange',visitLink);
visitLink();countdown();
})();
