/* The menu's tools: random page, saved pages, recently read. Settings are wired by settings.js in the head.
   First: a page drawn before the reader arrives holds its animations until shown; speed.js is fetched after load. */
(function(){if(document.prerendering){var h=document.createElement('style');h.textContent='*,*::before,*::after{animation-play-state:paused!important}';document.head.appendChild(h);
document.addEventListener('prerenderingchange',function(){h.remove();var L=window.L52;if(!L)return;['theme','text','notes','contrast'].forEach(function(k){L.prefs[k]=L.get(k,L.prefs[k]);});L.apply();},{once:true});}
addEventListener('load',function(){var s=document.createElement('script');s.src='/site/speed.js';document.head.appendChild(s);});})();
(function(){var L=window.L52;if(!L)return;var menu=document.querySelector('.menu .mx');if(!menu)return;
var HERE={t:(document.title||'').replace(/\s+\u2014\s+Logos52$/,''),u:location.pathname},PAGES=[],asked=null;
function pages(){if(!asked)asked=fetch('/site/pages.json').then(function(r){return r.ok?r.json():[];}).then(function(d){PAGES=d||[];}).catch(function(){});return asked;}
function read(k){try{return JSON.parse(L.get(k,'[]'))||[];}catch(e){return [];}}
function write(k,v){L.set(k,JSON.stringify(v));}
function same(a,b){return a.u===b.u&&a.t===b.t;}
var saveBtn=menu.querySelector('[data-act="save"]');
function draw(){
var saved=read('saved'),recent=read('recent').filter(function(p){return !same(p,HERE);});
[['saved',saved],['recent',recent]].forEach(function(x){var box=menu.querySelector('[data-box="'+x[0]+'"]'),ul=menu.querySelector('[data-list="'+x[0]+'"]');
box.hidden=!x[1].length;ul.textContent='';
x[1].forEach(function(p){var li=document.createElement('li'),a=document.createElement('a');a.href=p.u;a.textContent=p.t;li.appendChild(a);
if(x[0]==='saved'){var b=document.createElement('button');b.type='button';b.textContent='Remove';b.setAttribute('aria-label','Remove '+p.t+' from saved pages');
b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();write('saved',read('saved').filter(function(q){return !same(q,p);}));draw();});li.appendChild(b);}
ul.appendChild(li);});});
var n=menu.querySelector('[data-count="saved"]');if(n)n.textContent=saved.length?String(saved.length):'';
var on=saved.some(function(p){return same(p,HERE);});saveBtn.setAttribute('aria-pressed',String(on));saveBtn.textContent=on?'Saved. Remove this page':'Save this page';}
function visit(p){var r=read('recent').filter(function(q){return !same(q,p);});r.unshift(p);write('recent',r.slice(0,6));}
if(document.prerendering)document.addEventListener('prerenderingchange',function(){visit(HERE);draw();},{once:true});else visit(HERE);
saveBtn.addEventListener('click',function(){var s=read('saved'),on=s.some(function(p){return same(p,HERE);});
write('saved',on?s.filter(function(p){return !same(p,HERE);}):[HERE].concat(s));draw();if(!on){var b=menu.querySelector('[data-box="saved"]');b.open=true;}});
function pick(){var pool=PAGES.filter(function(p){return p.u!==HERE.u;});return pool.length?pool[Math.floor(Math.random()*pool.length)]:null;}
menu.querySelector('[data-act="random"]').addEventListener('click',function(e){var p=pick();if(p){this.setAttribute('href',p.u);return;}
e.preventDefault();pages().then(function(){var q=pick();if(q)location.href=q.u;});});
var det=document.querySelector('details.menu');if(det){det.addEventListener('toggle',function(){if(det.open)pages();});if(det.open)pages();}
draw();})();
