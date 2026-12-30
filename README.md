# 🛋️ Nordic Living Store — Scandinavian E-Commerce Frontend

A responsive Scandinavian interior design e-commerce web application built with **React** and **Vite**, connected to a custom **C# ASP.NET Core Web API** and **SQL Server** database with automatic fallback to local catalog data.

🔗 **Live Demo:** [nordic-living-store-mu.vercel.app](https://vercel.app)  
🔗 **Backend Repository:** `NordicLivingApi` (ASP.NET Core Web API + Entity Framework Core + SQL Server)

---

## ✨ Key Features

- **Product Catalog & Filtering:** Browse Scandinavian furniture, lighting, and home decor with instant category filtering.
- **Interactive Shopping Cart (`CartDrawer`):** Add items, adjust quantities, remove products, and view real-time total price calculations in **SEK**.
- **Fullstack Backend Integration (`src/api.js`):**
  - Fetches product listings dynamically from `GET /api/products` (SQL Server via C# Web API).
  - Submits customer orders (`customerName`, `customerEmail`, `itemsJson`, `totalPrice`) via `POST /api/orders` directly into the SQL Server `Orders` table.
- **Graceful Offline Fallback:** Automatically falls back to local product data (`src/data/products.js`) and `localStorage` persistence when the local backend server is offline (such as on static cloud hosting).

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, JavaScript (ES6+), CSS3
- **State & Storage:** React Hooks (`useState`, `useEffect`), `localStorage`
- **API Communication:** Native `fetch` API (`async/await`, `try/catch`)
- **Backend Integration:** ASP.NET Core Web API, Entity Framework Core, Microsoft SQL Server (SSMS)
- **Deployment:** Vercel

---

## 📂 Project Structure

```text
nordic-living-store/
├── public/
│   └── images/              # Product photography assets
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx   # Slide-out cart & checkout form connected to POST /api/orders
│   │   ├── Navbar.jsx       # Navigation bar with live cart badge
│   │   ├── ProductCard.jsx  # Individual product card component
│   │   └── ProductDetails.jsx
│   ├── data/
│   │   └── products.js      # Fallback product catalog
│   ├── api.js               # REST API client (fetchProductsFromApi & createOrderInApi)
│   ├── App.jsx              # Main application state, filtering & API data fetching
│   └── main.jsx             # React entry point
└── package.json
```

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd nordic-living-store
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Connect to SQL Server (Optional Fullstack Mode):**
   - Start the `NordicLivingApi` backend project in Visual Studio (`http://localhost:5121`).
   - Open `http://localhost:5173` in your browser — products load from SQL Server and submitted orders are saved in `dbo.Orders`.
