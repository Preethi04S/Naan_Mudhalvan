'use strict';

// ── Sample Data ──────────────────────────────────────────────
const FARMERS = [
  { id: 'F001', name: 'Ramu Krishnan',   phone: '9876543210', village: 'Thanjavur',   land: 8.5 },
  { id: 'F002', name: 'Selvi Murugan',   phone: '9845012345', village: 'Madurai',     land: 4.0 },
  { id: 'F003', name: 'Arjun Patel',     phone: '9901234567', village: 'Coimbatore',  land: 12.0 },
  { id: 'F004', name: 'Kavitha Raj',     phone: '9787654321', village: 'Salem',        land: 3.5 },
  { id: 'F005', name: 'Balu Sundaram',   phone: '9712345678', village: 'Tirunelveli', land: 6.0 },
  { id: 'F006', name: 'Meena Devi',      phone: '9600112233', village: 'Trichy',       land: 5.0 },
  { id: 'F007', name: 'Senthil Kumar',   phone: '9445566778', village: 'Erode',        land: 9.5 },
  { id: 'F008', name: 'Lakshmi Narayanan', phone: '9332211445', village: 'Vellore',   land: 2.5 },
];

const PRODUCTS = [
  { id: 'P001', name: 'Paddy Seeds (5kg)',       category: 'Seeds',          price: 450   },
  { id: 'P002', name: 'Maize Seeds (2kg)',        category: 'Seeds',          price: 320   },
  { id: 'P003', name: 'Sunflower Seeds (1kg)',    category: 'Seeds',          price: 280   },
  { id: 'P004', name: 'Urea Fertilizer (50kg)',   category: 'Fertilizers',    price: 800   },
  { id: 'P005', name: 'DAP Fertilizer (50kg)',    category: 'Fertilizers',    price: 1200  },
  { id: 'P006', name: 'Compost Mix (25kg)',       category: 'Fertilizers',    price: 350   },
  { id: 'P007', name: 'Neem Pesticide (1L)',      category: 'Pesticides',     price: 250   },
  { id: 'P008', name: 'Chlorpyrifos (500ml)',     category: 'Pesticides',     price: 480   },
  { id: 'P009', name: 'Drip Irrigation Kit',      category: 'Irrigation',     price: 5500  },
  { id: 'P010', name: 'Sprinkler System',         category: 'Irrigation',     price: 3800  },
  { id: 'P011', name: 'Mini Hand Tractor',        category: 'Farm Equipment', price: 45000 },
  { id: 'P012', name: 'Soil pH Tester',           category: 'Farm Equipment', price: 850   },
];

const STATUSES = ['New', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const ORDERS = [
  { id: 'AGR-0001', farmerId: 'F001', product: 'Paddy Seeds (5kg)',     amount: 2250,  date: '2026-05-01', status: 'Delivered'  },
  { id: 'AGR-0002', farmerId: 'F002', product: 'Urea Fertilizer (50kg)', amount: 4000, date: '2026-05-03', status: 'Delivered'  },
  { id: 'AGR-0003', farmerId: 'F003', product: 'Drip Irrigation Kit',   amount: 16500, date: '2026-05-05', status: 'Shipped'    },
  { id: 'AGR-0004', farmerId: 'F004', product: 'Neem Pesticide (1L)',   amount: 750,   date: '2026-05-06', status: 'Processing' },
  { id: 'AGR-0005', farmerId: 'F005', product: 'Mini Hand Tractor',     amount: 45000, date: '2026-05-08', status: 'Processing' },
  { id: 'AGR-0006', farmerId: 'F001', product: 'DAP Fertilizer (50kg)', amount: 3600,  date: '2026-05-09', status: 'Shipped'    },
  { id: 'AGR-0007', farmerId: 'F006', product: 'Maize Seeds (2kg)',     amount: 960,   date: '2026-05-10', status: 'New'        },
  { id: 'AGR-0008', farmerId: 'F007', product: 'Sprinkler System',      amount: 7600,  date: '2026-05-11', status: 'New'        },
  { id: 'AGR-0009', farmerId: 'F003', product: 'Soil pH Tester',        amount: 850,   date: '2026-05-12', status: 'Delivered'  },
  { id: 'AGR-0010', farmerId: 'F008', product: 'Compost Mix (25kg)',     amount: 1050,  date: '2026-05-12', status: 'Processing' },
];

let nextOrderId = ORDERS.length + 1;

// ── Helpers ──────────────────────────────────────────────────
function farmerById(id) { return FARMERS.find(f => f.id === id); }
function productById(id) { return PRODUCTS.find(p => p.id === id); }

function badgeClass(status) {
  return 'badge badge-' + status.toLowerCase().replace(' ', '');
}

function fmt(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function showToast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ── Navigation ───────────────────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelector(`[data-page="${name}"]`).classList.add('active');
  document.getElementById('topbar-title').textContent =
    name.charAt(0).toUpperCase() + name.slice(1);
  if (name === 'reports') renderReports();
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showPage(item.dataset.page);
    document.getElementById('sidebar').classList.remove('open');
  });
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── Render: Recent Orders (Dashboard) ───────────────────────
function renderRecentOrders() {
  const tbody = document.getElementById('recent-orders-body');
  tbody.innerHTML = ORDERS.slice(0, 6).map(o => {
    const f = farmerById(o.farmerId);
    return `<tr>
      <td><strong>${o.id}</strong></td>
      <td>${f.name}</td>
      <td>${f.village}</td>
      <td>${fmt(o.amount)}</td>
      <td>${o.date}</td>
      <td><span class="${badgeClass(o.status)}">${o.status}</span></td>
    </tr>`;
  }).join('');
}

// ── Render: Orders Table ─────────────────────────────────────
function renderOrders(list = ORDERS) {
  const tbody = document.getElementById('orders-body');
  tbody.innerHTML = list.map(o => {
    const f = farmerById(o.farmerId);
    return `<tr>
      <td><strong>${o.id}</strong></td>
      <td>${f.name}</td>
      <td>${f.village}</td>
      <td>${o.product}</td>
      <td>${fmt(o.amount)}</td>
      <td>${o.date}</td>
      <td><span class="${badgeClass(o.status)}">${o.status}</span></td>
      <td>
        <select class="btn-sm" onchange="updateStatus('${o.id}', this.value)" title="Change status">
          ${STATUSES.map(s => `<option ${s === o.status ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </td>
    </tr>`;
  }).join('');
}

function filterOrders() {
  const search = document.getElementById('order-search').value.toLowerCase();
  const status = document.getElementById('status-filter').value;
  const filtered = ORDERS.filter(o => {
    const f = farmerById(o.farmerId);
    const matchText = o.id.toLowerCase().includes(search) || f.name.toLowerCase().includes(search);
    const matchStatus = !status || o.status === status;
    return matchText && matchStatus;
  });
  renderOrders(filtered);
}

function updateStatus(orderId, newStatus) {
  const order = ORDERS.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    renderOrders();
    renderRecentOrders();
    showToast(`Order ${orderId} updated to "${newStatus}"`);
  }
}

// ── Render: Farmers ──────────────────────────────────────────
function renderFarmers(list = FARMERS) {
  const grid = document.getElementById('farmers-grid');
  grid.innerHTML = list.map(f => `
    <div class="farmer-card">
      <div class="farmer-avatar">${initials(f.name)}</div>
      <div class="farmer-name">${f.name}</div>
      <div class="farmer-detail">📍 ${f.village}</div>
      <div class="farmer-detail">📞 ${f.phone}</div>
      <div class="farmer-detail">🌾 ${f.land} Acres</div>
      <span class="farmer-tag">Active</span>
    </div>`).join('');
}

// ── Render: Products ─────────────────────────────────────────
function renderProducts(list = PRODUCTS) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-cat">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-price">${fmt(p.price)}</div>
      <button class="btn-secondary" style="margin-top:8px;font-size:0.78rem;padding:6px 12px"
        onclick="openOrderModalWithProduct('${p.id}')">Add to Order</button>
    </div>`).join('');
}

function filterProducts() {
  const cat = document.getElementById('cat-filter').value;
  const filtered = cat ? PRODUCTS.filter(p => p.category === cat) : PRODUCTS;
  renderProducts(filtered);
}

// ── Render: Reports ──────────────────────────────────────────
function renderReports() {
  const catData = [
    { label: 'Farm Equipment', pct: 78, val: '₹4.9L' },
    { label: 'Irrigation',     pct: 60, val: '₹3.8L' },
    { label: 'Fertilizers',    pct: 55, val: '₹3.4L' },
    { label: 'Seeds',          pct: 38, val: '₹2.4L' },
    { label: 'Pesticides',     pct: 22, val: '₹1.4L' },
  ];
  document.getElementById('cat-chart').innerHTML = catData.map(d => `
    <div class="hbar-row">
      <span class="hbar-label">${d.label}</span>
      <div class="hbar-track"><div class="hbar-fill" style="width:${d.pct}%"></div></div>
      <span class="hbar-val">${d.val}</span>
    </div>`).join('');

  const months = ['Jan','Feb','Mar','Apr','May'];
  const vals   = [55, 70, 48, 82, 100];
  const colors = ['#0070d2','#0070d2','#0070d2','#0070d2','#2e844a'];
  document.getElementById('timeline').innerHTML = months.map((m, i) => `
    <div class="tbar-group">
      <div class="tbar" style="height:${vals[i]}px;background:${colors[i]};border-radius:4px 4px 0 0"></div>
      <span class="tbar-label">${m}</span>
    </div>`).join('');
}

// ── New Order Modal ───────────────────────────────────────────
function populateOrderModal() {
  const farmerSel = document.getElementById('m-farmer');
  farmerSel.innerHTML = '<option value="">Select farmer…</option>' +
    FARMERS.map(f => `<option value="${f.id}">${f.name} — ${f.village}</option>`).join('');

  const prodSel = document.getElementById('m-product');
  prodSel.innerHTML = '<option value="">Select product…</option>' +
    PRODUCTS.map(p => `<option value="${p.id}">${p.name} (${fmt(p.price)})</option>`).join('');
}

function calcTotal() {
  const prodId = document.getElementById('m-product').value;
  const qty    = parseInt(document.getElementById('m-qty').value) || 1;
  const prod   = productById(prodId);
  document.getElementById('m-total').value = prod ? fmt(prod.price * qty) : '';
}

document.getElementById('m-product').addEventListener('change', calcTotal);

function openOrderModal() {
  populateOrderModal();
  document.getElementById('m-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('order-modal').classList.remove('hidden');
}

function openOrderModalWithProduct(prodId) {
  showPage('orders');
  populateOrderModal();
  document.getElementById('m-product').value = prodId;
  document.getElementById('m-date').value = new Date().toISOString().split('T')[0];
  calcTotal();
  document.getElementById('order-modal').classList.remove('hidden');
}

function closeOrderModal() { document.getElementById('order-modal').classList.add('hidden'); }

document.getElementById('new-order-btn').addEventListener('click', openOrderModal);
document.getElementById('close-modal').addEventListener('click', closeOrderModal);
document.getElementById('cancel-modal').addEventListener('click', closeOrderModal);

document.getElementById('submit-order').addEventListener('click', () => {
  const farmerId = document.getElementById('m-farmer').value;
  const prodId   = document.getElementById('m-product').value;
  const qty      = parseInt(document.getElementById('m-qty').value) || 1;
  const date     = document.getElementById('m-date').value;

  if (!farmerId || !prodId || !date) {
    showToast('Please fill all required fields.', 'error');
    return;
  }

  const prod = productById(prodId);
  const id   = `AGR-${String(nextOrderId++).padStart(4, '0')}`;
  ORDERS.unshift({ id, farmerId, product: prod.name, amount: prod.price * qty, date, status: 'New' });
  renderOrders();
  renderRecentOrders();
  closeOrderModal();
  showToast(`Order ${id} created successfully!`);
});

// ── Register Farmer Modal ─────────────────────────────────────
document.getElementById('new-farmer-btn').addEventListener('click', () => {
  document.getElementById('farmer-modal').classList.remove('hidden');
});
document.getElementById('close-farmer-modal').addEventListener('click', () => {
  document.getElementById('farmer-modal').classList.add('hidden');
});
document.getElementById('cancel-farmer-modal').addEventListener('click', () => {
  document.getElementById('farmer-modal').classList.add('hidden');
});

document.getElementById('submit-farmer').addEventListener('click', () => {
  const name    = document.getElementById('f-name').value.trim();
  const phone   = document.getElementById('f-phone').value.trim();
  const village = document.getElementById('f-village').value.trim();
  const land    = parseFloat(document.getElementById('f-land').value) || 0;

  if (!name) { showToast('Farmer name is required.', 'error'); return; }

  const id = 'F' + String(FARMERS.length + 1).padStart(3, '0');
  FARMERS.push({ id, name, phone, village, land });
  renderFarmers();
  populateOrderModal();
  document.getElementById('farmer-modal').classList.add('hidden');
  ['f-name','f-phone','f-village','f-land'].forEach(id => document.getElementById(id).value = '');
  showToast(`${name} registered successfully!`);
});

// ── Init ──────────────────────────────────────────────────────
renderRecentOrders();
renderOrders();
renderFarmers();
renderProducts();
