/* ===== MKStore script.js ===== */

// MOBILE NAV TOGGLE
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');

navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
  navToggle.classList.toggle('open');
});

/* simple CSS for open nav (added dynamically so no need to change CSS file) */
const style = document.createElement('style');
style.innerHTML = `
  #site-nav.open{display:flex;flex-direction:column;position:absolute;top:70px;right:20px;background:rgba(2,6,23,0.98);padding:12px;border-radius:8px;gap:8px;z-index:40}
  @media (min-width:761px){ #site-nav.open{display:flex;position:static;flex-direction:row;padding:0;background:transparent} }
`;
document.head.appendChild(style);


// FILTERS (category)
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.product-card').forEach(card=>{
      if(cat === 'all' || card.dataset.category === cat) card.style.display = '';
      else card.style.display = 'none';
    });
  });
});


// COLOR SELECT: change product image when clicking a color
document.querySelectorAll('.product-card').forEach(card => {
  const colors = card.querySelectorAll('.color');
  const mainImg = card.querySelector('.main-img');

  colors.forEach(c => {
    c.addEventListener('click', () => {
      // visually mark selected
      colors.forEach(x => x.classList.remove('selected'));
      c.classList.add('selected');
      // change image
      const img = c.getAttribute('data-img');
      if(img) mainImg.src = img;
    });
  });

  // Pre-select first color if exists
  if(colors.length) colors[0].click();
});


// WHATSAPP ORDER BUTTONS
// Clicking an order button will collect product name, price, chosen color and size and open WhatsApp
const orderButtons = document.querySelectorAll('.order-btn');

orderButtons.forEach(btn => {
  btn.addEventListener('click', (e)=>{
    const card = e.target.closest('.product-card');
    const name = card.dataset.name || card.querySelector('.product-title').innerText;
    const price = card.dataset.price || '';
    // chosen color (aria-label of selected color)
    const selectedColorEl = card.querySelector('.color.selected');
    const colorName = selectedColorEl ? (selectedColorEl.getAttribute('aria-label') || '') : '';
    // size
    const sizeEl = card.querySelector('.size-select');
    const size = sizeEl ? sizeEl.value : '';
    // assemble message
    let msg = `Hello MKStore, I want to order: ${name}`;
    if(colorName) msg += ` - Color: ${colorName}`;
    if(size) msg += ` - Size: ${size}`;
    if(price) msg += ` - Price: ₦${price}`;
    msg += `. I saw it on your website. Please confirm stock & delivery.`;
    // build URL (replace YOUR_NUMBER_HERE placeholder with your real number later)
    const whatsappNumber = '+2349111572363';
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    // open WhatsApp in a new tab/window
    window.open(url, '_blank');
  });
});


// small UX: close mobile nav when clicking a nav link
document.querySelectorAll('#site-nav a').forEach(a=>{
  a.addEventListener('click', ()=>{
    siteNav.classList.remove('open');
    navToggle.classList.remove('open');
  });
});