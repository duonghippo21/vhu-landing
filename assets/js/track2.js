/* GA4 + sự kiện cho các trang con (trang chủ có bản inline riêng) */
window.dataLayer=window.dataLayer||[];
(function(){var GA4_ID='G-BYRH6X4XJF';
try{var q=location.search.match(/[?&]noga=([01])/);if(q){if(q[1]==='1')localStorage.setItem('mh_noga','1');else localStorage.removeItem('mh_noga');}if(localStorage.getItem('mh_noga')==='1'){window.gtag=function(){};window.track=function(){};return;}}catch(e){}
window.gtag=function(){dataLayer.push(arguments);};
window.track=function(ev,p){gtag('event',ev,p||{});};
gtag('js',new Date());gtag('config',GA4_ID);
var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtag/js?id='+GA4_ID;document.head.appendChild(j);
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'',ev=null;
  if(/zalo\.me/.test(h))ev='click_zalo';else if(/m\.me\//.test(h))ev='click_messenger';else if(/^tel:/.test(h))ev='click_call';
  else if(a.hasAttribute('data-doc'))ev='download_doc';
  if(!ev)return;
  track(ev,{link_location:a.getAttribute('data-loc')||location.pathname,link_url:h,doc:a.getAttribute('data-doc')||undefined});
},true);
if(location.hostname==='vhu-landing.vercel.app')location.replace('https://vhu.trungtamminihippo.edu.vn'+location.pathname+location.search+location.hash);
})();
