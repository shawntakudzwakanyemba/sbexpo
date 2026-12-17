/* ===== SB EXPO INTERNATIONAL — shared scripts ===== */

// Shared footer markup injected into #footer on every page
const footerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="brand">
          <img class="brand-logo" src="images/sb-expo-international-wordmark-light.png" alt="SB Expo International">
        </a>
        <p class="desc">Designing and building world-class exhibition stands that command attention and drive results.</p>
      </div>
      <div>
        <h4>Navigation</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="portfolio.html">Portfolio &amp; Downloads</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <div class="ci"><span class="accent">◉</span> 28 Vanpraagh Road, Milton Park, Harare</div>
        <div class="ci"><span class="accent">✉</span> <a href="mailto:benbevenie@gmail.com">benbevenie@gmail.com</a></div>
        <div class="ci"><span class="accent">✆</span> <a href="tel:+263772351172">0772 351 172</a></div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 SB Expo International. All rights reserved.</span>
      <span>WhatsApp · benbevenie@gmail.com</span>
    </div>
  </div>
</footer>`;

const footerMount = document.getElementById('footer');
if (footerMount) footerMount.innerHTML = footerHTML;

// Sticky header background on scroll
const header = document.getElementById('header');
const onScroll = () => {
  if (!header) return;
  if (window.scrollY > 30) header.classList.add('scrolled');
  else if (!header.classList.contains('keep-solid')) {
    // pages that load already-solid keep it; home toggles
    if (header.dataset.toggle !== 'false') header.classList.remove('scrolled');
  }
};
// Only the home hero starts transparent; other pages keep .scrolled
if (header && header.classList.contains('scrolled')) header.dataset.toggle = 'false';
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// Scroll reveal animations
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 70 + 'ms';
  io.observe(el);
});
