(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
  var KEY='koch_consent',DAYS=180;
  function getC(){var m=document.cookie.match(new RegExp('(?:^|; )'+KEY+'=([^;]*)'));if(m){try{return JSON.parse(decodeURIComponent(m[1]))}catch(e){}}try{var v=localStorage.getItem(KEY);if(v)return JSON.parse(v)}catch(e){}return null}
  function setC(o){var s=JSON.stringify(o);try{document.cookie=KEY+'='+encodeURIComponent(s)+';max-age='+DAYS*86400+';path=/;SameSite=Lax'+(location.protocol==='https:'?';Secure':'')}catch(e){}try{localStorage.setItem(KEY,s)}catch(e){}}
  var cc=$('#cc'),stat=$('#ccstat'),mkt=$('#ccmkt');
  function apply(c){document.documentElement.dataset.consentStat=c.stat?'1':'0';document.documentElement.dataset.consentMkt=c.mkt?'1':'0';window.dispatchEvent(new CustomEvent('consent',{detail:c}))}
  function save(c){c.t=Date.now();setC(c);apply(c);cc.classList.remove('show');document.body.classList.remove('ccopen')}
  var cur=getC();
  if(cur){apply(cur);stat.checked=!!cur.stat;mkt.checked=!!cur.mkt}else setTimeout(function(){cc.classList.add('show');document.body.classList.add('ccopen')},900);
  $('#ccall').onclick=function(){save({nec:1,stat:1,mkt:1})};
  $('#ccnec').onclick=function(){save({nec:1,stat:0,mkt:0})};
  $('#ccmore').onclick=function(){var set=$('#ccset'),open=set.classList.toggle('open');this.setAttribute('aria-expanded',open);this.textContent=open?'Mentés':'Beállítások';if(!open)save({nec:1,stat:stat.checked,mkt:mkt.checked})};
  $('#ccopen').onclick=function(){var c=getC()||{};stat.checked=!!c.stat;mkt.checked=!!c.mkt;$('#ccset').classList.add('open');$('#ccmore').textContent='Mentés';$('#ccmore').setAttribute('aria-expanded','true');cc.classList.add('show');document.body.classList.add('ccopen')};
  var hd=$('#top');function sc(){hd.classList.toggle('scrolled',scrollY>30)}addEventListener('scroll',sc,{passive:true});sc();
  var bg=$('#burger'),mn=$('#menu');bg.onclick=function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
  $$('#menu a').forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
  var els=$$('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
})();
