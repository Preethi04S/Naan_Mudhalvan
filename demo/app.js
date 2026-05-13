'use strict';

// ── DATA ──────────────────────────────────────────────────────
const FARMERS = [
  {id:'F001',name:'Ramu Krishnan',  phone:'9876543210',village:'Thanjavur',  region:'Thanjavur',  land:8.5, crop:'Rice',     orders:28,revenue:294500},
  {id:'F002',name:'Selvi Murugan', phone:'9845012345',village:'Madurai',    region:'Madurai',    land:4.0, crop:'Cotton',   orders:22,revenue:176200},
  {id:'F003',name:'Arjun Patel',   phone:'9901234567',village:'Coimbatore', region:'Coimbatore', land:12.0,crop:'Maize',    orders:34,revenue:382000},
  {id:'F004',name:'Kavitha Raj',   phone:'9787654321',village:'Salem',      region:'Salem',      land:3.5, crop:'Sugarcane',orders:15,revenue:98500},
  {id:'F005',name:'Balu Sundaram', phone:'9712345678',village:'Tirunelveli',region:'Tirunelveli',land:6.0, crop:'Groundnut',orders:18,revenue:142800},
  {id:'F006',name:'Meena Devi',    phone:'9600112233',village:'Trichy',     region:'Trichy',     land:5.0, crop:'Rice',     orders:12,revenue:86400},
  {id:'F007',name:'Senthil Kumar', phone:'9445566778',village:'Erode',      region:'Erode',      land:9.5, crop:'Cotton',   orders:20,revenue:158600},
  {id:'F008',name:'Lakshmi N',     phone:'9332211445',village:'Vellore',    region:'Salem',      land:2.5, crop:'Maize',    orders:9, revenue:62100},
  {id:'F009',name:'Murugesan P',   phone:'9876001234',village:'Nagercoil',  region:'Tirunelveli',land:7.0, crop:'Rice',     orders:16,revenue:118400},
  {id:'F010',name:'Priya Nair',    phone:'9844556677',village:'Pollachi',   region:'Coimbatore', land:4.5, crop:'Sugarcane',orders:11,revenue:79200},
];

const DISTRIBUTORS = [
  {id:'D001',name:'AgriSupply TN',   territory:'Chennai',     mobile:'9900112233',activeOrders:45,fulfilled:320,perf:94},
  {id:'D002',name:'FarmLink South',  territory:'Madurai',     mobile:'9811223344',activeOrders:32,fulfilled:240,perf:88},
  {id:'D003',name:'GreenPath Ltd',   territory:'Coimbatore',  mobile:'9733445566',activeOrders:28,fulfilled:195,perf:91},
  {id:'D004',name:'KisanNet India',  territory:'Trichy',      mobile:'9655667788',activeOrders:19,fulfilled:142,perf:85},
  {id:'D005',name:'CropServe Pro',   territory:'Salem',       mobile:'9544556677',activeOrders:24,fulfilled:178,perf:89},
];

const PRODUCTS = [
  {id:'P001',name:'Premium Rice Seeds (5kg)',   cat:'Seeds',         price:450,  stock:380,warehouse:'Chennai WH-1'},
  {id:'P002',name:'Hybrid Maize Seeds (2kg)',   cat:'Seeds',         price:320,  stock:215,warehouse:'Madurai WH-2'},
  {id:'P003',name:'Sunflower Seeds (1kg)',       cat:'Seeds',         price:280,  stock:12, warehouse:'Coimbatore WH-3'},
  {id:'P004',name:'Urea Fertilizer (50kg)',      cat:'Fertilizers',   price:800,  stock:450,warehouse:'Chennai WH-1'},
  {id:'P005',name:'DAP Fertilizer (50kg)',       cat:'Fertilizers',   price:1200, stock:8,  warehouse:'Trichy WH-4'},
  {id:'P006',name:'Compost Mix (25kg)',          cat:'Fertilizers',   price:350,  stock:290,warehouse:'Salem WH-5'},
  {id:'P007',name:'Neem Pesticide (1L)',         cat:'Pesticides',    price:250,  stock:6,  warehouse:'Chennai WH-1'},
  {id:'P008',name:'Chlorpyrifos (500ml)',        cat:'Pesticides',    price:480,  stock:142,warehouse:'Madurai WH-2'},
  {id:'P009',name:'Drip Irrigation Kit',         cat:'Irrigation',    price:5500, stock:28, warehouse:'Coimbatore WH-3'},
  {id:'P010',name:'Sprinkler System Set',        cat:'Irrigation',    price:3800, stock:4,  warehouse:'Chennai WH-1'},
  {id:'P011',name:'Mini Hand Tractor',           cat:'Farm Equipment',price:45000,stock:5,  warehouse:'Trichy WH-4'},
  {id:'P012',name:'Soil pH Tester',              cat:'Farm Equipment',price:850,  stock:67, warehouse:'Salem WH-5'},
];

const ORDERS = [
  {id:'AG-1025',farmerId:'F003',distId:'D001',product:'Premium Rice Seeds (5kg)',qty:50,amount:12500,status:'Completed',date:'2023-10-28'},
  {id:'AG-1026',farmerId:'F003',distId:'D001',product:'Premium Rice Seeds (5kg)',qty:50,amount:12500,status:'Completed',date:'2023-10-28'},
  {id:'AG-1027',farmerId:'F003',distId:'D002',product:'Premium Rice Seeds (5kg)',qty:50,amount:12500,status:'Shipped',  date:'2023-10-28'},
  {id:'AG-1028',farmerId:'F001',distId:'D003',product:'Urea Fertilizer (50kg)',  qty:20,amount:16000,status:'Shipped',  date:'2023-10-29'},
  {id:'AG-1029',farmerId:'F003',distId:'D001',product:'Premium Rice Seeds (5kg)',qty:50,amount:12500,status:'Completed',date:'2023-10-28'},
  {id:'AG-1030',farmerId:'F002',distId:'D002',product:'DAP Fertilizer (50kg)',   qty:15,amount:18000,status:'Pending',  date:'2023-10-28'},
  {id:'AG-1031',farmerId:'F005',distId:'D004',product:'Mini Hand Tractor',       qty:1, amount:45000,status:'Pending',  date:'2023-10-27'},
  {id:'AG-1032',farmerId:'F007',distId:'D003',product:'Drip Irrigation Kit',     qty:4, amount:22000,status:'Shipped',  date:'2023-10-29'},
  {id:'AG-1033',farmerId:'F004',distId:'D005',product:'Neem Pesticide (1L)',      qty:8, amount:2000, status:'Completed',date:'2023-10-26'},
  {id:'AG-1034',farmerId:'F006',distId:'D002',product:'Compost Mix (25kg)',       qty:12,amount:4200, status:'Pending',  date:'2023-10-30'},
  {id:'AG-1035',farmerId:'F001',distId:'D001',product:'Hybrid Maize Seeds (2kg)',qty:30,amount:9600, status:'Completed',date:'2023-10-25'},
  {id:'AG-1036',farmerId:'F008',distId:'D004',product:'Soil pH Tester',          qty:2, amount:1700, status:'Pending',  date:'2023-10-30'},
];

const SHIPMENTS = [
  {id:'SHP-001',orderId:'AG-1025',farmerId:'F003',distId:'D001',tracking:'TN4821038291',shipDate:'2023-10-28',delivDate:'2023-11-01',status:'Delivered'},
  {id:'SHP-002',orderId:'AG-1026',farmerId:'F003',distId:'D001',tracking:'TN4821038292',shipDate:'2023-10-28',delivDate:'2023-11-01',status:'Delivered'},
  {id:'SHP-003',orderId:'AG-1027',farmerId:'F003',distId:'D002',tracking:'TN4821038293',shipDate:'2023-10-29',delivDate:'2023-11-03',status:'In Transit'},
  {id:'SHP-004',orderId:'AG-1028',farmerId:'F001',distId:'D003',tracking:'TN4821038294',shipDate:'2023-10-30',delivDate:'2023-11-04',status:'In Transit'},
  {id:'SHP-005',orderId:'AG-1029',farmerId:'F003',distId:'D001',tracking:'TN4821038295',shipDate:'2023-10-28',delivDate:'2023-10-31',status:'Delivered'},
  {id:'SHP-006',orderId:'AG-1032',farmerId:'F007',distId:'D003',tracking:'TN4821038296',shipDate:'2023-10-30',delivDate:'2023-11-05',status:'In Transit'},
  {id:'SHP-007',orderId:'AG-1033',farmerId:'F004',distId:'D005',tracking:'TN4821038297',shipDate:'2023-10-27',delivDate:'2023-10-30',status:'Delivered'},
  {id:'SHP-008',orderId:'AG-1035',farmerId:'F001',distId:'D001',tracking:'TN4821038298',shipDate:'2023-10-26',delivDate:'2023-10-29',status:'Delivered'},
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const REVENUE_DATA = [21,27,18,31,24,35,28,32,38,41,36,44]; // lakhs
const ANALYTICS_DATA = [8200,9500,7800,12000,10500,14200,11800,15600,13400,16800,14200,18500,15900,17200,19800,16500,20100,18700,22400,19200,21800,23500,20900,22100,24800,21600,23900,25400,22800,24500];

let nextOrderId = ORDERS.length + 1;

// ── Helpers ───────────────────────────────────────────────────
const farmerById  = id => FARMERS.find(f => f.id === id);
const distById    = id => DISTRIBUTORS.find(d => d.id === id);
const productById = id => PRODUCTS.find(p => p.id === id);

function fmt(n){ return '₹' + Number(n).toLocaleString('en-IN'); }
function initials(n){ return n.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2); }

function badgeClass(s){
  const m = {Completed:'completed',Pending:'pending',Shipped:'shipped',Cancelled:'cancelled',
             Delivered:'delivered',New:'new','In Transit':'intransit',Delayed:'delayed',Low:'low',OK:'ok'};
  return 'badge badge-'+(m[s]||'pending');
}

function showToast(msg, type='success'){
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(()=>t.remove(), 3000);
}

// ── Navigation ────────────────────────────────────────────────
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  document.querySelector(`[data-page="${name}"]`).classList.add('active');
  const titles = {dashboard:'Dashboard',orders:'Order Management',farmers:'Farmer Registry',
    distributors:'Distributors',inventory:'Inventory',logistics:'Logistics',reports:'Reports',analytics:'Analytics'};
  document.getElementById('topbar-title').textContent = titles[name]||name;
  document.getElementById('topbar-page').textContent  = titles[name]||name;
  document.getElementById('sidebar').classList.remove('open');
  if(name==='reports') renderReports();
  if(name==='analytics') renderAnalytics();
}

document.querySelectorAll('.nav-item').forEach(item=>{
  item.addEventListener('click', e=>{ e.preventDefault(); showPage(item.dataset.page); });
});
document.getElementById('hamburger').addEventListener('click',()=>
  document.getElementById('sidebar').classList.toggle('open'));

// ── Line Chart ────────────────────────────────────────────────
function drawLineChart(svgId, data, labelId, months){
  const svg = document.getElementById(svgId);
  if(!svg) return;
  const W=700, H=140, pad={t:10,r:10,b:28,l:40};
  const iW=W-pad.l-pad.r, iH=H-pad.t-pad.b;
  const min=Math.min(...data)*0.9, max=Math.max(...data)*1.05;
  const xs = data.map((_,i)=>pad.l + (i/(data.length-1))*iW);
  const ys = data.map(d=>pad.t + iH - ((d-min)/(max-min))*iH);

  // Grid lines
  let lines = '';
  for(let i=0;i<=4;i++){
    const y = pad.t + (iH/4)*i;
    lines += `<line x1="${pad.l}" y1="${y}" x2="${W-pad.r}" y2="${y}" stroke="#e5e9f0" stroke-width="1"/>`;
  }

  // Area fill
  const areaPath = `M${xs[0]},${ys[0]} ` + xs.map((x,i)=>i===0?'':`L${x},${ys[i]}`).join(' ') +
    ` L${xs[xs.length-1]},${H-pad.b} L${xs[0]},${H-pad.b} Z`;

  // Line path
  const linePath = `M${xs[0]},${ys[0]}` + xs.map((x,i)=>i===0?'':`L${x},${ys[i]}`).join('');

  // Dots
  const dots = xs.map((x,i)=>`<circle cx="${x}" cy="${ys[i]}" r="3.5" fill="white" stroke="#0070d2" stroke-width="2"/>`).join('');

  svg.innerHTML = `<defs>
    <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#0070d2" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0070d2" stop-opacity="0.01"/>
    </linearGradient></defs>
    ${lines}
    <path d="${areaPath}" fill="url(#areaGrad)"/>
    <path d="${linePath}" fill="none" stroke="#0070d2" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}`;

  const labelEl = document.getElementById(labelId);
  if(labelEl) labelEl.innerHTML = months.map(m=>`<span>${m}</span>`).join('');
}

// ── Top Products Bar ──────────────────────────────────────────
function renderProductBars(){
  const top5 = [{name:'Premium Rice Seeds',vol:830},{name:'Urea Fertilizer',vol:620},{name:'Drip Irrigation',vol:490},{name:'DAP Fertilizer',vol:410},{name:'Neem Pesticide',vol:310}];
  document.getElementById('prod-bars').innerHTML = top5.map(p=>`
    <div class="prod-bar-row">
      <span class="prod-bar-label">${p.name}</span>
      <div class="prod-bar-track"><div class="prod-bar-fill" style="width:${(p.vol/830*100).toFixed(0)}%"></div></div>
      <span class="prod-bar-val">${p.vol}</span>
    </div>`).join('');
}

// ── Activity Feed ─────────────────────────────────────────────
function renderActivityFeed(){
  const items = [
    {dot:'dot-green', text:'<strong>AG-1036</strong> — New order placed by Lakshmi N for Soil pH Tester', time:'2 min ago'},
    {dot:'dot-blue',  text:'<strong>SHP-006</strong> shipped from Coimbatore WH-3 to Erode', time:'18 min ago'},
    {dot:'dot-orange',text:'<strong>Low Stock Alert</strong> — DAP Fertilizer (50kg) below reorder point (8 units)', time:'45 min ago'},
    {dot:'dot-green', text:'<strong>AG-1035</strong> marked as Completed — Ramu Krishnan, Thanjavur', time:'1 hr ago'},
    {dot:'dot-blue',  text:'<strong>Arjun Patel</strong> registered as new farmer in Coimbatore region', time:'2 hrs ago'},
    {dot:'dot-red',   text:'<strong>SHP-008</strong> delivery delayed — Vellore route congestion', time:'3 hrs ago'},
  ];
  document.getElementById('activity-feed').innerHTML = items.map(i=>`
    <div class="activity-item">
      <div class="activity-dot ${i.dot}"></div>
      <div class="activity-text">${i.text}</div>
      <div class="activity-time">${i.time}</div>
    </div>`).join('');
}

// ── Orders ────────────────────────────────────────────────────
function renderOrders(list=ORDERS){
  document.getElementById('orders-body').innerHTML = list.map(o=>{
    const f=farmerById(o.farmerId), d=distById(o.distId);
    return `<tr>
      <td><strong>${o.id}</strong></td>
      <td>${f?f.name:'—'}</td>
      <td>${o.product}</td>
      <td style="text-align:center">${o.qty}</td>
      <td>${fmt(o.amount)}</td>
      <td><span class="${badgeClass(o.status)}">${o.status}</span></td>
      <td>${o.date}</td>
      <td><select class="btn-sm" onchange="updateOrderStatus('${o.id}',this.value)">
        ${['Pending','Completed','Shipped','Cancelled'].map(s=>`<option${s===o.status?' selected':''}>${s}</option>`).join('')}
      </select></td></tr>`;
  }).join('');
}

function filterOrders(){
  const q = document.getElementById('order-search').value.toLowerCase();
  const s = document.getElementById('status-filter').value;
  const p = document.getElementById('product-filter').value;
  renderOrders(ORDERS.filter(o=>{
    const f=farmerById(o.farmerId);
    return (!q || o.id.toLowerCase().includes(q) || (f&&f.name.toLowerCase().includes(q))) &&
           (!s || o.status===s) && (!p || o.product.includes(p));
  }));
}

function updateOrderStatus(id, status){
  const o = ORDERS.find(o=>o.id===id);
  if(o){ o.status=status; renderOrders(); showToast(`${id} updated to "${status}"`); }
}

// ── Farmers ───────────────────────────────────────────────────
function renderFarmers(list=FARMERS){
  document.getElementById('farmers-grid').innerHTML = list.map(f=>`
    <div class="farmer-card">
      <div class="farmer-avatar">${initials(f.name)}</div>
      <div class="farmer-name">${f.name}</div>
      <div class="farmer-detail">📍 ${f.village}, ${f.region}</div>
      <div class="farmer-detail">📞 ${f.phone}</div>
      <div class="farmer-detail">🌾 ${f.land} Acres &nbsp;|&nbsp; ${f.crop}</div>
      <div class="farmer-detail" style="color:var(--text)">Orders: <strong>${f.orders}</strong> &nbsp; Revenue: <strong>${fmt(f.revenue)}</strong></div>
      <span class="farmer-tag">Active</span>
    </div>`).join('');
}

function filterFarmers(){
  const q = document.getElementById('farmer-search').value.toLowerCase();
  const r = document.getElementById('region-filter').value;
  renderFarmers(FARMERS.filter(f=>
    (!q || f.name.toLowerCase().includes(q) || f.village.toLowerCase().includes(q)) &&
    (!r || f.region===r)));
}

// ── Distributors ──────────────────────────────────────────────
function renderDistributors(){
  document.getElementById('dist-body').innerHTML = DISTRIBUTORS.map(d=>`
    <tr>
      <td><strong>${d.id}</strong></td>
      <td>${d.name}</td>
      <td>${d.territory}</td>
      <td>${d.mobile}</td>
      <td style="text-align:center">${d.activeOrders}</td>
      <td style="text-align:center">${d.fulfilled}</td>
      <td>
        <div class="perf-wrap">
          <div class="perf-track"><div class="perf-fill" style="width:${d.perf}%;background:${d.perf>=90?'var(--green)':d.perf>=80?'var(--orange)':'var(--red)'}"></div></div>
          <span class="perf-val">${d.perf}%</span>
        </div>
      </td>
      <td><span class="badge badge-completed">Active</span></td>
    </tr>`).join('');
}

// ── Inventory ─────────────────────────────────────────────────
function renderInventory(list=PRODUCTS){
  document.getElementById('inventory-body').innerHTML = list.map(p=>{
    const low = p.stock < 15;
    return `<tr>
      <td><strong>${p.id}</strong></td>
      <td>${p.name}</td>
      <td>${p.cat}</td>
      <td style="text-align:center;font-weight:600;color:${low?'var(--red)':'var(--text)'}">${p.stock}</td>
      <td>${p.warehouse}</td>
      <td>2023-10-30</td>
      <td><span class="${low?'badge badge-low':'badge badge-ok'}">${low?'Low Stock':'In Stock'}</span></td>
    </tr>`;
  }).join('');
}

function filterInventory(){
  const q = document.getElementById('inv-search').value.toLowerCase();
  renderInventory(q ? PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q)) : PRODUCTS);
}

// ── Logistics ─────────────────────────────────────────────────
function renderLogistics(){
  document.getElementById('logistics-body').innerHTML = SHIPMENTS.map(s=>{
    const f=farmerById(s.farmerId), d=distById(s.distId);
    const sc = {Delivered:'completed','In Transit':'intransit',Delayed:'delayed'};
    return `<tr>
      <td><strong>${s.id}</strong></td>
      <td>${s.orderId}</td>
      <td>${f?f.name:'—'}</td>
      <td>${d?d.name:'—'}</td>
      <td style="font-family:monospace;font-size:.75rem">${s.tracking}</td>
      <td>${s.shipDate}</td>
      <td>${s.delivDate}</td>
      <td><span class="badge badge-${sc[s.status]||'pending'}">${s.status}</span></td>
    </tr>`;
  }).join('');
}

// ── Reports ───────────────────────────────────────────────────
function renderReports(){
  const catData = [
    {label:'Farm Equipment',pct:78,val:'₹4.9L'},
    {label:'Irrigation',    pct:62,val:'₹3.8L'},
    {label:'Fertilizers',   pct:55,val:'₹3.4L'},
    {label:'Seeds',         pct:42,val:'₹2.6L'},
    {label:'Pesticides',    pct:22,val:'₹1.4L'},
  ];
  document.getElementById('cat-chart').innerHTML = catData.map(d=>`
    <div class="hbar-row">
      <span class="hbar-label">${d.label}</span>
      <div class="hbar-track"><div class="hbar-fill" style="width:${d.pct}%"></div></div>
      <span class="hbar-val">${d.val}</span>
    </div>`).join('');

  const distData = [
    {label:'AgriSupply TN',  pct:94,val:'94%'},
    {label:'GreenPath Ltd',  pct:91,val:'91%'},
    {label:'FarmLink South', pct:88,val:'88%'},
    {label:'CropServe Pro',  pct:89,val:'89%'},
    {label:'KisanNet India', pct:85,val:'85%'},
  ];
  document.getElementById('dist-chart').innerHTML = distData.map(d=>`
    <div class="hbar-row">
      <span class="hbar-label">${d.label}</span>
      <div class="hbar-track"><div class="hbar-fill" style="width:${d.pct}%"></div></div>
      <span class="hbar-val">${d.val}</span>
    </div>`).join('');

  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const vals=[55,70,48,82,65,90,74,88,95,100,84,92];
  const cols=['#0070d2','#0070d2','#0070d2','#0070d2','#0070d2','#0070d2','#0070d2','#0070d2','#0070d2','#2e844a','#0070d2','#0070d2'];
  document.getElementById('timeline').innerHTML = months.map((m,i)=>`
    <div class="tbar-group">
      <div class="tbar" style="height:${vals[i]*0.8}px;background:${cols[i]};border-radius:4px 4px 0 0"></div>
      <span class="tbar-label">${m}</span>
    </div>`).join('');
}

// ── Analytics ─────────────────────────────────────────────────
function renderAnalytics(){
  const days = Array.from({length:30},(_,i)=>`${i+1}`);
  drawLineChart('analytics-line', ANALYTICS_DATA, 'analytics-labels',
    days.filter((_,i)=>i%5===0||i===29));

  const farmerData = [
    {label:'Arjun Patel',   pct:100,val:'₹3.82L'},
    {label:'Ramu Krishnan', pct:77, val:'₹2.94L'},
    {label:'Selvi Murugan', pct:46, val:'₹1.76L'},
    {label:'Balu Sundaram', pct:37, val:'₹1.42L'},
    {label:'Senthil Kumar', pct:41, val:'₹1.58L'},
  ];
  document.getElementById('analytics-farmers').innerHTML = farmerData.map(d=>`
    <div class="hbar-row">
      <span class="hbar-label">${d.label}</span>
      <div class="hbar-track"><div class="hbar-fill" style="width:${d.pct}%"></div></div>
      <span class="hbar-val">${d.val}</span>
    </div>`).join('');
}

// ── New Order Modal ───────────────────────────────────────────
function populateOrderModal(){
  document.getElementById('m-farmer').innerHTML =
    '<option value="">Select farmer…</option>' +
    FARMERS.map(f=>`<option value="${f.id}">${f.name} — ${f.village}</option>`).join('');
  document.getElementById('m-distributor').innerHTML =
    '<option value="">Select distributor…</option>' +
    DISTRIBUTORS.map(d=>`<option value="${d.id}">${d.name} (${d.territory})</option>`).join('');
  document.getElementById('m-product').innerHTML =
    '<option value="">Select product…</option>' +
    PRODUCTS.map(p=>`<option value="${p.id}">${p.name} — ${fmt(p.price)}</option>`).join('');
}

function calcTotal(){
  const prod = productById(document.getElementById('m-product').value);
  const qty  = parseInt(document.getElementById('m-qty').value)||1;
  document.getElementById('m-total').value = prod ? fmt(prod.price*qty) : '';
}

document.getElementById('new-order-btn').addEventListener('click',()=>{
  populateOrderModal();
  document.getElementById('m-date').value = '2023-10-30';
  document.getElementById('order-modal').classList.remove('hidden');
});
document.getElementById('close-modal').addEventListener('click',()=>document.getElementById('order-modal').classList.add('hidden'));
document.getElementById('cancel-modal').addEventListener('click',()=>document.getElementById('order-modal').classList.add('hidden'));
document.getElementById('submit-order').addEventListener('click',()=>{
  const farmerId = document.getElementById('m-farmer').value;
  const distId   = document.getElementById('m-distributor').value;
  const prodId   = document.getElementById('m-product').value;
  const qty      = parseInt(document.getElementById('m-qty').value)||1;
  const date     = document.getElementById('m-date').value;
  if(!farmerId||!prodId||!date){ showToast('Please fill all required fields.','error'); return; }
  const prod = productById(prodId);
  const id   = `AG-${1036+nextOrderId++}`;
  ORDERS.unshift({id,farmerId,distId,product:prod.name,qty,amount:prod.price*qty,status:'Pending',date});
  renderOrders();
  document.getElementById('order-modal').classList.add('hidden');
  showToast(`Order ${id} created successfully!`);
});

// ── Register Farmer Modal ─────────────────────────────────────
document.getElementById('new-farmer-btn').addEventListener('click',()=>document.getElementById('farmer-modal').classList.remove('hidden'));
document.getElementById('close-farmer-modal').addEventListener('click',()=>document.getElementById('farmer-modal').classList.add('hidden'));
document.getElementById('cancel-farmer-modal').addEventListener('click',()=>document.getElementById('farmer-modal').classList.add('hidden'));
document.getElementById('submit-farmer').addEventListener('click',()=>{
  const name = document.getElementById('f-name').value.trim();
  if(!name){ showToast('Name is required.','error'); return; }
  FARMERS.push({
    id:`F${String(FARMERS.length+1).padStart(3,'0')}`,
    name, phone:document.getElementById('f-phone').value,
    village:document.getElementById('f-village').value,
    region:document.getElementById('f-region').value,
    land:parseFloat(document.getElementById('f-land').value)||0,
    crop:document.getElementById('f-crop').value,
    orders:0, revenue:0
  });
  renderFarmers();
  document.getElementById('farmer-modal').classList.add('hidden');
  ['f-name','f-phone','f-village','f-land'].forEach(id=>document.getElementById(id).value='');
  showToast(`${name} registered successfully!`);
});

// ── Chart filter buttons ──────────────────────────────────────
document.querySelectorAll('.chart-filter-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    this.closest('.chart-filters').querySelectorAll('.chart-filter-btn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
  });
});

// ── Init ──────────────────────────────────────────────────────
drawLineChart('line-chart', REVENUE_DATA, 'line-labels', MONTHS);
renderProductBars();
renderActivityFeed();
renderOrders();
renderFarmers();
renderDistributors();
renderInventory();
renderLogistics();
