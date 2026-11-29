(function(){var D=document.documentElement,SITE=true,mem={};
function get(k,d){if(SITE){try{var v=localStorage.getItem('logos52-'+k);if(v)return v;}catch(e){}}return mem[k]||d;}
function set(k,v){mem[k]=v;if(SITE){try{localStorage.setItem('logos52-'+k,v);}catch(e){}}}
var mq=window.matchMedia('(prefers-color-scheme: dark)'),mc=window.matchMedia('(prefers-contrast: more)');
var P={theme:get('theme','auto'),text:get('text','m'),notes:get('notes','on'),contrast:get('contrast','auto')};
function shown(k){return k==='contrast'&&P.contrast==='auto'?(mc.matches?'more':'std'):P[k];}
function apply(){D.setAttribute('data-theme',P.theme==='auto'?(mq.matches?'dark':'light'):P.theme);D.setAttribute('data-text',P.text);D.setAttribute('data-notes',P.notes);D.setAttribute('data-contrast',shown('contrast'));
['theme','text','notes','contrast'].forEach(function(k){document.querySelectorAll('[data-'+k+'-set]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-'+k+'-set')===shown(k)));});});}
apply();[mq,mc].forEach(function(m){m.addEventListener&&m.addEventListener('change',apply);});
/* Keep the reader's place when a setting re-wraps the page: the first block that starts inside the window stays where it is.
   The same block is kept through a run of changes, until the reader scrolls, so switching back returns to the same spot. */
var H=null;function hold(fn){var a=null,t=0,y=window.pageYOffset,B=document.body;
if(H&&Math.abs(y-H.y)<2&&document.documentElement.contains(H.a)){a=H.a;t=H.t;}
else if(y>0){var k=document.querySelectorAll('.essay-body > *');for(var i=0;i<k.length;i++){if(k[i].tagName==='ASIDE')continue;var r=k[i].getBoundingClientRect();if(!r.height)continue;if(r.top>=54){if(r.top<window.innerHeight||!a){a=k[i];t=r.top;}break;}a=k[i];t=r.top;}}
if(a)B.style.overflowAnchor='none';fn();H=null;
if(a){var d=a.getBoundingClientRect().top-t;if(Math.abs(d)>1)window.scrollBy(0,d);H={a:a,t:t,y:window.pageYOffset};requestAnimationFrame(function(){requestAnimationFrame(function(){B.style.overflowAnchor='';});});}}
window.L52={get:get,set:set,prefs:P,apply:apply,site:SITE};
document.addEventListener('DOMContentLoaded',function(){apply();['theme','text','notes','contrast'].forEach(function(k){document.querySelectorAll('[data-'+k+'-set]').forEach(function(b){b.addEventListener('click',function(){hold(function(){P[k]=b.getAttribute('data-'+k+'-set');set(k,P[k]);apply();window.dispatchEvent(new Event('resize'));});});});});});})();
