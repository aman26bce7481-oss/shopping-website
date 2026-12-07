const products = [
  ['1', 'Oversized Wool Coat', 'Outerwear', 248, 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=900&q=80', 'Charcoal', 'S M L XL', 'Core Edit', 4.9, true],
  ['2', 'Relaxed Linen Shirt', 'Tops', 88, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80', 'Bone', 'XS S M L', 'Summer Studio', 4.8, true],
  ['3', 'Wide Leg Trousers', 'Bottoms', 128, 'https://images.unsplash.com/photo-1506629905607-d9b1c24d4e1e?auto=format&fit=crop&w=900&q=80', 'Black', 'S M L XL', 'Core Edit', 4.7, true],
  ['4', 'Sculpted Leather Bag', 'Accessories', 196, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80', 'Espresso', 'One size', 'Objects', 4.9, false],
  ['5', 'Cotton Rib Tank', 'Tops', 54, 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=80', 'Ecru', 'XS S M L', 'Everyday', 4.6, true],
  ['6', 'Technical Shell Jacket', 'Outerwear', 178, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80', 'Olive', 'S M L XL', 'Movement', 4.8, false],
  ['7', 'Merino Crewneck', 'Tops', 110, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80', 'Stone', 'S M L', 'Core Edit', 4.7, true],
  ['8', 'Straight Denim', 'Bottoms', 118, 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80', 'Washed blue', '28 30 32 34', 'Denim', 4.8, false],
  ['9', 'Cropped Puffer', 'Outerwear', 210, 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=900&q=80', 'Black', 'XS S M L', 'Winter 25', 4.9, false],
  ['10', 'Silk Slip Dress', 'Dresses', 164, 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80', 'Ink', 'XS S M L', 'After Dark', 4.8, true],
  ['11', 'Canvas Weekender', 'Accessories', 142, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', 'Natural', 'One size', 'Objects', 4.6, false],
  ['12', 'Fine Knit Polo', 'Tops', 96, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80', 'Oat', 'S M L XL', 'Summer Studio', 4.7, true],
  ['13', 'Utility Overshirt', 'Outerwear', 156, 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=900&q=80', 'Khaki', 'S M L', 'Movement', 4.6, false],
  ['14', 'Pleated Midi Skirt', 'Bottoms', 124, 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=80', 'Black', 'XS S M L', 'After Dark', 4.8, true],
  ['15', 'Minimal Runner', 'Accessories', 132, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 'White', '36 37 38 39 40', 'Movement', 4.7, false],
  ['16', 'Heavyweight Hoodie', 'Tops', 92, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80', 'Grey', 'S M L XL', 'Everyday', 4.9, true],
  ['17', 'Tailored Blazer', 'Outerwear', 220, 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80', 'Black', 'S M L', 'Core Edit', 4.8, false],
  ['18', 'Pleated Shorts', 'Bottoms', 84, 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80', 'Sand', 'XS S M L', 'Summer Studio', 4.5, true],
  ['19', 'Ribbed Beanie', 'Accessories', 42, 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=900&q=80', 'Rust', 'One size', 'Winter 25', 4.6, false],
  ['20', 'Flowy Cotton Dress', 'Dresses', 146, 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80', 'White', 'XS S M L', 'Summer Studio', 4.8, true],
  ['21', 'Cropped Cardigan', 'Tops', 108, 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=80', 'Moss', 'XS S M L', 'Everyday', 4.7, false],
  ['22', 'Leather Chelsea Boot', 'Accessories', 238, 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=80', 'Black', '36 37 38 39 40', 'Objects', 4.9, false],
  ['23', 'Drawstring Cargo', 'Bottoms', 136, 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'Graphite', 'S M L XL', 'Movement', 4.6, false],
  ['24', 'Structured Mini Tote', 'Accessories', 118, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80', 'Cream', 'One size', 'Objects', 4.8, false]
].map(p => ({
  id: p[0],
  name: p[1],
  category: p[2],
  price: p[3],
  image: p[4],
  color: p[5],
  sizes: p[6].split(' '),
  collection: p[7],
  rating: p[8],
  new: p[9]
}));
const money = n => '$' + n.toLocaleString('en-US', {
  minimumFractionDigits: 2
});
const get = k => JSON.parse(localStorage.getItem(k) || '[]');
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));

function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style = 'position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#f2eee8;color:#151515;padding:13px 20px;z-index:50;font-size:13px';
    document.body.append(t)
  }
  t.textContent = msg;
  t.hidden = false;
  setTimeout(() => t.hidden = true, 2200)
}

function counts() {
  const c = get('cart');
  document.querySelectorAll('[data-cart-count]').forEach(x => {
    x.textContent = c.reduce((a, b) => a + b.qty, 0);
    x.hidden = !c.length
  })
}

function add(id, size = 'M', color) {
  let c = get('cart'),
    item = c.find(x => x.id === id && x.size === size);
  item ? item.qty++ : c.push({
    id,
    size,
    color: color || products.find(p => p.id === id).color,
    qty: 1
  });
  set('cart', c);
  counts();
  toast('Added to bag');
}

function wish(id) {
  let w = get('wishlist');
  w.includes(id) ? (w = w.filter(x => x !== id), toast('Removed from wishlist')) : (w.push(id), toast('Added to wishlist'));
  set('wishlist', w);
  render();
}

function card(p) {
  const w = get('wishlist').includes(p.id);
  return `<article class="product-card"><div class="product-image"><a href="/product?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><button class="wish" onclick="wish('${p.id}')" aria-label="Wishlist">${w?'♥':'♡'}</button><button class="btn btn-light quick-add" onclick="add('${p.id}')">Quick add</button></div><div class="product-meta"><div><a class="product-name" href="/product?id=${p.id}">${p.name}</a><div class="product-colors">${p.color} · ${p.rating} ★</div></div><span class="product-price">${money(p.price)}</span></div></article>`
}

function render() {
  counts();
  let grid = document.querySelector('[data-products]');
  if (!grid) return;
  let list = [...products],
    q = new URLSearchParams(location.search).get('q'),
    cat = new URLSearchParams(location.search).get('category');
  if (q) list = list.filter(p => (p.name + ' ' + p.category + ' ' + p.collection).toLowerCase().includes(q.toLowerCase()));
  if (cat) list = list.filter(p => p.category.toLowerCase() === cat.toLowerCase() || (cat === 'New Arrivals' && p.new));
  const sort = document.querySelector('#sort')?.value;
  if (sort === 'low') list.sort((a, b) => a.price - b.price);
  if (sort === 'high') list.sort((a, b) => b.price - a.price);
  if (sort === 'new') list = list.filter(p => p.new);
  grid.innerHTML = list.length ? list.map(card).join('') : `<div class="empty" style="grid-column:1/-1"><h2>No pieces found</h2><p>Try another search or explore the full collection.</p><a class="btn" href="/shop">View all products</a></div>`;
  document.querySelector('[data-result-count]')?.replaceChildren(document.createTextNode(`${list.length} pieces`));
}

function init() {
  document.querySelectorAll('[data-products]').forEach(() => render());
  document.querySelector('#sort')?.addEventListener('change', render);
  document.querySelector('#search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    let q = document.querySelector('#search-input').value.trim();
    location.href = q ? '/shop?q=' + encodeURIComponent(q) : '/shop'
  });
  counts();
}
document.addEventListener('DOMContentLoaded', init);
