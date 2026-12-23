'use strict';
const $=s=>document.querySelector(s);
const openLink=(a,href)=>{a.href=href;a.target='_blank';a.rel='noopener noreferrer'};
const url=k=>Number(k)?'radio/'+String(Number(k)).padStart(2,'0')+'/':u[k];
document.querySelectorAll('[data-link]').forEach(a=>{const k=a.dataset.link;if(Number(k))a.href=url(k);else openLink(a,url(k))});
$('#wave').innerHTML=[6,12,24,14,21,8,16,27,14,10,24,18,7,12,23,13,6].map(n=>'<i style="height:'+n+'px"></i>').join('');
const featured=[0,2,6,8];let cover=0,which=0;
const view=$('#viewer');
function showCover(n){
  cover=n;
  let [image,title]=media[n];$('#front').src='assets/'+image+'.jpg';$('#front').alt=title;
  $('#caption').textContent=title;
  document.querySelectorAll('#dots button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.item)===n)));
}
featured.forEach(n=>{let b=document.createElement('button');b.dataset.item=n;b.setAttribute('aria-label',media[n][1]);b.onclick=()=>showCover(n);$('#dots').append(b)});showCover(0);
function showPic(n){
  which=(n+media.length)%media.length;
  let [image,title,desc,ext]=media[which];$('#counter').textContent=(which+1)+' / '+media.length;
  $('#large').src='assets/'+image+'.jpg';$('#large').alt=title+' '+desc;
  $('#which').textContent=title;$('#about').textContent=desc;
  openLink($('#source'),u[ext]);$('#source').textContent=ext==='li'?'领英相册':'查看来源';
  if(!view.open)view.showModal();
}
$('.mainpic').onclick=()=>showPic(cover);
$('#mosaic').innerHTML=media.map(([img,title,desc],i)=>'<button data-photo="'+i+'"><img loading="lazy" src="assets/'+img+'.jpg" alt="'+title+'">'+title+'<small>'+desc+'</small></button>').join('');
document.addEventListener('click',e=>{let b=e.target.closest('[data-photo]');if(b)showPic(+b.dataset.photo)});
$('#close').onclick=()=>view.close();$('#prev').onclick=()=>showPic(which-1);$('#next').onclick=()=>showPic(which+1);
view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPic(which-1);if(e.key==='ArrowRight')showPic(which+1)});
view.onclick=e=>{if(e.target===view){let r=view.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)view.close()}};
let mode='archive',tag='全部',limit=8;
const categories=['全部','品牌合作','展览与媒体','机构合作','线下活动'];
const displayPriority=[171,182,173,187,179,188,169,176,168,177,170,180,184,189,174,183,175,172,178,181,185,186,190,167,166];
const ordered=displayPriority.map(id=>entries.find(x=>x.id===id));
const search=$('#query');
const ext=(key,text)=>'<a href="'+url(key)+'"'+(Number(key)?'':' target="_blank" rel="noopener noreferrer"')+'>'+text+'</a>';
function card(it){
  const {y,t,group,s,img,link,note}=it;
  const pi=media.findIndex(m=>m[0]===img);
  const linkText=Number(link)?'阅读访谈':({li:'领英相册',hk:'活动主页',ali:'设计周原文',tv:'第一财经节目',mc:'展览主页',sz:'社区记录',lawn:'活动记录'})[link];
  return '<details><summary><span class="date">'+y+'</span><span class="category">'+(note?'社区后续活动':group)+'</span><span class="rowtitle">'+t+'</span><span class="toggle" aria-hidden="true">+</span></summary><div class="detail"><div>'+(note?'<small>'+note+'</small>':'')+'<p>'+s+'</p><div class="rowlinks">'+(pi>=0?'<button data-photo="'+pi+'">查看图片</button>':'')+(link?ext(link,linkText):'')+(link==='tv'?ext('cctv','央视财经出镜记录'):'')+'</div></div></div></details>';
}
function radio(b){
  const n=blog.indexOf(b)+1;
  return '<a class="listrow" href="'+url(n)+'"><span class="date">第 '+n+' 期</span><span class="rowtitle">'+b.t+'</span><span class="category">'+b.s+'</span><span class="more">阅读全文</span></a>';
}
function render(){
  const a=mode==='archive',q=search.value.trim().toLowerCase();let data=(a?ordered:blog).filter(i=>{let hay=[i.t,i.s,i.original,i.y,i.group,i.note, a?'':('第'+(blog.indexOf(i)+1)+'期')].join(' ').toLowerCase();return (tag==='全部'||tag===i.group)&&hay.includes(q)});
  $('#list').innerHTML=data.length?data.slice(0,limit).map(a?card:radio).join(''):'<p style="padding:30px 0">没有匹配的记录。<button class="more" id="reset">清除筛选</button></p>';
  if($('#reset'))$('#reset').onclick=()=>selectMode(mode);
  $('#status').textContent='已显示 '+Math.min(limit,data.length)+' / '+data.length+(a?' 条记录':' 篇访谈');
  $('#more').hidden=data.length<=8;$('#more').textContent=limit===8?'显示全部':'收起列表';
  document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===tag)));
}
function selectMode(key) {
  mode=key;const a=mode==='archive';tag='全部';search.value='';limit=8;
  $('#archive h2').textContent=a?'商务活动与媒体曝光':'兜兜电台访谈集';
  $('#archive .brief').textContent=a?'收录 2022 至 2024 年的社区记录。2023 年 4 月后举办的活动单独标出。':'从游戏、电竞到音乐和数字艺术，精选 19 篇访谈回顾，附原版海报。栏目创办与运营统筹由李琙浩（Howard Li）负责。';
  document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===mode)));
  $('#filters').replaceChildren();
  if(!a){const wall=document.createElement('a');wall.href='radio/';wall.className='more';wall.textContent='浏览 19 张电台海报 →';$('#filters').append(wall)}
  if(a)categories.forEach(t=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>{tag=t;limit=8;render()};$('#filters').append(b)});
  render();
}
search.oninput=()=>{limit=8;render()};
$('#more').onclick=()=>{limit=limit===8?100:8;render();if(limit===8)$('#archive').scrollIntoView()};
function route(hash){
  const key=hash.slice(1);
  if(key==='radio'||key==='archive')selectMode(key);
  const dest=key==='radio'?'archive':key;
  if(['top','role','story','gallery','archive','figures'].includes(dest))document.getElementById(dest).scrollIntoView();
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{history.pushState(null,'','#'+b.dataset.tab);selectMode(b.dataset.tab)});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.pushState(null,'',a.hash);route(a.hash)}));
window.addEventListener('popstate',()=>route(location.hash||'#top'));
selectMode(location.hash==='#radio'?'radio':'archive');
if(location.hash)window.addEventListener('load',()=>route(location.hash));
