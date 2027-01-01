(function(){
/* GIF w literach: intro/intro.gif */
var shots=['intro/intro.gif'];
var NS='http://www.w3.org/2000/svg';
document.querySelectorAll('h1 svg').forEach(function(svg,n){
  var box=svg.viewBox.baseVal,clip=document.createElementNS(NS,'clipPath');clip.id='letters'+n;
  svg.querySelectorAll('path').forEach(function(p){clip.appendChild(p.cloneNode())});
  var g=document.createElementNS(NS,'g'),img=document.createElementNS(NS,'image');
  g.setAttribute('class','frames');g.setAttribute('clip-path','url(#letters'+n+')');
  [['x',-60],['y',-60],['width',box.width+120],['height',box.height+120],['preserveAspectRatio','xMidYMid slice'],['href',shots[0]]].forEach(function(a){img.setAttribute(a[0],a[1])});
  g.appendChild(img);svg.appendChild(clip);svg.appendChild(g);
});
var test=new Image();test.onerror=function(){document.querySelectorAll('.frames').forEach(function(g){g.remove()})};test.src=shots[0];
var h=document.querySelector('h1');if(!h)return;var imgs=h.querySelectorAll('.frames image'),i=0,t;
function next(){if(!shots.length)return;if(shots.length<2)return;i=(i+1)%shots.length;imgs.forEach(function(m){m.setAttribute('href',shots[i])})}
h.addEventListener('pointerenter',function(){clearInterval(t);next();t=setInterval(next,matchMedia('(prefers-reduced-motion: reduce)').matches?1500:400)});
h.addEventListener('pointerleave',function(){clearInterval(t)});
h.addEventListener('pointermove',function(e){var x=(e.clientX/innerWidth-.5)*-80,y=(e.clientY/innerHeight-.5)*-80;imgs.forEach(function(m){m.style.transform='translate('+x+'px,'+y+'px)'})});
})();
function fit(){document.querySelectorAll('.fit').forEach(function(t){var s=t.firstElementChild;if(!t.clientWidth)return;t.style.fontSize='100px';t.style.fontSize=100*t.clientWidth/s.getBoundingClientRect().width+'px'})}
addEventListener('hashchange',function(){fit();scrollTo(0,0)});addEventListener('resize',fit);addEventListener('load',fit);document.fonts.ready.then(fit);
document.querySelectorAll('nav a,footer a:not(.ic),.links a,.copy>div:not(.links) a').forEach(function(a){var s=document.createElement('span');s.className='roll';s.textContent=a.textContent;a.textContent='';a.appendChild(s)});
/* po zmianie podstrony link pod kursorem nie roluje się drugi raz */
var pt=null;
addEventListener('click',function(e){if(e.target.closest('a'))pt=[e.clientX,e.clientY]});
addEventListener('hashchange',function(){if(!pt)return;var el=document.elementFromPoint(pt[0],pt[1]),a=el&&el.closest('a');pt=null;if(!a)return;a.classList.add('noroll');a.addEventListener('pointerleave',function(){a.classList.remove('noroll')},{once:true})});
addEventListener('hashchange',function(){document.documentElement.classList.add('seen')});
if(document.body.classList.contains('page'))try{sessionStorage.seen=1}catch(e){}
/* (soon) nad kursorem przy Work */
(function(){
var tip=document.createElement('div'),t;tip.className='tip';tip.textContent='(soon)';tip.hidden=true;document.body.appendChild(tip);
function at(e){tip.style.left=e.clientX+'px';tip.style.top=(e.clientY-12)+'px';tip.hidden=false;clearTimeout(t)}
function off(){tip.hidden=true}
document.querySelectorAll('nav span[aria-disabled]').forEach(function(s){
  s.addEventListener('pointerenter',at);s.addEventListener('pointermove',at);
  s.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')off();else t=setTimeout(off,1200)});
});
addEventListener('hashchange',off);
})();
document.querySelectorAll('[data-base]').forEach(function(el){
  var v=el.tagName==='VIDEO',ex=v?['.mp4']:['.gif','.jpg'],b=el.dataset.base;el.hidden=true;
  el[v?'onloadeddata':'onload']=function(){el.hidden=false};
  el.onerror=function(){if(ex.length)el.src=b+ex.shift()};el.onerror();
});
/* link pod kursorem nie roluje się drugi raz po przejściu */
addEventListener('click',function(e){if(e.target.closest('a'))try{sessionStorage.pt=e.clientX+','+e.clientY}catch(x){}});
try{var q=sessionStorage.pt;delete sessionStorage.pt;if(q){q=q.split(',');var el=document.elementFromPoint(+q[0],+q[1]),l=el&&el.closest('a');if(l){l.classList.add('noroll');l.addEventListener('pointerleave',function(){l.classList.remove('noroll')},{once:true})}}}catch(x){}
(function(){
var a=document.querySelector('.award');if(!a)return;
function shut(){a.classList.remove('open');a.blur()}
a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')a.classList.add('open')});
a.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')shut()});
document.addEventListener('pointerup',function(e){if(e.pointerType==='mouse')return;if(a.contains(e.target)&&!a.classList.contains('open'))a.classList.add('open');else shut()});
})();

function fixEnglishOrphans(root = document.body) {
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement;

        if (
          !parent ||
          parent.closest(
            "script, style, textarea, input, select, code, pre, [contenteditable]"
          )
        ) {
          return NodeFilter.FILTER_REJECT;
        }

        return node.nodeValue.trim()
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    }
  );

  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const node of textNodes) {
    node.nodeValue = node.nodeValue.replace(
      /(^|\s)(a|I|am|an|as|at|for|be|by|do|go|he|if|in|is|it|me|my|pm|5|no|of|on|or|so|to|up|us|we)\s+(?=\S)/g,
      "$1$2\u00A0"
    );
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => fixEnglishOrphans());
} else {
  fixEnglishOrphans();
}
