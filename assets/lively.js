(function(){
var d=document,w=window,P=location.pathname,rm=w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches;
var skip=/^\/(portal|pay|games\/[^\/]+\/|courses\/[^\/]+\/learn)/.test(P)&&!/^\/pay\/?$/.test("");
function ready(f){d.readyState!=="loading"?f():d.addEventListener("DOMContentLoaded",f)}
ready(function(){
 try{
 /* scroll progress */
 var pb=d.createElement("div");pb.id="lv-prog";d.body.appendChild(pb);
 var tk=0;function pr(){tk=0;var h=d.documentElement.scrollHeight-w.innerHeight;pb.style.transform="scaleX("+(h>0?Math.min(1,w.scrollY/h):0)+")";
  if(pill){pill.classList.toggle("lv-show",w.scrollY>520&&w.scrollY<h-700)}}
 w.addEventListener("scroll",function(){if(!tk)tk=w.requestAnimationFrame(pr)},{passive:true});
 /* hero ambience */
 d.querySelectorAll('[class*="hero"]:not(.hx):not(.cs-hero-fx)').forEach(function(s,n){
  if(n>1||s.querySelector(".lv-fx")||s.offsetHeight<180||s.closest("header,nav"))return;
  var f=d.createElement("div");f.className="lv-fx";f.setAttribute("aria-hidden","true");
  var h="<i></i><i></i><i></i>";for(var k=0;k<7;k++)h+='<b style="left:'+(6+Math.random()*88).toFixed(0)+'%;top:'+(8+Math.random()*80).toFixed(0)+'%;animation-delay:'+(Math.random()*3.4).toFixed(1)+'s"></b>';
  f.innerHTML=h;var cs=w.getComputedStyle(s);if(cs.position==="static")s.style.position="relative";
  s.classList.add("lv-host");s.insertBefore(f,s.firstChild)});
 /* reveal on scroll */
 if(!rm&&!skip&&"IntersectionObserver"in w){
  var sel='section :is(h2,.lead,[class*="card"],[class*="tile"],figure,details,table,blockquote,.cs-how li,.cs-gal figure,.faq-item,.price,.pricing-card)';
  var all=[].slice.call(d.querySelectorAll(sel)).filter(function(e){return !e.closest("header,nav,footer,.lv-fx,.hx,.cs-hero-fx")&&!e.parentElement.closest(sel)&&e.getBoundingClientRect().top>w.innerHeight*.92});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("lv-on");io.unobserve(x.target);setTimeout(function(){x.target.classList.remove("lv-rv","lv-on");x.target.style.transitionDelay=""},1400)}})},{rootMargin:"0px 0px -8% 0px",threshold:.06});
  all.forEach(function(e){var i=[].indexOf.call(e.parentElement.children,e);e.style.setProperty("--lvi",Math.min(i,5));e.classList.add("lv-rv");io.observe(e)});
  setTimeout(function(){d.querySelectorAll(".lv-rv:not(.lv-on)").forEach(function(e){if(e.getBoundingClientRect().top<w.innerHeight)e.classList.add("lv-on")})},2500)}
 /* floating free class pill */
 var pill=null;
 if(!skip&&!/^\/(pay|contact|privacy|terms|refund|games\/|education\/sat-practice\/set)/.test(P)){
  pill=d.createElement("a");pill.id="lv-pill";pill.href="/education/#book-demo";pill.innerHTML='<span>\ud83d\udc4b</span>Book a free class';pill.setAttribute("aria-label","Book a free 30-minute class");d.body.appendChild(pill)}
 pr();
 }catch(e){}
});
})();
