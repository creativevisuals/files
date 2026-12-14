/* Creative Visuals — Blogger theme functions v3
 * Compatibility-first cleanup, 2026-12-14.
 * Retains conditional feed widgets and legacy sidebar controls until migration.
 */
$(function(){
var intro=$(".full-height"),win=$(window),height=-1;
if(intro.length){
 function fitIntro(){var next=win.height();if(next!==height){height=next;intro.height(next)}}
 fitIntro();win.on("resize",fitIntro);
}
});
$(function(){function s(u,h,e,t){var a;(h.match("post-list")||h.match("related"))&&(a="",a="recent"==t?"/feeds/posts/default?alt=json-in-script&max-results="+e:"random"==t?"/feeds/posts/default?max-results="+e+"&start-index="+(Math.floor(Math.random()*e)+1)+"&alt=json-in-script":"/feeds/posts/default/-/"+t+"?alt=json-in-script&max-results="+e,$.ajax({url:a,type:"get",dataType:"jsonp",success:function(e){var t;h.match("post-list")?t='<ul class="custom-widget">':h.match("related")&&(t='<ul class="related-posts">');var a,s,i,e=e.feed.entry;if(null!=e){for(var l=0,n=e;l<n.length;l++){var r=function(e,t){for(var a=0;a<e[t].link.length;a++)if("alternate"==e[t].link[a].rel){var s=e[t].link[a].href;break}return s}(n,l),o='<a href="'+r+'">'+n[l].title.$t+"</a>",c=(m=c=d=i=void 0,d=(a=n)[s=l].title.$t,c=a[s].content.$t,m=$("<div>").html(c),"media$thumbnail"in a[s]?(i=(s=a[s].media$thumbnail.url).replace("/s72-c","/w680"),s.match("img.youtube.com")&&(i=s.replace("/default.","/hqdefault."))):i=-1<c.indexOf("<img")?m.find("img:first").attr("src"):noThumbnail,'<img class="post-thumb" alt="'+d+'" src="'+i+'"/>'),m=(m=void 0,d=(m=(d=n)[i=l].published.$t).substring(0,4),i=m.substring(5,7),m=m.substring(8,10),'<span class="post-date">'+(monthFormat[parseInt(i,10)-1]+" "+m+", "+d)+"</span>"),d="";h.match("post-list")?d+='<li class="item-'+l+'"><a class="post-image-link" href="'+r+'">'+c+'</a><div class="post-info"><h2 class="post-title">'+o+'</h2><div class="post-meta">'+m+"</div></div></div></li>":h.match("related")&&(d+='<li class="related-item item-'+l+'"><div class="post-image-wrap"><a class="post-image-link" href="'+r+'">'+c+'</a></div><h2 class="post-title">'+o+'</h2><div class="post-meta">'+m+"</div></li>"),t+=d}t+="</ul>"}else t='<ul class="no-posts">Error: No Posts Found <i class="fa fa-frown"/></ul>';u.html(t)}}))}$(".header-inner-footer .scroll-down").on("click",function(e){e.preventDefault();e=$($(this).attr("href")).offset().top;$("html, body").animate({scrollTop:e},1e3)}),$("#main-menu").each(function(){for(var e=$(this).find(".LinkList ul > li").children("a"),t=e.length,a=0;a<t;a++){var s,i=e.eq(a),l=i.text();"_"!==l.charAt(0)&&"_"===e.eq(a+1).text().charAt(0)&&(s=i.parent()).append('<ul class="sub-menu m-sub"/>'),"_"===l.charAt(0)&&(i.text(l.replace("_","")),i.parent().appendTo(s.children(".sub-menu")))}for(a=0;a<t;a++){var n,r=e.eq(a),o=r.text();"_"!==o.charAt(0)&&"_"===e.eq(a+1).text().charAt(0)&&(n=r.parent()).append('<ul class="sub-menu2 m-sub"/>'),"_"===o.charAt(0)&&(r.text(o.replace("_","")),r.parent().appendTo(n.children(".sub-menu2")))}$("#main-menu ul li ul").parent("li").addClass("has-sub"),$("#main-menu .widget").addClass("show-menu")}),$("#main-menu-nav").clone().attr("id","mobile-menu-nav").appendTo(".mobile-menu"),$(".mobile-menu .has-sub").append('<div class="submenu-toggle"/>'),$(".mobile-menu-toggle,.overlay").on("click",function(){$("body").toggleClass("nav-active"),$(".overlay").fadeToggle(170)}),$(".mobile-menu ul li.has-sub > a, .mobile-menu ul li .submenu-toggle").on("click",function(e){e.preventDefault();e=$(this).parent();e.hasClass("show")?e.removeClass("show").children(".m-sub").slideUp(170):e.addClass("show").children(".m-sub").slideDown(170)}),$(".Label a").attr("href",function(e,t){return t.replace(t,t+"?&max-results="+postPerPage)}),$(".avatar-image-container img").attr("src",function(e,t){return t=(t=t.replace("/s35-c/","/s45-c/")).replace("//img1.blogblog.com/img/blank.gif","https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQXg81eKT9Jy-AWjXlfD7ds9r9z9QW2u2MZAOSIq2ycN_DgO3NOUfXsDEkdezTNwGzLzbyjhtrC-FiZIwUYp4lj6R148LkUiSKMF1Ev5Tok_sVeuN698KfHp5HVDLQSMfKYCzy-0PZwjvz2/s55-r/avatar.png")}),$(".author-description a").each(function(){$(this).attr("target","_blank")}),$(".back-top").each(function(){
 var btn=$(this),visible=false;
 function update(){
  var next=window.scrollY>=100;
  if(next===visible)return;
  visible=next;
  btn.stop(true,true)[next?"fadeIn":"fadeOut"](250);
 }
 window.addEventListener("scroll",update,{passive:true});update();
 btn.on("click",function(){$("html, body").stop(true).animate({scrollTop:0},500)});
}),$(".post-body strike").each(function(){var e=$(this),t=e.text().trim();if(t==="full-width"){e.remove();return;}t==="left-sidebar"&&e.replaceWith("<style>.item #main-wrapper{float:right}.item #sidebar-wrapper{float:left}</style>"),t==="right-sidebar"&&e.replaceWith("<style>.item #main-wrapper{float:left}.item #sidebar-wrapper{float:right}</style>")}),$(".common-widget .widget-content").each(function(){var e=$(this),t=e.text().trim(),a=t.toLowerCase(),t=t.split("/");s(e,a,t[0],t[1])}),$(".related-ready").each(function(){var e=$(this),t=e.find(".related-tag").data("label");s(e,"related",3,t)})});

$(function(){
 var toggle=$(".mobile-menu-toggle"),menu=$(".mobile-menu");
 function sync(){
  var open=$("body").hasClass("nav-active");
  toggle.attr({"aria-expanded":String(open),"aria-label":open?"Close menu":"Menu"});
  menu.find("li.has-sub > a").each(function(){
   $(this).attr("aria-expanded",String($(this).parent().hasClass("show")));
  });
 }
 sync();
 $(".mobile-menu-toggle,.overlay,.mobile-menu li.has-sub > a,.mobile-menu .submenu-toggle").on("click",sync);
 $(document).on("keydown",function(e){
  if(e.key==="Escape"&&!e.isDefaultPrevented()&&$("body").hasClass("nav-active")){
   toggle.trigger("click").trigger("focus");
  }
 });
});
