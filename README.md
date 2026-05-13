# 🌾 AgriEdge — Salesforce-Driven Order Management Solution

**OrMange Ltd | Naan Mudhalvan — Salesforce Developer Program**

> Revolutionizing Agriculture with AgriEdge: A Salesforce-powered platform that streamlines order management for farmers, products, and delivery logistics.

🚀 **Live Demo:** [https://demo-three-dun-56.vercel.app](https://demo-three-dun-56.vercel.app)

---

## 📌 Project Overview

AgriEdge is built on **Salesforce Lightning Platform** to solve order management challenges in the agriculture supply chain. Farmers can place orders for seeds, fertilizers, pesticides, and equipment through a guided Lightning Web Component interface, and managers can track fulfilment in real time.

---

## 👥 Team

| Name | Role | Email |
|------|------|-------|
| Preethi S | Team Lead | preethis.cse2023@citchennai.net |
| Danish A G | Member | danishag.cse2023@citchennai.net |
| Sanjay N | Member | sanjayn.cse2023@citchennai.net |

---

## 🏗️ Architecture

```
AgriEdge-OrderManagement/
│
├── force-app/main/default/
│   ├── objects/                  # Custom Salesforce Objects
│   │   ├── AgriOrder__c/         # Order records
│   │   ├── Farmer__c/            # Registered farmers
│   │   ├── Farm__c/              # Farm details
│   │   └── AgriProduct__c/       # Product catalog
│   │
│   ├── classes/                  # Apex Backend Controllers
│   │   ├── OrderController.cls
│   │   ├── FarmerController.cls
│   │   ├── ProductController.cls
│   │   └── OrderControllerTest.cls
│   │
│   ├── lwc/                      # Lightning Web Components (UI)
│   │   ├── orderDashboard/       # Order KPIs + data table
│   │   ├── farmManagement/       # Farmer registration + listing
│   │   └── productCatalog/       # Product browsing + filtering
│   │
│   ├── flows/
│   │   └── Order_Approval_Flow   # Auto-status update flow
│   │
│   └── permissionsets/
│       └── AgriEdge_User         # Access control
│
├── demo/                         # Standalone HTML demo (no Salesforce needed)
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── scripts/soql/
│   └── sample-data.soql          # Sample SOQL queries & insert scripts
│
└── config/
    └── project-scratch-def.json  # Scratch org configuration
```

---

## 🔧 Custom Objects

| Object | Description |
|--------|-------------|
| `AgriOrder__c` | Order records with status lifecycle (New → Processing → Shipped → Delivered) |
| `Farmer__c` | Farmer profiles with village, land area, contact info |
| `Farm__c` | Farm details linked to farmer |
| `AgriProduct__c` | Product catalog with category and pricing |

---

## ⚡ Apex Classes

| Class | Purpose |
|-------|---------|
| `OrderController` | Create, fetch, filter and update orders |
| `FarmerController` | Register and retrieve farmer records |
| `ProductController` | Manage product catalog |
| `OrderControllerTest` | Unit tests (covers all major methods) |

---

## 🖥️ Lightning Web Components

| Component | Features |
|-----------|----------|
| `orderDashboard` | KPI summary cards + sortable data table |
| `farmManagement` | Accordion registration form + farmer list |
| `productCatalog` | Category filter + product tile grid |

---

## 🚀 Demo (No Salesforce Account Required)

Open `demo/index.html` in any browser to see the full working UI:

- **Dashboard** — KPI cards, donut chart, bar chart, recent orders
- **Orders** — Search/filter, create new orders, update status inline
- **Farmers** — Card grid, register new farmers via modal
- **Products** — Category filter, product tiles
- **Reports** — Revenue charts, top farmers table

---

## 🛠️ Setup (With Salesforce)

```bash
# 1. Authenticate with your Salesforce org
sf org login web --alias agri-edge

# 2. Create a scratch org
sf org create scratch --definition-file config/project-scratch-def.json --alias agri-dev

# 3. Push metadata
sf project deploy start

# 4. Assign permission set
sf org assign permset --name AgriEdge_User

# 5. Open the org
sf org open
```

---

## 📊 Key Features

- ✅ Real-time order tracking with status pipeline
- ✅ Farmer registration and profile management
- ✅ Product catalog with category filtering
- ✅ Automated order approval flow (Salesforce Flow)
- ✅ Revenue and fulfilment analytics
- ✅ Role-based access via Permission Sets
- ✅ Mobile-responsive Lightning UI

---

*Submitted under Naan Mudhalvan — Salesforce Developer Program, 2026*
