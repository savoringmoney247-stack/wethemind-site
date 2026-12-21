/* Ads readiness: keeps campaign tags (utm_*, gclid, fbclid...) for 30 days, reports them to GA4,
   adds them to WhatsApp booking messages, and loads Google Ads / Meta pixels only when IDs are set below. */
(function(){
var CFG={googleAds:"",metaPixel:"",tiktokPixel:""}; /* paste IDs here, e.g. googleAds:"AW-1234567890", metaPixel:"1234567890" */
var K=["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid","ttclid","msclkid"],no=!1;
try{no="no"===localStorage.getItem("wtm_consent")}catch(_){}
var q={},u=new URLSearchParams(location.search),got=!1;K.forEach(function(k){var v=u.get(k);if(v){q[k]=v.slice(0,80);got=!0}});
try{if(got){q._t=Date.now();localStorage.setItem("wtm_attr",JSON.stringify(q))}else{var s=JSON.parse(localStorage.getItem("wtm_attr")||"null");if(s&&Date.now()-s._t<2592e6)q=s;else q={}}}catch(_){}
var has=Object.keys(q).some(function(k){return k[0]!=="_"});
function load(src,cb){var s=document.createElement("script");s.async=!0;s.src=src;s.onload=cb||null;document.head.appendChild(s)}
if(!no){
 if(CFG.googleAds){window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};if(!document.querySelector('script[src*="googletagmanager.com/gtag/js"]'))load("https://www.googletagmanager.com/gtag/js?id="+CFG.googleAds);gtag("js",new Date);gtag("config",CFG.googleAds)}
 if(CFG.metaPixel&&!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",CFG.metaPixel);fbq("track","PageView")}
 if(has&&window.gtag){try{gtag("event","campaign_landing",q)}catch(_){}}
}
/* tag outgoing WhatsApp booking links so each enquiry shows its source */
if(has){var tag=" [src: "+(q.utm_source||"ad")+(q.utm_campaign?"/"+q.utm_campaign:"")+"]";
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(!a||a.dataset.tg)return;try{var h=new URL(a.href);var t=h.searchParams.get("text");if(t){h.searchParams.set("text",t+tag);a.href=h.toString();a.dataset.tg=1}}catch(_){}},!0)}
/* count free-class and booking clicks as ad conversions when pixels exist */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="book-demo"],a[href*="wa.me/"],a#lv-pill');if(!a||no)return;try{if(window.fbq)fbq("track","Lead");if(window.gtag&&CFG.googleAds)gtag("event","conversion_event_contact",{})}catch(_){}},!0);
})();
