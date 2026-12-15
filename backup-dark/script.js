// コピーライトの年
document.getElementById('year').textContent = new Date().getFullYear();

// ハンバーガーメニュー
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  nav.classList.toggle('is-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// スクロール時のヘッダー影・トップへ戻るボタン
const header = document.querySelector('.header');
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 10);
  toTop.classList.toggle('is-show', y > 500);
}, { passive: true });

// スクロールでフェードイン
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-in').forEach((el) => io.observe(el));

// お問い合わせフォーム（デモ：実際の送信先は未設定）
const form = document.getElementById('contact-form');
const status = form.querySelector('.form__status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const ok = field.value.trim() !== '' && field.checkValidity();
    field.classList.toggle('is-invalid', !ok);
    if (!ok) valid = false;
  });

  status.className = 'form__status';
  if (!valid) {
    status.textContent = '未入力または正しくない項目があります。';
    status.classList.add('is-error');
    return;
  }
  status.textContent = 'お問い合わせありがとうございます。内容を確認のうえご連絡いたします。';
  status.classList.add('is-success');
  form.reset();
});
