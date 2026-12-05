// Back button (.sq) without history loops.
// Every page records the path walked in this tab (sessionStorage). If the
// button's target is the page we came from, it goes back through browser
// history; otherwise (page opened from a link) it replaces the current page,
// so the browser's own back button never bounces between two pages.
(function () {
  var K = 'kassam-yol';
  function norm(u) { var a = new URL(u, location.href); return a.protocol + '//' + a.host + a.pathname.replace(/index\.html$/, ''); }
  function oqi() { try { var s = JSON.parse(sessionStorage.getItem(K)); return Array.isArray(s) ? s : []; } catch (e) { return []; } }
  function yoz(s) { try { sessionStorage.setItem(K, JSON.stringify(s.slice(-20))); } catch (e) {} }

  // pageshow also fires when the page comes back from the browser cache
  window.addEventListener('pageshow', function () {
    var s = oqi(), cur = norm(location.href);
    if (s.length > 1 && s[s.length - 2] === cur) s.pop();
    else if (s[s.length - 1] !== cur) s.push(cur);
    yoz(s);
  });

  var b = document.querySelector('a.sq');
  if (b) b.addEventListener('click', function (e) {
    e.preventDefault();
    var s = oqi(), t = norm(b.href);
    if (s.length > 1 && s[s.length - 2] === t) { history.back(); return; }
    s.pop(); yoz(s);
    location.replace(b.href);
  });
})();
