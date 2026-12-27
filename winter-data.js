// 도진·도하 겨울방학 일정 데이터. winter.html, free-time.html에서 함께 씁니다.
(function(){
  var WD = ['일','월','화','수','목','금','토'];
  function D(m, d){ return new Date(m === 12 ? 2026 : 2027, m - 1, d); }
  function addDays(x, n){ return new Date(x.getFullYear(), x.getMonth(), x.getDate() + n); }
  function between(x, a, b){ return x >= a && x <= b; }
  function md(x){ return (x.getMonth() + 1) + '/' + x.getDate(); }
  function same(a, b){ return a.getTime() === b.getTime(); }
  function mins(t){ var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function dur(m){ var h = Math.floor(m / 60), r = m % 60; return (h ? h + '시간' : '') + (h && r ? ' ' : '') + (r ? r + '분' : ''); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var HOLIDAYS = { '1/1': '신정', '2/8': '설 연휴', '2/9': '대체공휴일' };

  // 이동 방법. go: 갈 때, back: 끝나고 귀가. null이면 '방법 미정'으로 표시.
  var MOVE = {
    '학교':      { go: '등교', back: null },
    '영어 특강':  { go: null, back: null },
    '킨더바움':   { go: null, back: null },
    '에이프릴':   { go: '셔틀 15:40', back: null },
    '필즈':      { go: null, back: null },
    'CMS':       { go: null, back: null },
    '태권도':     { go: null, back: null },
    '피아노':     { go: null, back: null },
    '눈높이':     { go: '집 수업', back: '집 수업' },
    '언어수업':   { go: '집 수업', back: '집 수업' }
  };

  // 빈 시간에 할 일
  function plan(s, e){
    var len = e - s;
    if (s <= mins('12:30') && e >= mins('12:30') && len >= 40) return '점심';
    if (len >= 90) return '숙제 · 독서';
    if (len >= 40) return '간식 · 휴식';
    return '';
  }

  function ev(name, cls, s, e, opt){
    opt = opt || {};
    var m = MOVE[name] || {};
    return { name: name, cls: cls, s: s, e: e, note: opt.note || '', check: opt.check || '',
      go: 'go' in opt ? opt.go : (m.go !== undefined ? m.go : null),
      back: 'back' in opt ? opt.back : (m.back !== undefined ? m.back : null) };
  }
  function off(name, why, cls, st, et){ return { off: true, name: name, why: why, cls: cls, s: st, e: et }; }

  function dojin(x){
    var w = x.getDay(), out = [];
    if (x < D(1, 6)) {
      // 2학기 정규 일정
      if (!HOLIDAYS[md(x)]) out.push(ev('학교', 'school', '09:00', w === 4 ? '14:20' : '13:30'));
      if (w === 2 || w === 3 || w === 5) out.push(ev('태권도', 'tkd', '13:50', '14:40'));
      if (w === 4) out.push(ev('태권도', 'tkd', '14:30', '15:20'));
      if (w === 2) out.push(ev('CMS', 'math', '16:20', '18:05'));
      if (w === 3) out.push(ev('눈높이', 'noon', '15:45', '16:15'));
      if (w === 1 || w === 3 || w === 5) out.push(ev('피아노', 'piano', '16:30', '17:20'));
      if (w === 5) out.push(ev('언어수업', 'lang', '17:40', '18:30'));
      return out;
    }
    var mwf = w === 1 || w === 3 || w === 5;
    if (between(x, D(1, 11), D(2, 5))) {
      out.push(ev('영어 특강', 'english', '10:10', mwf ? '14:40' : '15:30',
        { note: same(x, D(1, 11)) ? '특강 첫날' : same(x, D(2, 5)) ? '특강 마지막 날' : '' }));
    }
    if (mwf) {
      if (between(x, D(1, 6), D(1, 8))) out.push(off('태권도', '방학', 'tkd', '15:30', '16:20'));
      else out.push(ev('태권도', 'tkd', '15:30', '16:20'));
    }
    if (w === 2) out.push(ev('CMS', 'math', '16:20', '18:05'));
    if (w === 1 || w === 3) out.push(ev('피아노', 'piano', '16:50', '17:40', { check: '조정 필요' }));
    return out;
  }

  function doha(x){
    var w = x.getDay(), out = [];
    var vac = x >= D(1, 1);
    var kinder = between(x, D(1, 4), D(2, 5));
    var aprilOff = same(x, D(1, 1)) || same(x, D(1, 8));
    var fieldsOff = between(x, D(12, 28), D(1, 1)) || between(x, D(2, 8), D(2, 12));
    var tkdOff = between(x, D(12, 31), D(1, 5));

    if (!vac) {
      // 2학기 정규 일정
      out.push(ev('학교', 'school', '09:00', w === 1 || w === 5 ? '12:50' : '13:30'));
      if (w === 1) out.push(ev('피아노', 'piano', '13:50', '14:40'));
      if (w >= 2 && w <= 4) {
        if (tkdOff) out.push(off('태권도', '방학', 'tkd', '14:30', '15:20'));
        else out.push(ev('태권도', 'tkd', '14:30', '15:20'));
      }
    } else {
      if (kinder) out.push(ev('킨더바움', 'kinder', '10:00', '15:00', { note: same(x, D(2, 5)) ? '마지막 날' : '' }));
      if (tkdOff) out.push(off('태권도', '방학', 'tkd'));
    }
    if (w === 1 || w === 3 || w === 5) {
      if (aprilOff) out.push(off('에이프릴', '휴강', 'english', '16:15', '18:10'));
      else out.push(ev('에이프릴', 'english', '16:15', '18:10',
        kinder ? { go: '킨더바움에서 바로' } : vac ? { go: null } : {}));
    }
    if (w === 2 || w === 4) {
      if (fieldsOff) out.push(off('필즈', '방학', 'math', '16:30', '18:20'));
      else out.push(ev('필즈', 'math', '16:30', '18:20'));
    }
    return out;
  }

  window.WINTER = { WD: WD, D: D, addDays: addDays, between: between, md: md, same: same, mins: mins, dur: dur, esc: esc, HOLIDAYS: HOLIDAYS, MOVE: MOVE, plan: plan, ev: ev, off: off, dojin: dojin, doha: doha };
})();
