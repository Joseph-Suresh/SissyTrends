/* ═══════════════════════════════════════════════════════
   AUTROINDIE — Shared JavaScript
   Heritage · Modern · Curated
═══════════════════════════════════════════════════════ */

// ── Page loader ──
window.addEventListener('load', () => {
  const loader = document.getElementById('pageLoader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 1200);
});

// ── Navbar scroll ──
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ── Mobile menu toggle ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    if (mobileClose) {
      mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  }

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(r => revealObserver.observe(r));

  // ── Toast ──
  window.wishlistCount = parseInt(sessionStorage.getItem('ai_wishlist') || '0');
  const badge = document.getElementById('wishlistBadge');
  if (badge) badge.textContent = wishlistCount;
});

// ── Wishlist ──
function addToWishlist(name) {
  window.wishlistCount = (window.wishlistCount || 0) + 1;
  sessionStorage.setItem('ai_wishlist', wishlistCount);
  const badge = document.getElementById('wishlistBadge');
  if (badge) {
    badge.textContent = wishlistCount;
    badge.classList.add('heart-pop');
    setTimeout(() => badge.classList.remove('heart-pop'), 400);
  }
  const toast = document.getElementById('toast');
  if (toast) {
    toast.innerHTML = `❤ ${name ? '"' + name + '"' : 'Item'} added to wishlist`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  }
}

// ── Quick-view modal ──
function openModal(fabric, name, desc, price, imgUrl) {
  document.getElementById('modalFabric').textContent = fabric;
  document.getElementById('modalName').textContent = name;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalPrice').textContent = price;
  const img = document.getElementById('modalImgEl');
  if (img) { img.src = imgUrl; img.alt = name; }
  document.getElementById('modalNameHidden').textContent = name;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(e) {
  if (!e || e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Products data (localStorage) ──
const STORE_KEY = 'autroindie_products_v2';

function getProducts() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || getDefaultProducts();
  } catch { return getDefaultProducts(); }
}
function saveProducts(products) {
  localStorage.setItem(STORE_KEY, JSON.stringify(products));
}

function getDefaultProducts() {
  return [
    {
      id: 1, name: 'Crimson Kanjivaram Silk',
      category: 'sarees', fabric: 'Kanjivaram Silk', price: 24500,
      badge: 'New Arrival',
      img: '../Images/Saree1.jpeg',
      desc: 'Draped in centuries of Kanchipuram artisanship — this deep crimson silk speaks the language of celebration and feminine grace. Crafted for women who embrace timeless elegance with modern confidence.',
      occasion: 'bridal'
    },
    {
      id: 2, name: 'The Golden Thread',
      category: 'sarees', fabric: 'Banarasi Weave', price: 19800,
      badge: 'Heritage',
      img: '../Images/saree2.jpeg',
      desc: 'Where Banaras lives in every zari — ivory and gold in perfect conversation. A masterpiece for the wedding guest who wants to be unforgettable.',
      occasion: 'wedding'
    },
    {
      id: 3, name: 'Ivory Elegance',
      category: 'sarees', fabric: 'Soft Silk', price: 16400,
      badge: 'Bestseller',
      img: '../Images/saree3.jpeg',
      desc: 'Pure ivory grace — a saree that carries the quiet confidence of a woman who knows her worth. Soft, luminous, and endlessly elegant.',
      occasion: 'festive'
    },
    {
      id: 4, name: 'Velvet Vermilion',
      category: 'sarees', fabric: 'Velvet Silk', price: 22000,
      badge: "Editor's Pick",
      img: '../Images/V Saree 1.jpeg',
      desc: 'Deep and luxurious — velvet silk in a shade that commands every room. For the woman who wears her culture like armour and her grace like armour too.',
      occasion: 'party'
    },
    {
      id: 5, name: 'Heritage Velvet',
      category: 'sarees', fabric: 'Velvet Weave', price: 18500,
      badge: 'New',
      img: '../Images/V Saree 2.jpeg',
      desc: 'Rich heritage woven into every thread — a saree that bridges the grandeur of the past with the poise of the present.',
      occasion: 'bridal'
    },
    {
      id: 6, name: 'Regal Drape',
      category: 'sarees', fabric: 'Velvet Cotton', price: 14200,
      badge: 'Trending',
      img: '../Images/V Saree 3.jpeg',
      desc: 'Regal without trying, warm without effort — the saree for women who carry their stories with effortless poise.',
      occasion: 'wedding'
    },
    {
      id: 7, name: 'Deep Velvet Dream',
      category: 'sarees', fabric: 'Premium Velvet', price: 20800,
      badge: 'Curated',
      img: '../Images/V Saree 4.jpeg',
      desc: 'A dream in deep velvet — this drape belongs to the woman who turns every occasion into a memory.',
      occasion: 'festive'
    },
    {
      id: 8, name: 'Heart of Gold Set',
      category: 'jewellery', type: 'Necklace Set', price: 3800,
      badge: 'Bestseller',
      img: '../Images/Imitation jewels/Heartin on Saree.jpeg',
      desc: 'Golden hearts in a delicate setting — this set pairs beautifully with both contemporary and traditional sarees, adding warmth to every look.',
      occasion: 'festive'
    },
    {
      id: 9, name: 'Stone Elegance Set',
      category: 'jewellery', type: 'Statement Set', price: 4500,
      badge: 'New',
      img: '../Images/Imitation jewels/Heartin stones .jpeg',
      desc: 'Richly embellished with hand-set stones, this set elevates your silhouette from beautiful to breathtaking. The perfect companion for Kanjivaram and Banarasi drapes.',
      occasion: 'bridal'
    },
    {
      id: 10, name: 'Pearl Classic Earrings',
      category: 'jewellery', type: 'Earrings', price: 1800,
      badge: "Editor's Pick",
      img: '../Images/Imitation jewels/Pearl ear.jpeg',
      desc: 'Timeless pearl drops in an antique setting — the earring that works with every occasion, every saree, every version of you.',
      occasion: 'casual'
    },
    {
      id: 11, name: 'Geometric Temple Set',
      category: 'jewellery', type: 'Full Set', price: 5200,
      badge: 'Trending',
      img: '../Images/Imitation jewels/Squares.jpeg',
      desc: 'Bold geometric forms meet temple jewellery — a set that makes an architectural statement and complements the richness of silk sarees.',
      occasion: 'wedding'
    },
    {
      id: 12, name: 'Royal Grand Set',
      category: 'jewellery', type: 'Bridal Set', price: 6800,
      badge: 'Bridal',
      img: '../Images/Imitation jewels/WhatsApp Image 2026-03-04 at 19.29.31.jpeg',
      desc: 'A complete bridal jewellery ensemble crafted for the woman entering forever — grand, golden, and full of intention.',
      occasion: 'bridal'
    },
    {
      id: 13, name: 'Festival Diya',
      category: 'decor', type: 'Decorative', price: 980,
      badge: 'Festive',
      img: '../Images/Decorative handcrafts/Diya.webp',
      desc: 'Hand-crafted festive diya — a warm glow that transforms any space into a celebration. Perfect for Diwali gifting or home décor.',
      occasion: 'festive'
    },
  ];
}

// ── Render product card ──
function renderProductCard(product, delay = 0, fromPages = false) {
  const prefix = fromPages ? '../' : '';
  const waText = encodeURIComponent(`Hi AutroIndie! I'd love to order: ${product.name} (₹${product.price.toLocaleString()}). Can you help me?`);
  const imgSrc = product.img.startsWith('../') && fromPages
    ? product.img
    : product.img.startsWith('../')
    ? product.img
    : product.img;

  return `
    <div class="product-card reveal" style="transition-delay:${delay}s"
         onclick="openModal('${(product.fabric || product.type || product.category)}','${product.name}','${product.desc.replace(/'/g,"\\'")}','₹${product.price.toLocaleString()}','${imgSrc}')">
      <div class="img-wrap">
        <img src="${imgSrc}" alt="${product.name}" loading="lazy"
             onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#EAD9C4,#E8C5C0)';this.parentElement.style.height='260px';this.parentElement.style.display='flex';this.parentElement.style.alignItems='center';this.parentElement.style.justifyContent='center'"/>
      </div>
      <div class="card-body">
        <div class="card-badge">${product.badge || product.fabric || product.type}</div>
        <div class="card-name">${product.name}</div>
        <p class="card-desc">${(product.desc || '').substring(0, 72)}…</p>
        <div class="card-price">₹${product.price.toLocaleString()}</div>
        <div class="card-actions">
          <button class="btn-primary" style="width:100%;justify-content:center;padding:11px;"
            onclick="event.stopPropagation();openModal('${(product.fabric || product.type || product.category)}','${product.name}','${product.desc.replace(/'/g,"\\'")}','₹${product.price.toLocaleString()}','${imgSrc}')">
            <span>Quick View</span> <span class="arrow">→</span>
          </button>
          <a href="https://wa.me/919876543210?text=${waText}" target="_blank" onclick="event.stopPropagation()">
            <button class="btn-wa" style="width:100%;padding:10px;">
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.112 1.528 5.84L.057 23.5l5.797-1.499A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.854 0-3.6-.497-5.11-1.367l-.366-.218-3.44.889.921-3.32-.239-.384A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              WhatsApp Order
            </button>
          </a>
        </div>
      </div>
    </div>`;
}

// ── Contact form → WhatsApp ──
function sendViaWhatsApp() {
  const name  = document.getElementById('cName')?.value  || 'A visitor';
  const phone = document.getElementById('cPhone')?.value || '';
  const msg   = document.getElementById('cMsg')?.value   || '';
  const occ   = document.getElementById('cOccasion')?.value || '';
  const text  = encodeURIComponent(`🌺 Hello AutroIndie!\n\nName: ${name}\nPhone: ${phone}${occ ? '\nOccasion: ' + occ : ''}\nMessage: ${msg}`);
  window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
}

// ── Shared nav (pages use relative paths ../../) ──
function injectNav(activePage, isRoot) {
  const base = isRoot ? '' : '../';
  const pages = [
    { href: base + 'index.html',            label: 'Home' },
    { href: base + 'pages/collections.html',label: 'Collections' },
    { href: base + 'pages/categories.html', label: 'Categories' },
    { href: base + 'pages/heritage.html',   label: 'Heritage' },
    { href: base + 'pages/contact.html',    label: 'Contact' },
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" class="${p.label === activePage ? 'active' : ''}">${p.label}</a></li>`
  ).join('');

  const mobileLinks = pages.map(p =>
    `<a href="${p.href}">${p.label}</a>`
  ).join('');

  return `
  <!-- PAGE LOADER -->
  <div class="page-loader" id="pageLoader">
    <div class="loader-logo">AutroIndie</div>
    <div class="loader-bar"></div>
    <div class="loader-sub">Curating your experience</div>
  </div>

  <!-- TOAST -->
  <div class="toast" id="toast"></div>

  <!-- QUICK VIEW MODAL -->
  <div class="modal-overlay" id="modalOverlay" onclick="closeModal(event)">
    <div class="modal-box">
      <div class="modal-img">
        <img id="modalImgEl" src="" alt="" style="width:100%;height:100%;object-fit:cover;display:block;min-height:360px"/>
      </div>
      <div class="modal-body">
        <button class="modal-close" onclick="closeModal()">✕</button>
        <div style="font-family:var(--font-body);font-size:9.5px;letter-spacing:3px;text-transform:uppercase;color:var(--gold);margin-bottom:6px" id="modalFabric"></div>
        <div style="font-family:var(--font-display);font-size:1.6rem;font-weight:400;color:var(--maroon-deep);line-height:1.2;margin-bottom:10px" id="modalName"></div>
        <p style="font-family:var(--font-body);font-size:13px;font-weight:300;line-height:1.9;color:var(--taupe);margin-bottom:18px" id="modalDesc"></p>
        <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--maroon);margin-bottom:24px" id="modalPrice"></div>
        <input type="hidden" id="modalNameHidden"/>
        <div style="display:flex;flex-direction:column;gap:10px">
          <button class="btn-primary" style="width:100%;justify-content:center;"
            onclick="addToWishlist(document.getElementById('modalNameHidden').value);closeModal()">
            <span>Add to Wishlist</span> <span>♡</span>
          </button>
          <a href="https://wa.me/919876543210?text=Hi%20AutroIndie!%20I%27m%20interested%20in%20this%20piece." target="_blank">
            <button class="btn-wa" style="width:100%;justify-content:center;">
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.112 1.528 5.84L.057 23.5l5.797-1.499A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.854 0-3.6-.497-5.11-1.367l-.366-.218-3.44.889.921-3.32-.239-.384A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              Enquire on WhatsApp
            </button>
          </a>
        </div>
      </div>
    </div>
  </div>

  <!-- MOBILE MENU -->
  <div class="mobile-menu" id="mobileMenu">
    <button class="mobile-menu-close" id="mobileClose">✕</button>
    ${mobileLinks}
    <a href="${base}pages/matcher.html" class="nav-special">✦ Saree Personality Matcher</a>
  </div>

  <!-- NAVBAR -->
  <nav id="navbar">
    <div class="nav-inner">
      <a href="${base}index.html" class="nav-logo">
        <span class="nav-logo-name">AutroIndie</span>
        <span class="nav-logo-sub">Heritage · Modern · Curated</span>
      </a>
      <ul class="nav-links">${links}
        <li><a href="${base}pages/matcher.html" class="nav-special">✦ Saree Personality Matcher</a></li>
      </ul>
      <div class="nav-actions">
        <button class="nav-icon-btn" title="Wishlist" onclick="addToWishlist()">♡<span class="nav-badge" id="wishlistBadge">0</span></button>
        <button class="nav-hamburger" id="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>`;
}

// ── Shared footer ──
function injectFooter(isRoot) {
  const base = isRoot ? '' : '../';
  return `
  <footer>
    <div class="footer-inner">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-name">AutroIndie</div>
          <div class="footer-brand-sub">Heritage · Modern · Curated</div>
          <p class="footer-about">A curated luxury boutique celebrating India's textile heritage through handpicked sarees, premium imitation jewellery, and complete styled looks — for women who wear culture with confidence.</p>
          <div class="footer-socials">
            <a href="https://wa.me/919876543210" target="_blank" class="footer-social" title="WhatsApp">💬</a>
            <a href="https://instagram.com/autroindie" target="_blank" class="footer-social" title="Instagram">📸</a>
            <a href="#" class="footer-social" title="Facebook">f</a>
            <a href="#" class="footer-social" title="Pinterest">P</a>
          </div>
          <div class="footer-newsletter">
            <p class="footer-newsletter-label">Style Updates</p>
            <div class="footer-newsletter-row">
              <input type="email" placeholder="your@email.com"/>
              <button>→</button>
            </div>
          </div>
        </div>
        <div>
          <p class="footer-heading">Collections</p>
          <ul class="footer-links">
            <li><a href="${base}pages/collections.html">All Products</a></li>
            <li><a href="${base}pages/categories.html?cat=sarees">Sarees</a></li>
            <li><a href="${base}pages/categories.html?cat=jewellery">Jewellery</a></li>
            <li><a href="${base}pages/categories.html?cat=decor">Décor</a></li>
            <li><a href="${base}pages/matcher.html">Saree Matcher</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-heading">Information</p>
          <ul class="footer-links">
            <li><a href="${base}pages/heritage.html">Our Story</a></li>
            <li><a href="${base}pages/contact.html">Contact Us</a></li>
            <li><a href="#">Styling Guide</a></li>
            <li><a href="#">Care Instructions</a></li>
            <li><a href="#">Returns Policy</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-heading">Royal Policies</p>
          <div class="footer-policies">
            <span>✦ Free shipping above ₹999</span>
            <span>✦ Cash on delivery available</span>
            <span>✦ Easy returns within 7 days</span>
            <span>✦ Authentic handcrafted items</span>
            <span>✦ Mon–Sat · 10am – 7pm IST</span>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 AutroIndie. All rights reserved.</p>
        <em>Crafted with love for Indian women everywhere</em>
      </div>
    </div>
  </footer>
  <a href="https://wa.me/919876543210?text=Hi%20AutroIndie!%20I%27d%20love%20help%20finding%20the%20perfect%20saree." target="_blank" class="float-wa" title="Chat with our stylist">
    <svg fill="white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.112 1.528 5.84L.057 23.5l5.797-1.499A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.854 0-3.6-.497-5.11-1.367l-.366-.218-3.44.889.921-3.32-.239-.384A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
  </a>`;
}
