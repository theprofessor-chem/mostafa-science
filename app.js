(function(){
  var C=window.MM_CONFIG; if(!C) return;
  function put(k,v){ if(!v) return; Array.prototype.forEach.call(document.querySelectorAll('[data-cfg="'+k+'"]'),function(el){el.textContent=v}); }
  function ready(){
    put('brand',C.brand); put('teacher',C.teacher); put('sub',C.sub); put('tag',C.tag); put('stage',C.stage);
    if(C.brand){ document.title=document.title.replace(/مستر مصطفى/g,C.brand); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready); else ready();
})();
/* مستر مصطفى — shell renderer (preview build)
   Reads window.PROF from data.js and fills the shell pages. Single track:
   علوم · أولى إعدادي · منهج عربي. */
(function(){
  var D=window.PROF||{};
  var $=function(i){return document.getElementById(i)};
  function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
  function num(n){return String(n)}
  function fmtDate(d){var p=String(d).split('-');var m=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return num(+p[2])+' '+m[+p[1]-1]+' '+num(p[0])}

  var ICONS={
    videos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
    notes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>',
    homework:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
    exams:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6M10 4v6l-5 9a1.5 1.5 0 0 0 1.3 2.2h11.4A1.5 1.5 0 0 0 19 19l-5-9V4"/></svg>',
    reports:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
    folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
  };
  var NAMES={videos:'فيديوهات',notes:'مذكرات وملخصات',homework:'واجبات',exams:'امتحانات',reports:'نتائج وتقارير'};

  function items(s,c){return (D[s]||[]).filter(function(x){return x.chapter===c})}
  function count(s,c){var n=items(s,c).length;return n===0?'لا توجد عناصر بعد':(n===1?'عنصر واحد':num(n)+' عناصر')}
  function empty(){return '<div class="empty">لا يوجد محتوى هنا بعد. المحتوى الحقيقي بيتضاف أول ما يوصل من مستر مصطفى.</div>'}
  function btn(url,on){
    if(url)return '<a class="btn" href="'+esc(url)+'"'+(/^https?:/.test(url)?' target="_blank" rel="noopener"':'')+'>'+on+'</a>';
    return '<span class="btn off">قريبًا</span>';
  }
  function note(x){return x?'<p class="note">'+esc(x)+'</p>':''}
  function head(s,x){
    return '<div class="item-h"><span class="iic">'+(ICONS[s]||ICONS.folder)+'</span><div class="ib"><h3 dir="auto">'+esc(x.title)+'</h3><div class="meta">'+lvl(x.level)+(x.topic?'<span class="en pill grey">'+esc(x.topic)+'</span>':'')+'</div></div></div>';
  }
  function lvl(l){return l?'<span class="pill gold">'+esc(l)+'</span>':''}
  var R={
    videos:function(x){
      var media=x.youtube?'<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(x.youtube)+'" title="'+esc(x.title)+'" allowfullscreen loading="lazy"></iframe></div>':'<div class="ph"><span>الفيديو قريبًا</span></div>';
      return '<article class="item">'+media+head('videos',x)+note(x.note)+'</article>'},
    notes:function(x){return '<article class="item">'+head('notes',x)+note(x.note)+'<div class="item-a">'+btn(x.link,'فتح الملف')+'</div></article>'},
    homework:function(x){return '<article class="item">'+head('homework',x)+(x.due?'<div class="meta"><span class="pill">موعد التسليم: '+fmtDate(x.due)+'</span></div>':'')+note(x.note)+'<div class="item-a">'+btn(x.link,'فتح الواجب')+'</div></article>'},
    exams:function(x){return '<article class="item">'+head('exams',x)+note(x.note)+'<div class="item-a">'+btn(x.url,'ابدأ الامتحان')+'</div></article>'},
    reports:function(x){return '<article class="item">'+head('reports',x)+(x.date?'<div class="meta"><span class="pill">'+fmtDate(x.date)+'</span></div>':'')+note(x.note)+'<div class="item-a">'+btn(x.link,'فتح التقرير')+'</div></article>'}
  };

  /* section page: unit folders */
  var f=$('folders');
  if(f){
    var s=f.getAttribute('data-section');
    f.innerHTML=(D.chapters||[]).map(function(c,i){
      return '<a class="card folder" href="chapter.html?s='+s+'&c='+encodeURIComponent(c.id)+'"><span class="fnum">'+num(i+1)+'</span><div class="body"><h3>'+esc(c.title)+'</h3><p>'+count(s,c.id)+'</p></div><span class="go">‹</span></a>';
    }).join('');
  }

  /* chapter page: items */
  var ce=$('chapter');
  if(ce){
    var q=new URLSearchParams(location.search),s2=q.get('s'),id=q.get('c');
    var c=(D.chapters||[]).filter(function(x){return x.id===id})[0];
    if(!c||!R[s2]){ce.innerHTML=empty()}
    else{
      var tt=$('ch-title'),ss=$('ch-sec');
      if(tt)tt.textContent=c.title;
      if(ss)ss.textContent=NAMES[s2]+' · أولى إعدادي · الترم الأول';
      document.title=c.title+' | '+NAMES[s2]+' | مستر مصطفى';
      var bk=$('ch-back');if(bk){bk.setAttribute('href',s2+'.html');bk.textContent='← كل الوحدات'}
      var list=items(s2,id);
      ce.innerHTML=list.length?list.map(R[s2]).join(''):empty();
      var a=document.querySelector('nav a[href="'+s2+'.html"]');if(a)a.classList.add('on');
    }
  }
})();
