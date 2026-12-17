const apps = [
  { id: 'roam', name: 'roam', subtitle: 'Dışarıda daha çok an', category: 'Yaşam', type: 'Uygulamalar', rating: '4.9', art: 'assets/travel.jpg', artLabel: 'Yola çıkma zamanı.', kicker: 'YENİ YERLER KEŞFET', icon: '◒', color: '#73916e', description: 'Yeni patikalar, sakin kaçışlar ve açık havada geçirilen güzel anlar. roam ile bir sonraki küçük macerana yer aç.' },
  { id: 'mellow', name: 'mellow', subtitle: 'Kendine bir an ayır', category: 'Sağlık', type: 'Uygulamalar', rating: '4.8', art: 'assets/mindful.jpg', artLabel: 'Bir nefes kadar yakın.', kicker: 'KENDİNE ZAMAN AYIR', icon: '✳', color: '#d5a28b', description: 'Günün temposuna küçük bir ara ver. mellow, daha sakin hissetmek için sana kendi ritminde eşlik eder.' },
  { id: 'tale', name: 'tale', subtitle: 'Hikâyelere yer aç', category: 'Yaşam', type: 'Uygulamalar', rating: '4.9', art: 'assets/reading.jpg', artLabel: 'Bir sayfa daha.', kicker: 'OKUMANIN KEYFİ', icon: 't', color: '#bf896d', description: 'Okumak istediğin kitapları bir araya getir, yeni hikâyeler keşfet ve kendine ait bir okuma köşesi oluştur.' },
  { id: 'frame', name: 'frame', subtitle: 'Anların güzel hali', category: 'Fotoğraf ve Video', type: 'Uygulamalar', rating: '4.7', art: 'assets/outdoors.jpg', artLabel: 'Güzel anlar kalsın.', kicker: 'ANI OLDUĞU GİBİ SAKLA', icon: '◐', color: '#d7ad73', description: 'En sevdiğin anlara küçük dokunuşlar ekle. frame ile fotoğraflarına kendi hikâyeni kat.' },
  { id: 'days', name: 'good days', subtitle: 'Her güne küçük bir plan', category: 'Üretkenlik', type: 'Uygulamalar', rating: '4.8', art: 'assets/mindful.jpg', artLabel: 'Bugüne yer aç.', kicker: 'DAHA HAFİF GÜNLER', icon: 'g', color: '#a89ec2', description: 'Yapılacaklarını, düşüncelerini ve küçük hedeflerini tek bir sakin yerde topla.' },
  { id: 'flora', name: 'flora', subtitle: 'Birlikte büyüyelim', category: 'Yaşam', type: 'Oyunlar', rating: '4.8', art: 'assets/outdoors.jpg', artLabel: 'Kendi köşeni büyüt.', kicker: 'BİR OYUN MOLASI', icon: '✿', color: '#8eae8b', description: 'Kendi küçük bahçeni kur, büyümesini izle ve günün içinde keyifli bir mola ver.' },
  { id: 'slow', name: 'slowly', subtitle: 'Daha sakin bir rutin', category: 'Sağlık', type: 'Uygulamalar', rating: '4.6', art: 'assets/travel.jpg', artLabel: 'Acele etmeden.', kicker: 'KENDİ RİTMİNDE', icon: 's', color: '#c7a09a', description: 'Küçük alışkanlıklarla daha dengeli günlere yer aç. Her şey kendi hızında güzel.' },
  { id: 'color', name: 'little color', subtitle: 'Biraz renk, bolca keyif', category: 'Üretkenlik', type: 'Oyunlar', rating: '4.7', art: 'assets/reading.jpg', artLabel: 'Renklerle bir mola.', kicker: 'YARATICILIĞA YER AÇ', icon: '◕', color: '#e2ad86', description: 'Renklerle oyna, aklına gelenleri çiz ve yaratıcılığına küçük bir alan aç.' }
];

const collections = [
  { id: 'kendine-zaman', title: 'Kendine zaman ayır', subtitle: 'Biraz yavaşlamak isteyenlere.', art: 'assets/mindful.jpg', label: 'İYİ HİSSET', apps: ['mellow', 'slow', 'tale'] },
  { id: 'disarida', title: 'Dışarıda güzel şeyler var', subtitle: 'Yeni rotalar ve açık hava için.', art: 'assets/travel.jpg', label: 'YOLA ÇIK', apps: ['roam', 'flora', 'frame'] },
  { id: 'odak', title: 'Kendine bir alan aç', subtitle: 'Düşünmek, üretmek, başlamak için.', art: 'assets/reading.jpg', label: 'KÜÇÜK RİTÜELLER', apps: ['days', 'tale', 'color'] }
];
const homePage = document.querySelector('#home-page');
const browsePage = document.querySelector('#browse-page');
const detailPage = document.querySelector('#detail-page');
const search = document.querySelector('#search');
let sort = 'featured';
let expanded = false;

function readSaved() {
  try { const value = JSON.parse(localStorage.getItem('pocket-saved') || '[]'); return Array.isArray(value) ? value : []; } catch { return []; }
}
function makeCard(app) {
  const card = document.createElement('article');
  card.className = 'app-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `${app.name} uygulamasını incele`);
  card.innerHTML = `<div class="card-art" style="background-image:url('${app.art}')"><div class="card-art-label"><small>${app.kicker}</small>${app.artLabel}</div></div><div class="card-info"><div class="app-icon" style="background:${app.color}">${app.icon}</div><div class="card-info-text"><h3>${app.name}</h3><p>${app.subtitle}</p></div><div class="rating"><span>★</span> ${app.rating}</div></div>`;
  card.addEventListener('click', () => navigate(`app/${app.id}`));
  card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigate(`app/${app.id}`); } });
  return card;
}
function ordered(items) {
  const list = [...items];
  if (sort === 'popular') list.sort((a, b) => Number(b.rating) - Number(a.rating));
  if (sort === 'new') list.reverse();
  return list;
}
function renderHome(focusNew = false) {
  const grid = document.querySelector('#app-grid');
  const list = ordered(apps);
  grid.replaceChildren(...(expanded ? list : list.slice(0, 4)).map(makeCard));
  if (focusNew) grid.children[4]?.focus();
  document.querySelector('#show-all').hidden = expanded;
  document.querySelector('#section-title').innerHTML = `${sort === 'popular' ? 'En popüler uygulamalar' : sort === 'new' ? 'Yeni çıkanlar' : 'Senin için seçtik'} <span>✳</span>`;
  document.querySelector('#section-description').textContent = 'Bakmadan geçme, seveceğin bir şeyler var.';
  document.querySelector('#empty-state').hidden = true;
}
function navigate(route) {
  const next = route ? `#${route}` : '';
  if (location.hash === next) renderRoute();
  else location.hash = route;
}
function navRoute(value) {
  const routes = { 'Tümü': '', 'Uygulamalar': 'apps', 'Oyunlar': 'games', 'Koleksiyonlar': 'collections', 'Kaydedilenler': 'saved' };
  return Object.hasOwn(routes, value) ? routes[value] : `category/${encodeURIComponent(value)}`;
}
function setActive(value) {
  document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.filter === value));
}
function collectionCard(item) {
  return `<button class="collection-card" data-route="collection/${item.id}" style="background-image:linear-gradient(0deg,rgba(20,34,24,.72),rgba(20,34,24,.05) 80%),url('${item.art}')"><span class="collection-label">${item.label}</span><span class="collection-copy"><small>POCKET KOLEKSİYONU</small><strong>${item.title}</strong><span>${item.subtitle}</span></span><span class="collection-arrow">↗</span></button>`;
}
function renderBrowse(route) {
  let title = '', kicker = '', description = '', items = [], image = '', collection = null;
  let routeName = route;
  if (route.startsWith('collection/')) {
    collection = collections.find(item => item.id === route.slice(11));
    if (!collection) return false;
    title = collection.title; kicker = collection.label; description = collection.subtitle; image = collection.art;
    items = apps.filter(app => collection.apps.includes(app.id));
    setActive('Koleksiyonlar');
  } else if (route === 'apps') {
    title = 'Gününe iyi gelen uygulamalar.'; kicker = 'UYGULAMALARI KEŞFET'; description = 'Küçük fikirlerden güzel alışkanlıklara, her güne eşlik edenler.'; image = 'assets/reading.jpg'; items = apps.filter(app => app.type === 'Uygulamalar'); setActive('Uygulamalar');
  } else if (route === 'games') {
    title = 'Oyuna biraz yer aç.'; kicker = 'OYUN MOLASI'; description = 'Biraz eğlenmek, biraz uzaklaşmak için güzel oyunlar.'; image = 'assets/outdoors.jpg'; items = apps.filter(app => app.type === 'Oyunlar'); setActive('Oyunlar');
  } else if (route === 'collections') {
    title = 'Bir araya gelince daha güzel.'; kicker = 'POCKET KOLEKSİYONLARI'; description = 'Bir ruh hali, bir fikir, bir küçük başlangıç. Senin için bir araya getirdik.'; image = 'assets/hero.jpg'; setActive('Koleksiyonlar');
  } else if (route === 'saved') {
    title = 'İyi ki kaydetmişsin.'; kicker = 'SANA ÖZEL'; description = 'Daha sonra dönmek istediklerin burada birikir.'; items = apps.filter(app => readSaved().includes(app.id)); setActive('Kaydedilenler');
  } else if (route.startsWith('category/')) {
    let category; try { category = decodeURIComponent(route.slice(9)); } catch { return false; }
    if (!['Yaşam', 'Üretkenlik', 'Fotoğraf ve Video', 'Sağlık'].includes(category)) return false;
    title = category; kicker = 'KATEGORİLER'; description = 'Bu kategoriden seçtiğimiz güzel keşifler.'; items = apps.filter(app => app.category === category); setActive(category);
  } else if (route.startsWith('search/')) {
    let query; try { query = decodeURIComponent(route.slice(7)); } catch { return false; }
    title = 'Arama sonuçları'; kicker = 'KEŞFETMEYE DEVAM'; description = `“${query}” için sonuçlar`; search.value = query;
    items = apps.filter(app => `${app.name} ${app.subtitle} ${app.category} ${app.type}`.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))); setActive('');
  } else return false;
  if (!route.startsWith('search/')) search.value = '';
  browsePage.innerHTML = `<button class="detail-back browse-back" data-route="">← <span>Keşfet'e dön</span></button><div class="browse-heading"><div><div class="eyebrow"><span class="tiny-star">✳</span> ${kicker}</div><h1></h1><p></p></div><span class="browse-counter">POCKET / ${route === 'collections' ? '03 SEÇKİ' : String(items.length).padStart(2,'0') + ' KEŞİF'}</span></div>${image ? `<div class="browse-hero" style="background-image:linear-gradient(90deg,rgba(26,48,32,.75),rgba(26,48,32,.05)),url('${image}')"><div><small>${kicker}</small><strong>${collection ? 'Birlikte daha güzel.' : 'Senin için, özenle.'}</strong><span>${collection ? 'Bu seçkideki uygulamaları keşfet.' : 'Her gün yeni bir şey keşfet.'}</span></div><span class="browse-hero-mark">✳</span></div>` : ''}<div class="browse-list-heading"><div><div class="section-kicker">${route === 'collections' ? 'BİRLİKTE DAHA GÜZEL' : 'KÜÇÜK KEŞİFLER'}</div><h2>${route === 'collections' ? 'Bir ruh hali seç.' : route === 'saved' ? 'Senin listen' : 'Hepsine göz at'} <span>✳</span></h2></div><span>${route === 'collections' ? '03 SEÇKİ' : `${items.length} KEŞİF`}</span></div>${route === 'collections' ? `<div class="collections-grid">${collections.map(collectionCard).join('')}</div>` : '<div class="app-grid browse-grid"></div>'}<div class="browse-empty" hidden><span>✳</span><h2>Burada henüz bir şey yok.</h2><p>${route === 'saved' ? 'Sevdiğin uygulamaları kaydet, sonra burada bul.' : 'Farklı bir kelime ya da kategori deneyebilirsin.'}</p><button data-route="">Keşfetmeye devam et →</button></div><footer><span>© 2026 pocket. İyi ki keşfetmişiz.</span><span>Özenle seçildi <b>✳</b></span></footer>`;
  browsePage.querySelector('h1').textContent = title;
  browsePage.querySelector('.browse-heading p').textContent = description;
  if (routeName !== 'collections') {
    browsePage.querySelector('.browse-grid').replaceChildren(...items.map(makeCard));
    browsePage.querySelector('.browse-empty').hidden = items.length !== 0;
  }
  browsePage.querySelectorAll('[data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
  document.title = `${title} — pocket`;
  return true;
}
function renderDetail(app) {
  document.title = `${app.name} — pocket`;
  const related = apps.filter(item => item.id !== app.id && (item.category === app.category || item.type === app.type)).slice(0, 3);
  detailPage.innerHTML = `<button class="detail-back" id="detail-back">← <span>Keşfet'e dön</span></button>
    <div class="detail-breadcrumb">POCKET <span>/</span> ${app.category.toLocaleUpperCase('tr')} <span>/</span> ${app.name.toLocaleUpperCase('tr')}</div>
    <div class="detail-hero"><div class="detail-intro"><div class="detail-app-icon" style="background:${app.color}">${app.icon}</div><div class="detail-eyebrow">✳ &nbsp; EDİTÖRÜN SEÇİMİ</div><h1>${app.name}<span>.</span></h1><p class="detail-subtitle">${app.subtitle}</p><p class="detail-lead">${app.description}</p><button class="save-app" id="save-app" aria-pressed="false">♡ &nbsp; Listeme ekle</button><p class="detail-footnote" id="save-message" aria-live="polite">Pocket koleksiyonundan bir keşif.</p></div><div class="detail-cover" style="background-image:linear-gradient(0deg, rgba(22,37,27,.4), transparent 60%),url('${app.art}')"><div><small>${app.kicker}</small><strong>${app.artLabel}</strong></div></div></div>
    <div class="detail-facts"><div><strong>★ ${app.rating}</strong><span>POCKET PUANI</span></div><div><strong>${app.category}</strong><span>KATEGORİ</span></div><div><strong>${app.type === 'Oyunlar' ? 'Oyun' : 'Uygulama'}</strong><span>KOLEKSİYON</span></div><div><strong>✳ Seçildi</strong><span>POCKET EDİTÖRLERİ</span></div></div>
    <div class="detail-story"><div><div class="section-kicker">BİRAZ DAHA YAKINDAN</div><h2>Güzel bir keşif.</h2><p>${app.description}</p><p>Günlük hayatında kendine küçük bir alan açmak için özenle seçildi. Acele etmeden keşfet, sana iyi gelenleri bir araya getir.</p><div class="detail-tags"><button data-category="${app.category}">${app.category}</button><button data-route="${app.type === 'Oyunlar' ? 'games' : 'apps'}">${app.type}</button><button data-route="collections">Editör seçimi</button></div></div><aside><span>✳</span><small>POCKET'TAN BİR NOT</small><strong>İyi şeyler, küçük keşiflerle başlar.</strong><p>Seveceğini düşündüğümüz şeyleri bir araya getiriyoruz.</p></aside></div>
    <div class="detail-related"><div class="section-kicker">KEŞFETMEYE DEVAM ET</div><h2>Bunlara da bir bak <span>✳</span></h2><div class="related-grid">${related.map(item => `<button class="related-card" data-related="${item.id}"><span class="related-icon" style="background:${item.color}">${item.icon}</span><span><strong>${item.name}</strong><small>${item.subtitle}</small></span><span class="related-arrow">↗</span></button>`).join('')}</div></div><footer><span>© 2026 pocket. İyi ki keşfetmişiz.</span><span>Özenle seçildi <b>✳</b></span></footer>`;
  document.querySelector('#detail-back').addEventListener('click', () => navigate(''));
  detailPage.querySelectorAll('[data-related]').forEach(button => button.addEventListener('click', () => navigate(`app/${button.dataset.related}`)));
  detailPage.querySelectorAll('[data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
  detailPage.querySelector('[data-category]').addEventListener('click', () => navigate(navRoute(app.category)));
  const saveButton = document.querySelector('#save-app');
  const updateSaved = () => { const active = readSaved().includes(app.id); saveButton.setAttribute('aria-pressed', String(active)); saveButton.textContent = active ? '♥  Listene eklendi' : '♡  Listeme ekle'; };
  updateSaved();
  saveButton.addEventListener('click', () => {
    const current = readSaved();
    const next = current.includes(app.id) ? current.filter(id => id !== app.id) : [...current, app.id];
    try { localStorage.setItem('pocket-saved', JSON.stringify(next)); updateSaved(); document.querySelector('#save-message').textContent = 'Pocket koleksiyonundan bir keşif.'; }
    catch { document.querySelector('#save-message').textContent = 'Kaydedilemedi. Tarayıcı ayarlarını kontrol edip tekrar dene.'; }
  });
}
function renderRoute(scroll = true) {
  const route = location.hash.slice(1);
  const match = route.match(/^app\/([a-z]+)$/);
  const app = match && apps.find(item => item.id === match[1]);
  homePage.hidden = Boolean(route); browsePage.hidden = true; detailPage.hidden = true;
  if (app) { detailPage.hidden = false; search.value = ''; renderDetail(app); }
  else if (route && renderBrowse(route)) browsePage.hidden = false;
  else { homePage.hidden = false; search.value = ''; setActive('Tümü'); document.title = 'pocket — İyi uygulamalar, iyi günler'; renderHome(); }
  if (scroll) {
    window.scrollTo(0, 0);
    const heading = document.querySelector('#detail-page:not([hidden]) h1, #browse-page:not([hidden]) h1, #home-page:not([hidden]) h1');
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }
}
window.addEventListener('hashchange', () => renderRoute());
document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => navigate(navRoute(button.dataset.filter))));
document.querySelectorAll('.tab').forEach(button => button.addEventListener('click', () => {
  sort = button.dataset.sort;
  document.querySelectorAll('.tab').forEach(tab => { const active = tab === button; tab.classList.toggle('active', active); tab.setAttribute('aria-pressed', String(active)); });
  renderHome();
}));
search.addEventListener('input', () => {
  const value = search.value;
  if (!value.trim() && !location.hash.startsWith('#search/')) return;
  const target = location.origin + location.pathname + location.search + (value.trim() ? `#search/${encodeURIComponent(value)}` : '');
  if (value.trim() && !location.hash.startsWith('#search/')) history.pushState(null, '', target);
  else history.replaceState(null, '', target);
  renderRoute(false);
  search.focus();
});
document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); } });
document.querySelector('#show-all').addEventListener('click', () => { expanded = true; renderHome(true); });
document.querySelector('#clear-filter').addEventListener('click', () => navigate(''));
document.querySelector('[data-app="roam"]').addEventListener('click', () => navigate('app/roam'));
document.querySelector('#collection-button').addEventListener('click', () => navigate('collections'));
document.querySelector('#all-collections').addEventListener('click', () => navigate('collections'));
const homeCollectionsGrid = document.querySelector('#home-collections-grid');
homeCollectionsGrid.innerHTML = collections.map(collectionCard).join('');
homeCollectionsGrid.querySelectorAll('[data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
document.querySelector('#side-discover').addEventListener('click', () => navigate(''));
renderRoute(false);
