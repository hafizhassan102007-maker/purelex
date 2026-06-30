# PureLux Premium E-Commerce Website

A premium, production-ready, fully responsive e-commerce web application for **PureLux** (artisanal soap brand). It is built with a React frontend (styled with Tailwind CSS and animated using Framer Motion) and a Node.js Express backend.

---

## 🌟 Key Features
*   **Dual-Mode Database Fallback**: Attempts to connect using a `MONGODB_URI` in `.env`. If none is provided (or if connection fails), the server automatically falls back to local JSON storage files (`backend/data/*.json`) loaded with premium soap items. This ensures the app is fully functional right away without any setup!
*   **Direct Buy Now Checkout**: Product cards and detail views have a "Buy Now" button that skips the cart drawer and immediately opens the Checkout Form.
*   **Checkout & Customer Order Management**: Customers can complete purchases by entering their Name, Email, and Phone number.
*   **Artisanal Ingredients & Benefits Modal**: Clicking on any soap bar expands a beautiful information sheet listing saponified oils, skin benefits, weight, and pricing.
*   **Secure Admin Panel Portal**: Allows catalog management (adding/deleting soaps), viewing customer order queues (names, email, phone numbers, items, subtotals, times), and reading user feedback inquiries.
*   **Responsive Styling**: Fully responsive experience optimized for Mobile, Tablet, and Desktop screens.

---

## 🛠️ Setup Instructions

### 1. Backend Server Setup
1.  Navigate to the `backend/` directory:
    ```bash
    cd backend
    ```
2.  Review or modify the `.env` file settings:
    *   `PORT=5000` (port the API will host on)
    *   `ADMIN_PASSWORD=admin123` (password to authenticate the admin panel dashboard)
    *   `MONGODB_URI=` (paste your remote MongoDB Atlas connection string here. If left blank, local JSON fallback database will activate)
3.  Start the API server:
    ```bash
    npm run dev
    ```
    The server will boot and display connection details (either MongoDB connection success or Fallback JSON database activation).

### 2. Frontend Application Setup
1.  Navigate to the `frontend/` directory:
    ```bash
    cd ../frontend
    ```
2.  Start the Vite dev server:
    ```bash
    npm run dev
    ```
    The site will start on [http://localhost:3000](http://localhost:3000). The dev server is configured with a proxy, forwarding all `/api/*` network requests to the backend server running on port `5000`.

---

## 🔑 Default Credentials
*   **Admin Password**: `admin123` (defined in `backend/.env`)

---

## 📦 Directory Structure
*   `backend/` - Node.js Express API.
    *   `config/db.js` - Connects Mongoose or sets fallback state.
    *   `models/` - Schemas for Soap Products, Customer Orders, and Contact Feedback.
    *   `data/` - Folder containing fallback local JSON database files (`products.json`, `orders.json`, `feedback.json`).
*   `frontend/` - Vite React App.
    *   `src/components/` - Classy modular layout units (Hero, Navbar, StorySection, ProductGrid, ProductDetails, CartDrawer, CheckoutModal, ContactForm, AdminPanel).
    *   `src/App.jsx` - Main app file managing global states and routing.
    *   `tailwind.config.js` - Configuration for custom neutral and gold tones.
