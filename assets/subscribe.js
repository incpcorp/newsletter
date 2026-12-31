/* 이 파일은 도구로 만듭니다. 여기서 고치면 다음에 만들 때 없어집니다. 확인값 6f7d26ec65 */
/* DI Forum 구독 양식과, 관리 시스템(구글 Apps Script)이 만드는 DI 동향 화면의 새 머리글·바닥글.
   원본은 _site-tools/v2/src/subscribe.js다. 저장소에서 직접 고치지 않는다(다음 빌드 때 덮어써진다).
   틀린 칸 바로 아래에 까닭을 적고 그 칸으로 옮겨 간다. 정책서 요약본을 고르는 칸(name=docs)이 있는 양식은 고른 것도 함께 보낸다. */
(function () {
  var cfg = window.DIF_CONFIG || {}, D = document, RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  D.querySelectorAll('form.dif-sub').forEach(function (f, n) {
    var msg = f.querySelector('.msg'), em = f.email, c1 = f.c1, c2 = f.c2, p = 'dfs' + n;
    /* 요약본: 주소의 ?pick=3-ko,4-en 이면 미리 골라 둔다(자료실과 기한이 지난 링크에서 온다) */
    var docs = [].slice.call(f.querySelectorAll('input[name=docs]')), want = ((/[?&]pick=([^&#]*)/.exec(location.search) || [])[1] || '').split(/%23/)[0].split(/,|%2C/i), hit = false;
    docs.forEach(function (c) { if (want.indexOf(c.value) >= 0) c.checked = hit = true; });
    /* 메일 서비스를 거치며 주소 끝의 #subscribe가 떨어지거나 뒤에 글자가 붙어도, 미리 고른 것이 있으면 신청란으로 간다 */
    if (hit && /^(#subscribe[^\w-].*)?$/.test(location.hash)) { D.documentElement.style.scrollBehavior = 'auto'; location.replace('#subscribe'); }
    function say(t, err) { msg.textContent = t; msg.className = 'msg' + (err ? ' err' : ''); }
    /* 칸마다 오류 글을 둘 자리. 화면에 이미 있으면 그것을 쓴다 */
    function slot(el, id, after) {
      var s = f.querySelector('[data-err="' + id + '"]');
      if (!s) { s = D.createElement('span'); s.className = 'err'; s.setAttribute('data-err', id); s.hidden = true; after.insertAdjacentElement('afterend', s); }
      s.id = s.id || p + '-' + id; return s;
    }
    var e1 = slot(em, 'mail', em.closest('.row') || em), e2 = slot(c1, 'ck', c2.closest('label') || c2);
    em.setAttribute('aria-describedby', e1.id); c1.setAttribute('aria-describedby', e2.id); c2.setAttribute('aria-describedby', e2.id);
    function put(s, t) { s.textContent = t || ''; s.hidden = !t; }
    function okMail() { return RE.test((em.value || '').trim().toLowerCase()); }
    function ckErr() {
      var m = []; if (!c1.checked) m.push('개인정보 수집·이용 동의'); if (!c2.checked) m.push('뉴스레터·행사 안내 메일 수신 동의');
      put(e2, m.length ? '[필수] ' + m.join(', ') + '에 체크해 주세요.' : ''); return m.length;
    }
    em.addEventListener('input', function () { if (em.getAttribute('aria-invalid') === 'true' && okMail()) { em.removeAttribute('aria-invalid'); put(e1, ''); } });
    [c1, c2].forEach(function (c) { c.addEventListener('change', function () { if (c.hasAttribute('aria-invalid') && c.checked) { c.removeAttribute('aria-invalid'); ckErr(); } }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = {
        email: (em.value || '').trim().toLowerCase(),
        name: (f.name_.value || '').trim(),
        org: (f.org.value || '').trim(),
        website: f.website.value,               // honeypot
        consentPrivacy: c1.checked,
        consentMarketing: c2.checked,
        consentVersion: f.getAttribute('data-consent') || cfg.consentVersion || '',
        source: location.pathname
      }, bad = null;
      if (docs.length) d.docs = docs.filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
      if (RE.test(d.email)) { em.removeAttribute('aria-invalid'); put(e1, ''); }
      else { em.setAttribute('aria-invalid', 'true'); put(e1, '이메일 주소를 확인해 주세요. 예: name@company.com'); bad = em; }
      [c1, c2].forEach(function (c) { if (c.checked) c.removeAttribute('aria-invalid'); else c.setAttribute('aria-invalid', 'true'); });
      if (ckErr() && !bad) bad = c1.checked ? c2 : c1;
      if (bad) { say(''); bad.focus(); return; }
      if (!cfg.endpoint) return say('구독 시스템을 준비하고 있습니다. ' + (cfg.contact || '') + ' 로 메일 주시면 등록해 드립니다.', true);
      var btn = f.querySelector('button'); btn.disabled = true; say('등록 중입니다…');
      fetch(cfg.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          /* 고른 요약본을 돌려받지 못하면 요약본은 접수되지 않은 것이다 */
          if (j && j.ok && (d.docs || []).some(function (k) { return (j.docs || []).indexOf(k) < 0; })) say('요약본 신청이 접수되지 않았습니다. 잠시 뒤에 다시 신청해 주세요.', true);
          else if (j && j.ok) { f.reset(); say(j.message || '확인 메일을 보냈습니다. 메일의 [구독 확인] 버튼을 눌러야 구독이 완료됩니다.'); }
          else say((j && j.message) || '등록하지 못했습니다. 잠시 후 다시 시도해 주세요.', true);
        })
        .catch(function () { say('요청은 보냈지만 결과를 확인하지 못했습니다. 몇 분 안에 확인 메일이 오지 않으면 다시 시도해 주세요.', true); })
        .finally(function () { btn.disabled = false; });
    });
  });

  /* 예전 머리 띠가 있는 화면(관리 시스템이 만드는 DI 동향)에서만 새 머리글과 바닥글, 글꼴을 불러온다 */
  if (D.querySelector('.dif-bar')) {
    var me = (D.currentScript && D.currentScript.src) || '';
    window.DF_FRAME = {"v": "b83b2952", "font": "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css", "hd": "<a class=\"skip\" href=\"#main\">본문으로 건너뛰기<\/a>\n<div class=\"fam ink\"><div class=\"wrap\">\n<ul aria-label=\"아이앤씨피가 운영하는 사이트\">\n<li><a class=\"ext\" href=\"https://www.incpcorp.com/\" target=\"_blank\" rel=\"noopener\">㈜아이앤씨피<\/a><\/li>\n<li><a href=\"{R}\" aria-current=\"true\">DI Forum<\/a><\/li>\n<li><a class=\"ext\" href=\"https://campus.incpcorp.com/\" target=\"_blank\" rel=\"noopener\">온새미로 캠퍼스<\/a><\/li>\n<\/ul>\n<div class=\"f-sub\"><a href=\"{R}#subscribe\">요약본 신청<\/a><\/div>\n<ul class=\"lang\" aria-label=\"언어\"><li class=\"me\"><a href=\"#main\" aria-current=\"true\">한국어<\/a><\/li><li><a href=\"{R}en/\" lang=\"en\" hreflang=\"en\">English<\/a><\/li><\/ul>\n<\/div><\/div>\n<header class=\"hd\"><div class=\"wrap\">\n<a class=\"logo dlogo\" href=\"{R}\" aria-label=\"DI Forum 첫 화면\">\n<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><rect class=\"bg\" width=\"64\" height=\"64\" rx=\"14\"/><svg x=\"7\" y=\"7\" width=\"50\" height=\"50\" viewBox=\"8 8 90 90\"><circle cx=\"40\" cy=\"62\" r=\"19\" fill=\"none\" stroke=\"#fff\" stroke-width=\"15\"/><rect x=\"52\" y=\"14\" width=\"15\" height=\"67.5\" rx=\"7.5\" fill=\"#fff\"/><rect x=\"52\" y=\"60\" width=\"15\" height=\"21.5\" fill=\"#fff\"/><rect x=\"76\" y=\"43\" width=\"15\" height=\"38.5\" rx=\"7.5\" fill=\"#fff\"/><circle class=\"dot\" cx=\"83.5\" cy=\"26.5\" r=\"8.5\"/><\/svg><\/svg>\n<span class=\"wm\">DI Forum<\/span><\/a>\n<button class=\"mbtn\" id=\"mbtn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"gnav\">메뉴<\/button>\n<nav aria-label=\"주 메뉴\"><ul class=\"nav\" id=\"gnav\">\n<li><a href=\"{R}#issues\">뉴스레터<\/a><\/li>\n<li><a href=\"{R}know/\">지식<\/a><\/li>\n<li><a href=\"{R}update/\" aria-current=\"page\">DI 동향<\/a><\/li>\n<li><a href=\"{R}video/\">영상<\/a><\/li>\n<li><a href=\"{R}forum/\">포럼<\/a><\/li>\n<li><a href=\"{R}library/\">자료실<\/a><\/li>\n<li class=\"m-only\"><a href=\"{R}#subscribe\">뉴스레터 구독<\/a><\/li>\n<li class=\"m-only\"><a href=\"{R}#subscribe\">요약본 신청<\/a><\/li>\n<\/ul><\/nav>\n<div class=\"hd-r\">\n<button class=\"sbtn\" id=\"sopen\" type=\"button\" aria-haspopup=\"dialog\" aria-label=\"검색 열기\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/><\/svg><span class=\"lbl\">검색<\/span><kbd aria-hidden=\"true\">/<\/kbd><\/button>\n<div class=\"lang\" role=\"group\" aria-label=\"언어\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9.2\"/><path d=\"M2.8 12h18.4M12 2.8c2.6 2.6 3.9 5.7 3.9 9.2s-1.3 6.6-3.9 9.2c-2.6-2.6-3.9-5.7-3.9-9.2s1.3-6.6 3.9-9.2z\"/><\/svg><a href=\"#main\" aria-current=\"true\">한국어<\/a><a href=\"{R}en/\" lang=\"en\" hreflang=\"en\">English<\/a><\/div>\n<a class=\"btn pri\" href=\"{R}#subscribe\">뉴스레터 구독<\/a>\n<\/div>\n<\/div><\/header>", "ft": "<footer class=\"ft ink\"><div class=\"wrap\">\n<span class=\"badge\"><img src=\"{R}assets/icp-logo.png\" alt=\"I&amp;CP 아이앤씨피\" width=\"300\" height=\"167\"><\/span>\n<div><p>DI Forum · Data Integrity Forum<\/p><p>Operated by ㈜아이앤씨피 (I&amp;CP Co., Ltd.)<\/p><p>incp@diforum.org<\/p><p>ⓒ 2026 아이앤씨피(I&amp;CP)<\/p><\/div>\n<div id=\"connect\"><h2>채널<\/h2><ul>\n<li><a class=\"ext\" href=\"https://www.facebook.com/incpcorp\" target=\"_blank\" rel=\"noopener\">Facebook<\/a><\/li>\n<li><a class=\"ext\" href=\"https://www.linkedin.com/company/incpcorp\" target=\"_blank\" rel=\"noopener\">LinkedIn<\/a><\/li>\n<li><a class=\"ext\" href=\"https://www.instagram.com/incpcorp\" target=\"_blank\" rel=\"noopener\">Instagram<\/a><\/li>\n<li><a class=\"ext\" href=\"https://www.youtube.com/@incpcorp\" target=\"_blank\" rel=\"noopener\">YouTube<\/a><\/li><\/ul><\/div>\n<div><h2>안내<\/h2><ul>\n<li><a href=\"{R}privacy.html\">개인정보 처리방침<\/a><\/li>\n<li><a href=\"{R}rss.xml\">RSS<\/a><\/li>\n<li><a class=\"ext\" href=\"https://www.incpcorp.com/\" target=\"_blank\" rel=\"noopener\">㈜아이앤씨피 홈페이지<\/a><\/li>\n<li><a class=\"ext\" href=\"https://www.incpcorp.com/contact\" target=\"_blank\" rel=\"noopener\">컨설팅 문의<\/a><\/li><\/ul><\/div>\n<\/div><\/footer>"};
    if (window.DF_FRAME.font) { var f = D.createElement('link'); f.rel = 'stylesheet'; f.crossOrigin = 'anonymous'; f.href = window.DF_FRAME.font; D.head.appendChild(f); }
    var s = D.createElement('script'); s.src = me.replace(/subscribe\.js.*$/, 'df.js?v=' + window.DF_FRAME.v); D.body.appendChild(s);
  }
})();
