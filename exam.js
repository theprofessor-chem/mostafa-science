/* مستر مصطفى — محرك الواجب/الامتحان (نسخة معاينة)
   بيقرا window.EXAM = {kind, title, minutes, questions:[{q, options:[], answer}]}
   تصحيح فوري + حفظ النتيجة محليًا عشان تظهر في لوحة الأستاذ. */
(function(){
  var E = window.EXAM || {questions:[]};
  var qs = E.questions || [];
  var box = document.getElementById('questions');
  var res = document.getElementById('result');
  var bar = document.getElementById('qbar');
  var submit = document.getElementById('submit');
  var noteEl = document.getElementById('qnote');
  var timerEl = document.getElementById('timer');
  var answers = qs.map(function(){ return -1; });
  var done = false, left = (E.minutes||0)*60, tick = null;

  var sess = (function(){ try{ return JSON.parse(localStorage.getItem('mm_session')||'null'); }catch(e){ return null; } })();
  function esc(s){ var d=document.createElement('div'); d.textContent = s==null?'':s; return d.innerHTML; }

  if(!box) return;

  box.innerHTML = qs.map(function(item, i){
    var opts = item.options.map(function(o, j){
      return '<label class="opt" data-q="'+i+'" data-o="'+j+'"><input type="radio" name="q'+i+'" value="'+j+'"><span>'+esc(o)+'</span></label>';
    }).join('');
    return '<article class="qcard"><div class="qh"><span class="qn">'+(i+1)+'</span><div class="qt">'+esc(item.q)+'</div></div><div class="opts">'+opts+'</div></article>';
  }).join('');

  box.addEventListener('change', function(e){
    var t = e.target;
    if(!t || t.type !== 'radio') return;
    var q = +t.getAttribute('name').replace('q','');
    answers[q] = +t.value;
    var group = box.querySelectorAll('.opt[data-q="'+q+'"]');
    Array.prototype.forEach.call(group, function(el){ el.classList.remove('on'); });
    t.closest('.opt').classList.add('on');
    updateNote();
  });

  function answered(){ return answers.filter(function(a){ return a >= 0; }).length; }
  function updateNote(){
    if(noteEl) noteEl.textContent = answered()+' من '+qs.length+' اتجاوبوا';
  }
  updateNote();

  if(E.minutes && timerEl){
    function paint(){
      var m = Math.floor(left/60), s = left%60;
      timerEl.textContent = (m<10?'0':'')+m+':'+(s<10?'0':'')+s;
      if(left <= 60) timerEl.classList.add('warn');
    }
    paint();
    tick = setInterval(function(){
      left--;
      if(left <= 0){ clearInterval(tick); left = 0; paint(); if(!done) finish(); return; }
      paint();
    }, 1000);
  }

  function save(score, total, pct){
    try{
      var rows = JSON.parse(localStorage.getItem('mm_results')||'[]');
      rows.unshift({
        username: (sess && (sess.username||sess.name)) || 'طالب تجريبي',
        student_name: (sess && sess.name) || 'طالب تجريبي',
        lesson: E.title, kind: E.kind || 'hw',
        score: score, total: total, pct: pct,
        created_at: new Date().toISOString()
      });
      localStorage.setItem('mm_results', JSON.stringify(rows.slice(0,200)));
    }catch(e){}
  }

  function finish(){
    if(done) return;
    done = true;
    if(tick) clearInterval(tick);
    var score = 0;
    qs.forEach(function(item, i){ if(answers[i] === item.answer) score++; });
    var total = qs.length;
    var pct = Math.round(score/total*100);
    var pass = pct >= 50;
    save(score, total, pct);

    Array.prototype.forEach.call(box.querySelectorAll('.qcard'), function(card, i){
      var opts = card.querySelectorAll('.opt');
      Array.prototype.forEach.call(opts, function(el, j){
        el.classList.remove('on');
        var input = el.querySelector('input'); if(input) input.disabled = true;
        if(j === qs[i].answer) el.classList.add('ok');
        else if(j === answers[i]) el.classList.add('bad');
      });
    });

    res.innerHTML = '<div class="result '+(pass?'pass':'fail')+'">'
      + '<div class="rscore"><b>'+score+'</b><span>من '+total+'</span></div>'
      + '<div class="rtx"><h2>'+(pass?'نجحت 👏':'محتاج مراجعة')+'</h2>'
      + '<p>درجتك '+pct+'% · '+(pass?'عدّيت حد النجاح (٥٠٪)':'أقل من حد النجاح (٥٠٪)')+'.</p>'
      + '<p class="rsmall">الإجابات الصح مظللة بالأخضر، وإجاباتك الغلط بالأحمر.</p>'
      + '<div class="racts"><a class="btn ghost" href="'+(E.kind==='quiz'?'exams.html':'homework.html')+'">رجوع</a>'
      + '<a class="btn" href="admin.html">شوف لوحة الأستاذ</a></div></div></div>';
    if(bar) bar.style.display = 'none';
    res.scrollIntoView({behavior:'smooth', block:'start'});
  }

  if(submit) submit.addEventListener('click', function(){
    var missing = qs.length - answered();
    if(missing > 0 && !window.confirm('فيه '+missing+' سؤال مش متجاوب. تسلّم برضه؟')) return;
    finish();
  });
})();
