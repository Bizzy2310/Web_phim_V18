'use strict';

function isV18Home() {
  return !location.hash || ['home', 'sponsor', 'info', 'main'].includes(location.hash.slice(1).split('?')[0]);
}

function v18Header() {
  const a = V18.assets['3125:43045'];
  return `<div class="v18-header"><a class="v18-logo" href="#home" aria-label="Rạp Đêm — Trang chủ"><strong class="v18-wordmark">▰  RẠP ĐÊM</strong></a><nav class="v18-navigation" aria-label="Danh mục phim"><a href="#home" aria-current="page">Trang chủ</a><a href="#search?type=single">Phim lẻ</a><a href="#search?type=series">Phim bộ</a><a href="#categories">Thể loại ⌄</a></nav><div class="v18-tools"><button type="button" data-v18-focus aria-label="Tìm kiếm phim">${pic(a.imgTimKim)}</button><a href="#saved" aria-label="Phim đã lưu">${pic(a.imgBookmark02)}</a></div></div>`;
}

function v18Image(image, alt = '') {
  return `<span class="v18-artwork" aria-hidden="${!alt}"><img src="${esc(image.src)}" alt="${esc(alt)}" style="width:${image.width};height:${image.height};left:${image.left};top:${image.top}" loading="lazy"></span>`;
}

function v18Banner(banner, format) {
  return `<aside class="v18-partner v18-partner-${format}" aria-label="Tài trợ ${esc(banner.brand)}">${v18Image(banner)}<div class="v18-partner-copy"><span class="v18-partner-label">TÀI TRỢ</span><strong>${esc(banner.brand)}</strong><p>${esc(banner.message)}</p></div>${banner.cta ? `<button class="v18-partner-cta" data-v18-partner="${esc(banner.brand)}">${esc(banner.cta)}</button>` : ''}</aside>`;
}

function v18Card(movie) {
  return `<a class="v18-movie" href="${movieLink(movie)}" title="${esc(movie.title)}"><div class="v18-poster"><div class="v18-poster-inner">${v18Image(movie.crop, movie.title)}</div></div><h3>${esc(movie.title)}</h3><p>${esc(movie.english)}</p></a>`;
}

function v18Footer() {
  return `<footer class="v18-footer"><div class="v18-footer-columns"><div class="v18-brand"><strong class="v18-wordmark">▰  RẠP ĐÊM</strong><p>Khám phá phim hay cho mọi tối.</p></div><div><h3>Khám phá</h3><a href="#home">Mới cập nhật</a><a href="#search?type=single">Phim lẻ</a><a href="#search?type=series">Phim bộ</a><a href="#categories">Thể loại</a></div><div><h3>Hỗ trợ &amp; chính sách</h3>${['Trung tâm hỗ trợ', 'Góp ý & báo lỗi', 'Điều khoản sử dụng', 'Chính sách riêng tư'].map(t => `<a href="#info?title=${encodeURIComponent(t)}">${esc(t)}</a>`).join('')}</div><div><h3>Hợp tác quảng cáo</h3><a href="#info?title=Liên%20hệ%20hợp%20tác">Liên hệ hợp tác</a></div></div><p class="v18-copyright">© 2026 Rạp Đêm.</p></footer>`;
}

function v18Home() {
  document.body.className = 'v18-home';
  const query = new URLSearchParams(location.hash.split('?')[1] || '');
  const filter = query.get('filter') || 'all';
  const filters = [['all', 'Tất cả'], ['action', 'Hành động'], ['scifi', 'Viễn tưởng'], ['romance', 'Tình cảm'], ['drama', 'Tâm lý'], ['series', 'Phim bộ']];
  const groups = { action: [2, 4], scifi: [4], romance: [5], drama: [3, 5], series: [3] };
  const sections = V18.sections.filter((_, i) => !groups[filter] || groups[filter].includes(i));
  const searchIcon = V18.assets['3125:43093'].imgKinhLup;
  return `<div class="v18-shell"><div class="v18-rail" aria-label="Tài trợ bên trái">${V18.rails[0].map(b => v18Banner(b, 'tall')).join('')}</div><div class="v18-center"><div class="v18-top-partners">${V18.top.map(b => v18Banner(b, 'wide')).join('')}</div><section class="v18-finder" aria-labelledby="v18-title"><p class="v18-eyebrow">TÌM PHIM</p><h1 id="v18-title">Tối nay xem gì?</h1><p class="v18-intro">Nhập tên phim hoặc chọn thể loại bên dưới.</p><form class="v18-search search" role="search"><span class="v18-search-symbol">${pic(searchIcon)}</span><input id="v18Search" type="search" name="q" placeholder="Tìm phim, diễn viên, thể loại..." aria-label="Tìm phim" autocomplete="off"><button type="submit">Tìm phim</button></form><nav class="v18-filters" aria-label="Lọc nhanh">${filters.map(([key, label]) => `<a href="#home?filter=${key}" class="${key === filter ? 'active' : ''}" ${key === filter ? 'aria-current="true"' : ''}>${label}</a>`).join('')}</nav></section><div class="v18-sections">${sections.map(s => `<section class="v18-section" aria-labelledby="v18-${s.id.replace(':', '-')}"><div class="v18-section-heading"><h2 id="v18-${s.id.replace(':', '-')}">${esc(s.title)}</h2><a href="#search?section=${s.sourceSection}" aria-label="Xem tất cả ${esc(s.title)}">Xem tất cả →</a></div><div class="v18-movies">${s.movies.map(v18Card).join('')}</div>${v18Banner(s.banner, 'strip')}</section>`).join('')}</div>${v18Footer()}</div><div class="v18-rail" aria-label="Tài trợ bên phải">${V18.rails[1].map(b => v18Banner(b, 'tall')).join('')}</div></div>`;
}

document.addEventListener('click', event => {
  if (event.target.closest('[data-v18-focus]')) document.querySelector('#v18Search')?.focus();
  const partner = event.target.closest('[data-v18-partner]');
  if (partner) showDialog(partner.dataset.v18Partner, 'Mẫu tài trợ trong thiết kế Rạp Đêm. Liên kết của nhà tài trợ sẽ được bổ sung khi chương trình bắt đầu.');
});
