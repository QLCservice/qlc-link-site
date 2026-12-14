/* QLC Link 共通：サービスの「利用のしかた」と「対応エリア」の印。一覧を直すのは、このファイルだけ。
   全国版・地域版 … <script src="/area-badges.js" defer></script>
   物件ページ     … <script src="/area-badges.js" data-area="off" defer></script>（訪問・配送の印だけ） */
(function () {
  var me = document.currentScript;
  var showArea = !(me && me.getAttribute('data-area') === 'off');

  /* 全国どこからでも使えるサービス（離島など一部を除く）。ここに無いサービスは「エリア確認」になる。
     足すときは、詳細ページの対応エリアの記載を確かめてから。 */
  var NATIONWIDE = ['laundry-delivery', 'futon-cleaning', 'shoeshine', 'knifesharpening', 'smahospital', 'pchospital', 'digitalhospital', 'water-delivery', 'futon-rental', 'delivery', 'reuse', 'book-reuse', 'storage', 'photo-digitize', 'postcard-print', 'rental', 'lifeorganize', 'moving'];
  /* 利用のしかた。どちらにも当てはまらないサービス（タクシー手配、レンタカーなど）には付けない。 */
  var BY_DELIVERY = ['laundry-delivery', 'futon-cleaning', 'shoeshine', 'knifesharpening', 'smahospital', 'water-delivery', 'flower-delivery', 'futon-rental', 'delivery', 'reuse', 'book-reuse', 'storage', 'photo-digitize', 'postcard-print', 'food-delivery'];
  var BY_VISIT = ['carwash', 'housekeeping', 'housecleaning', 'chef', 'childcare', 'senior-care', 'petcare', 'pchospital', 'digitalhospital', 'organizing', 'lifeorganize', 'moving'];

  function base(slug) { return String(slug).replace(/-(tokyo|kanto|kansai|tokai|west)$/, ''); } /* 地域版の項目は同じサービスとして扱う */
  function badge(cls, text) { return '<span class="area-badge ' + cls + '">' + text + '</span>'; }
  function typeBadge(s) {
    if (BY_DELIVERY.indexOf(s) >= 0) return badge('type', '配送');
    if (BY_VISIT.indexOf(s) >= 0) return badge('type', '訪問');
    return '';
  }
  var ALL = badge('all', '全国対応');
  var CHECK = badge('check', '一部地域のみ');

  /* 「一部地域のみ」の中身。各社の公式ページと掲載ページで確認（2026年12月）。地域版の名前が先、無ければ共通の名前を使う。 */
  var AREA = {
    'carwash': '対応：東京・神奈川・埼玉・大阪・兵庫・福岡の一部',
    'housekeeping': '対応：東京23区・横浜・川崎・関西',
    'housekeeping-tokyo': '対応：東京23区・横浜・川崎',
    'housekeeping-kansai': '対応：大阪・兵庫・京都',
    'housecleaning': '対応：東京23区・横浜・川崎・東海・関西',
    'housecleaning-tokyo': '対応：東京23区・横浜・川崎',
    'housecleaning-kansai': '対応：関西・東海',
    'chef': '対応：首都圏が中心',
    'childcare': '対応：首都圏・東海・関西',
    'childcare-tokyo': '対応：東京23区・横浜など首都圏',
    'childcare-kansai': '対応：関西・東海',
    'senior-care': '対応：関東・中部・関西',
    'petcare': '対応：東京・千葉・神奈川・埼玉',
    'medical-night': '往診は一部の都市のみ',
    'taxi': '対応：配車アプリの提供地域',
    'taxi-tel': '対応：東京23区・武蔵野市・三鷹市',
    'hirecar': '対応：東京・京都・大阪・福岡などの都市部',
    'rentacarcontact': '対応：店舗のある地域',
    'flower-delivery': '北海道・東北・九州・沖縄・離島は対象外',
    'food-delivery': '対応：東京23区',
    'organizing': '対応：首都圏・関西の一部',
    'organizing-tokyo': '対応：首都圏の一部',
    'organizing-kansai': '対応：大阪・兵庫の一部'
  };
  function areaText(slug) { return AREA[slug] || AREA[String(slug).replace(/-(kanto|west|tokai)$/, '')] || AREA[base(slug)] || ''; }

  var style = document.createElement('style');
  style.textContent =
    '.area-badge{display:inline-block;font-size:calc(11px * var(--text-scale,1));font-weight:700;line-height:1.6;padding:0 8px;border-radius:10px;white-space:nowrap;letter-spacing:normal;vertical-align:middle;}' +
    '.area-badge.type{background:#fff;color:#1B2D52;border:1px solid #9AA6BF;}' +
    '.area-badge.all{background:#E3F1E6;color:#1F5C32;border:1px solid #8FBF9C;}' +
    '.area-badge.check{background:#FFF4D6;color:#9A2B12;border:1px solid #C9A361;}' +
    '.card .badges{align-self:flex-end;display:flex;gap:4px;margin:-4px -2px -2px 0;}' +
    '.row .area-badge,.card h3 .area-badge{margin-left:6px;}' +
    '.area-legend{max-width:980px;margin:14px auto -6px;padding:0 16px;text-align:center;font-size:calc(12px * var(--text-scale,1));line-height:2;color:#4A4F5E;}' +
    '.area-legend .area-badge{margin-right:4px;}' +
    '.card .area-note{font-size:calc(12px * var(--text-scale,1));font-weight:700;color:#9A2B12;line-height:1.6;}' +
    '.card .card-more{margin-top:auto;align-self:flex-end;font-size:calc(12px * var(--text-scale,1));font-weight:700;color:#1B2D52;}' +
    '.area-legend .area-caution{display:block;margin-top:8px;padding:8px 12px;border:1px solid #C9A361;border-radius:8px;background:#fff;line-height:1.7;color:#1B2D52;}';
  document.head.appendChild(style);

  Array.prototype.forEach.call(document.querySelectorAll('a.card, a.row'), function (a) {
    var slug = a.getAttribute('data-slug');
    if (!slug) {
      var m = (a.getAttribute('href') || '').match(/qlc-link\/([a-z0-9-]+)\.html/);
      if (!m) return; /* 物件固有のページへのリンクには付けない */
      slug = m[1];
    }
    var s = base(slug);
    var type = typeBadge(s);
    var area = showArea ? (NATIONWIDE.indexOf(s) >= 0 ? ALL : CHECK) : '';
    if (!type && !area) return;
    if (a.querySelector('.soon-badge')) return;
    if (showArea) {
      var desc = a.querySelector('.desc');
      if (desc && NATIONWIDE.indexOf(s) < 0 && areaText(slug)) desc.insertAdjacentHTML('afterend', '<div class="area-note">' + areaText(slug) + '</div>');
      if (a.classList.contains('card')) a.insertAdjacentHTML('beforeend', '<div class="card-more">くわしく見る ›</div>');
    }
    var title = a.querySelector('.r-txt > b, h3');
    if (title) { title.insertAdjacentHTML('beforeend', type + area); return; }
    a.insertAdjacentHTML('afterbegin', '<span class="badges">' + type + area + '</span>');
  });

  if (!showArea) return;
  var first = document.querySelector('.service-section');
  if (first) {
    var p = document.createElement('p');
    p.className = 'area-legend';
    p.innerHTML = ALL + '全国から利用できます（離島などを除く）<br>' + CHECK + '下の「対応：」の地域で利用できます<br>' + badge('type', '訪問') + 'ご自宅などに伺います　' + badge('type', '配送') + '送る・届くサービス' +
      '<span class="area-caution">対応地域は各社の公式情報などで確認していますが、変わることがあります。お申込みの際は、各社へもご確認ください。</span>';
    first.parentNode.insertBefore(p, first);
  }
  /* コンシェルジュの案内文に添える一言（ページ側から呼ぶ） */
  window.qlcAreaNote = function (slug) {
    return NATIONWIDE.indexOf(base(slug)) >= 0 ? '' : '<br><span style="color:var(--brass-light);font-size:11.5px;">※一部地域のみ（' + areaText(slug) + '）。お申込みの際は各社へもご確認ください。</span>';
  };
})();
