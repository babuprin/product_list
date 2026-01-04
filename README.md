# Product Management Dashboard

This application allows users to manage products with features such as list & card views, real-time search with debounce, add/edit functionality, and pagination — all implemented without any backend integration.

---


## 🛠 Tech Stack
- **React.js**
- **Tailwind CSS**
- **JavaScript (ES6+)**
- **Vite**

---

## ✨ Features

### 📦 Product Listing
- Display products in:
  - **List View (Table)**
  - **Card View (Grid)**
- Toggle easily between views

### 🔍 Search
- Real-time product search by name
- **Debounce implemented (500ms)** for performance optimization

### ➕ Add & ✏️ Edit Products
- Product form with fields:
  - Name (required)
  - Price (required, number)
  - Category (required)
  - Stock (number)
  - Description (optional)
- Basic form validation with error messages
- Data stored **in-memory only**

### 📄 Pagination
- Pagination implemented for product list
- Improves readability and UX for large datasets

### 📱 Responsive UI
- Fully responsive across:
  - Mobile
  - Tablet
  - Desktop
- Clean, modern, and user-friendly interface

---

## 📁 Folder Structure

```

src/
├── components/
│   ├── ProductCard.jsx
│   ├── ProductTable.jsx
│   ├── ProductList.jsx
│   ├── ProductForm.jsx
│   ├── SearchBar.jsx
│   ├── ViewToggle.jsx
│   └── Pagination.jsx
│
├── data/
│   └── initialProducts.js
│
├── hooks/
│   └── useDebounce.js
│
├── App.jsx
├── main.jsx
└── index.css

````

---

## 🧠 Key Implementation Notes
- All product data is managed using React state
- On page refresh, data resets
- Clean component-based architecture
- Debounce implemented using a custom React hook

---

## 🖥️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/your-username/product-dashboard.git

# Navigate to project folder
cd product-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
````

---
## 📌 Author

**Prince Singh**
Frontend Developer