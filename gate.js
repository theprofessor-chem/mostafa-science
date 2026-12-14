/* مستر مصطفى — بوابة الدخول (نسخة معاينة)
   الصفحات المحمية بتحمّل الملف ده في الـhead. مفيش جلسة = تحويل على login.html.
   الجلسة هنا محلية (localStorage) لأن حسابات Supabase بتتظبط بعد موافقة مستر مصطفى. */
(function(){
  var KEY = 'mm_session';
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
  var s = read();
  var here = (location.pathname.split('/').pop() || 'index.html') + location.search;
  if(!s){ location.replace('login.html?next=' + encodeURIComponent(here)); return; }
  window.MM_SESSION = s;

  function chip(){
    var bar = document.querySelector('header.top .wrap');
    if(!bar || document.getElementById('mm-user')) return;
    var d = document.createElement('div');
    d.className = 'pb-user'; d.id = 'mm-user';
    var initial = String(s.name || s.username || '؟').trim().charAt(0);
    var av = document.createElement('span'); av.className='av'; av.textContent = initial;
    var nm = document.createElement('span'); nm.className='nm'; nm.textContent = s.name || s.username;
    var out = document.createElement('button');
    out.type='button'; out.className='pb-out'; out.textContent='خروج';
    out.onclick = function(){ try{ localStorage.removeItem(KEY); }catch(e){} location.replace('login.html'); };
    d.appendChild(av); d.appendChild(nm); d.appendChild(out);
    bar.appendChild(d);
  }
  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', chip); } else { chip(); }
})();
