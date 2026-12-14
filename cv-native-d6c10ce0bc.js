/* Creative Visuals 3D3 – deferred, standalone */
(() => {
'use strict';
const one=(s,root=document)=>root.querySelector(s);
const each=(s,fn,root=document)=>root.querySelectorAll(s).forEach(fn);
const make=(tag,cls,text)=>{
 const el=document.createElement(tag);
 if(cls)el.className=cls;
 if(text!=null)el.textContent=text;
 return el;
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const intro=one('.full-height');
if(intro){
 let last;
 const fit=()=>{
  const h=document.documentElement.clientHeight;
  if(h!==last)intro.style.height=(last=h)+'px';
 };
 fit();window.addEventListener('resize',fit);
}
const menu=one('#main-menu-nav'), mobile=one('.mobile-menu'), toggle=one('.mobile-menu-toggle'), overlay=one('.overlay');
function reveal(el,on,ms,slide=false){
 el.getAnimations().filter(a=>a.id==='cvToggle').forEach(a=>a.cancel());
 el.style.display=on?'block':'none';
 if(reduced.matches)return;
 el.style.display='block';
 const frames=slide?[{height:'0px',overflow:'hidden'},{height:el.scrollHeight+'px',overflow:'hidden'}]:[{opacity:0},{opacity:1}];
 const anim=el.animate(on?frames:frames.reverse(),{duration:ms,easing:'ease-in-out',id:'cvToggle'});
 anim.onfinish=()=>{if(!on)el.style.display='none'};
}
if(menu){
 const parents=[];
 for(const li of Array.from(menu.children)){
  const a=one(':scope > a',li);
  if(!a)continue;
  const depth=a.textContent.match(/^_{0,2}/)[0].length;
  const parent=parents[depth-1];
  if(parent){
   a.textContent=a.textContent.slice(depth);
   let ul=one(':scope > ul',parent);
   if(!ul){
    ul=make('ul',depth===1?'sub-menu m-sub':'sub-menu2 m-sub');
    parent.append(ul);
   }
   parent.classList.add('has-sub');ul.append(li);
  }
  parents.length=depth;parents.push(li);
 }
 each('#main-menu .widget',el=>el.classList.add('show-menu'));
 if(mobile&&toggle&&overlay){
  const copy=menu.cloneNode(true);
  copy.id='mobile-menu-nav';mobile.append(copy);
  each('li.has-sub',(li,i)=>{
   const a=one(':scope > a',li),ul=one(':scope > .m-sub',li);
   if(!a||!ul)return;
   ul.id='cv-sub-'+i;
   a.setAttribute('aria-controls',ul.id);a.setAttribute('aria-expanded','false');
   const extra=make('div','submenu-toggle');extra.setAttribute('aria-hidden','true');li.append(extra);
   function flip(e){
    e.preventDefault();
    const on=li.classList.toggle('show');
    a.setAttribute('aria-expanded',String(on));reveal(ul,on,170,true);
   }
   a.addEventListener('click',flip);extra.addEventListener('click',flip);
   a.addEventListener('keydown',e=>{if(e.key===' ')flip(e)});
  },copy);
  function open(on){
   document.body.classList.toggle('nav-active',on);
   toggle.setAttribute('aria-expanded',String(on));toggle.setAttribute('aria-label',on?'Close menu':'Menu');
   reveal(overlay,on,170);
  }
  toggle.addEventListener('click',()=>open(!document.body.classList.contains('nav-active')));
  overlay.addEventListener('click',()=>open(false));
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!e.defaultPrevented&&document.body.classList.contains('nav-active')){
    open(false);toggle.focus();
   }
  });
 }
}
function go(y){window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'})}
each('.header-inner-footer .scroll-down',a=>a.addEventListener('click',e=>{
 const target=document.getElementById(a.hash.slice(1));
 if(target){e.preventDefault();go(target.getBoundingClientRect().top+scrollY)}
}));
const topButton=one('.back-top');
if(topButton){
 let shown=false;
 function update(){
  const next=scrollY>=100;
  if(next!==shown)reveal(topButton,shown=next,250);
 }
 window.addEventListener('scroll',update,{passive:true});update();
 topButton.addEventListener('click',()=>go(0));
}
each('.intro-snippet[data-text]',el=>{
 const words=el.dataset.text.split(',').filter(s=>s.trim());
 if(!words.length)return;
 if(reduced.matches){el.textContent=words[0];return}
 const cursor=make('span','typed-cursor','|');cursor.setAttribute('aria-hidden','true');el.after(cursor);
 let i=0,n=0,back=false;
 function tick(){
  const word=words[i];
  n+=back?-1:1;
  el.textContent=word.slice(0,n);
  if(n===word.length){back=true;setTimeout(tick,1500);return}
  if(!n){back=false;i=(i+1)%words.length}
  setTimeout(tick,(back?0:50)+Math.random()*70);
 }
 tick();
});
each('.post-body strike',el=>{
 const v=el.textContent.trim();
 if(v==='full-width')el.remove();
 if(v==='left-sidebar'||v==='right-sidebar'){
  const left=v==='left-sidebar';
  el.replaceWith(make('style','','.item #main-wrapper{float:'+(left?'right':'left')+'}.item #sidebar-wrapper{float:'+(left?'left':'right')+'}'));
 }
});
each('.Label a[href]',a=>{if(typeof postPerPage!=='undefined'){const u=new URL(a.href);u.searchParams.set('max-results',postPerPage);a.href=u.href}});
each('.author-description a',a=>a.target='_blank');
each('.avatar-image-container img[src]',img=>img.src=img.src.replace('/s35-c/','/s45-c/').replace('//img1.blogblog.com/img/blank.gif','https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQXg81eKT9Jy-AWjXlfD7ds9r9z9QW2u2MZAOSIq2ycN_DgO3NOUfXsDEkdezTNwGzLzbyjhtrC-FiZIwUYp4lj6R148LkUiSKMF1Ev5Tok_sVeuN698KfHp5HVDLQSMfKYCzy-0PZwjvz2/s55-r/avatar.png'));
async function feed(box,label,count,related){
 const list=make('ul',related?'related-posts':'custom-widget');
 try{
  const path=['recent','random'].includes(label)?'':'/-/'+encodeURIComponent(label);
  const url=new URL('/feeds/posts/default'+path,location.origin);
  url.searchParams.set('alt','json');url.searchParams.set('max-results',count);
  if(label==='random')url.searchParams.set('start-index',1+Math.floor(Math.random()*count));
  const result=await fetch(url);
  if(!result.ok)throw Error('Feed unavailable');
  const data=await result.json();
  for(const entry of data.feed.entry||[]){
   const link=entry.link.find(l=>l.rel==='alternate')?.href;
   if(!link||!/^https?:\/\//i.test(link))continue;
   const title=entry.title.$t, li=make('li',(related?'related-item ':'')+'item-'+list.children.length);
   const img=make('img','post-thumb');img.alt=title;
   let src=entry.media$thumbnail?.url;
   if(!src){
    const t=make('template');t.innerHTML=entry.content?.$t||'';
    src=one('img',t.content)?.getAttribute('src')||window.noThumbnail;
   }
   if(src)img.src=src.replace('/s72-c','/w680').replace('/default.','/hqdefault.');
   const pic=make('a','post-image-link'),a=make('a','',title);
   pic.href=a.href=link;pic.append(img);
   const info=related?li:make('div','post-info'),wrap=related?make('div','post-image-wrap'):li;
   if(related)li.append(wrap);
   wrap.append(pic);
   const h=make('h2','post-title'),meta=make('div','post-meta');
   h.append(a);
   const [y,m,d]=entry.published.$t.slice(0,10).split('-');
   meta.append(make('span','post-date',(window.monthFormat?.[+m-1]||m)+' '+d+', '+y));
   info.append(h,meta);if(!related)li.append(info);list.append(li);
  }
  box.replaceChildren(list.children.length?list:make('ul','no-posts','Error: No Posts Found'));
 }catch(err){console.warn('Creative Visuals feed',err)}
}
each('.common-widget .widget-content',box=>{
 const text=box.textContent.trim();
 const [count,label]=text.split('/');
 if(/post-list/i.test(text)&&label)feed(box,label,parseInt(count,10)||3,false);
});
each('.related-ready',box=>{const label=one('.related-tag',box)?.dataset.label;if(label)feed(box,label,3,true)});
})();
