// Language switcher: Latin Uzbek (default), Cyrillic Uzbek, Russian.
// Elements carry data-t="key"; <html data-title="key"> names the page title.
// Choice is remembered per browser (optional, may be blocked) and can be forced with ?til=uz|kr|ru.
(function () {
  var T = {
    uz: {
      t_home: 'Dastyor qo‘llanma', t_reg: 'Registratsiya — Dastyor qo‘llanma', t_ham: 'Hamyon ochish — Dastyor qo‘llanma',
      yoriq: 'Yo‘riqnoma', h1: 'Dastyor qo‘llanma', lead: 'Kerakli bo‘limni tanlang va Dastyor’dan foydalanishni oson o‘rganing.',
      reg: 'Registratsiya', reg_sub: 'Telefon raqam bilan ro‘yxatdan o‘tish', reg_bar: 'Ro‘yxatdan o‘tish',
      ham: 'Hamyon ochish', ham_sub: 'So‘m yoki dollar hamyon qo‘shish', ham_bar: 'So‘m yoki dollar hamyon',
      video: 'Video · 1:52', video_h: 'Video · 1:17', vcap: 'Video qo‘llanma ·', tez: 'Tez orada',
      kanal: 'Telegram kanal', admin: 'Adminga murojaat', orqaga: 'Orqaga',
      t_kassam: 'Kassam — Dastyor qo‘llanma', bolimlar: 'Bo‘limlar', kassam: 'Kassam', kassam_bar: 'Video qo‘llanmalar',
      rem: 'REM', nasiya: 'Nasiya savdo', savdo: 'Savdo', v1: '1 ta video', v2: '2 ta video',
      t_kirim: 'Hamyonga kirim qilish — Dastyor qo‘llanma', kir: 'Hamyonga kirim qilish', kir_sub: 'Bor pul, oylik va boshqa kirimlarni yozish', kir_bar: 'Bor pul, oylik va boshqa kirimlar', video_k: 'Video · 1:55'
    },
    kr: {
      t_home: 'Dastyor қўлланма', t_reg: 'Рўйхатдан ўтиш — Dastyor қўлланма', t_ham: 'Ҳамён очиш — Dastyor қўлланма',
      yoriq: 'Йўриқнома', h1: 'Dastyor қўлланма', lead: 'Керакли бўлимни танланг ва Dastyor’дан фойдаланишни осон ўрганинг.',
      reg: 'Регистрация', reg_sub: 'Телефон рақам билан рўйхатдан ўтиш', reg_bar: 'Рўйхатдан ўтиш',
      ham: 'Ҳамён очиш', ham_sub: 'Сўм ёки доллар ҳамён қўшиш', ham_bar: 'Сўм ёки доллар ҳамён',
      video: 'Видео · 1:52', video_h: 'Видео · 1:17', vcap: 'Видео қўлланма ·', tez: 'Тез орада',
      kanal: 'Телеграм канал', admin: 'Админга мурожаат', orqaga: 'Орқага',
      t_kassam: 'Kassam — Dastyor қўлланма', bolimlar: 'Бўлимлар', kassam: 'Kassam', kassam_bar: 'Видео қўлланмалар',
      rem: 'REM', nasiya: 'Насия савдо', savdo: 'Савдо', v1: '1 та видео', v2: '2 та видео',
      t_kirim: 'Ҳамёнга кирим қилиш — Dastyor қўлланма', kir: 'Ҳамёнга кирим қилиш', kir_sub: 'Бор пул, ойлик ва бошқа киримларни ёзиш', kir_bar: 'Бор пул, ойлик ва бошқа киримлар', video_k: 'Видео · 1:55'
    },
    ru: {
      t_home: 'Руководство Dastyor', t_reg: 'Регистрация — руководство Dastyor', t_ham: 'Открытие кошелька — руководство Dastyor',
      yoriq: 'Инструкция', h1: 'Руководство Dastyor', lead: 'Выберите нужный раздел и легко научитесь пользоваться Dastyor.',
      reg: 'Регистрация', reg_sub: 'Регистрация по номеру телефона', reg_bar: 'Как зарегистрироваться',
      ham: 'Открытие кошелька', ham_sub: 'Кошелёк в сумах или долларах', ham_bar: 'Сумы или доллары',
      video: 'Видео · 1:52', video_h: 'Видео · 1:17', vcap: 'Видеоинструкция ·', tez: 'Скоро',
      kanal: 'Telegram-канал', admin: 'Написать админу', orqaga: 'Назад',
      t_kassam: 'Kassam — руководство Dastyor', bolimlar: 'Разделы', kassam: 'Kassam', kassam_bar: 'Видеоинструкции',
      rem: 'REM', nasiya: 'Продажа в рассрочку', savdo: 'Продажи', v1: '1 видео', v2: '2 видео',
      t_kirim: 'Пополнение кошелька — руководство Dastyor', kir: 'Пополнение кошелька', kir_sub: 'Наличные, зарплата и другие поступления', kir_bar: 'Наличные, зарплата и другие', video_k: 'Видео · 1:55'
    }
  };
  var HTML_LANG = { uz: 'uz', kr: 'uz-Cyrl', ru: 'ru' };

  function saved() {
    var q = (location.search.match(/[?&]til=(uz|kr|ru)\b/) || [])[1];
    if (q) { try { localStorage.setItem('kassam-til', q); } catch (e) {} return q; }
    try { var s = localStorage.getItem('kassam-til'); if (T[s]) return s; } catch (e) {}
    return 'uz';
  }

  function apply(lang) {
    var d = T[lang];
    document.documentElement.lang = HTML_LANG[lang];
    var tk = document.documentElement.getAttribute('data-title');
    if (tk && d[tk]) document.title = d[tk];
    var els = document.querySelectorAll('[data-t]');
    for (var i = 0; i < els.length; i++) {
      var v = d[els[i].getAttribute('data-t')];
      if (v != null) els[i].textContent = v;
    }
    var al = document.querySelectorAll('[data-t-aria]');
    for (var j = 0; j < al.length; j++) al[j].setAttribute('aria-label', d[al[j].getAttribute('data-t-aria')]);
    var bs = document.querySelectorAll('.til button');
    for (var k = 0; k < bs.length; k++) bs[k].setAttribute('aria-pressed', bs[k].getAttribute('data-til') === lang ? 'true' : 'false');
  }

  var til = document.querySelector('.til');
  if (til) til.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-til]');
    if (!b) return;
    var lang = b.getAttribute('data-til');
    try { localStorage.setItem('kassam-til', lang); } catch (err) {}
    apply(lang);
  });
  apply(saved());
})();
