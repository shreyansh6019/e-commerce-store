This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

# 🛍️ Product Listing Page (PLP)

This project implements a **modern, scalable Product Listing Page (PLP)** built using **Next.js App Router**.  
It focuses on performance, responsiveness, and real-world e-commerce functionality while following production-level frontend architecture practices.

---

## 🚀 Tech Stack

- **Next.js (App Router)** – SSR, routing, performance optimizations
- **React 19**
- **TypeScript** – Type safety and maintainability
- **Tailwind CSS** – Utility-first styling
- **Lucide Icons** – Lightweight, tree-shakable SVG icons
- **Redux Toolkit** – Global state management
- **Redux Saga** – Handling complex asynchronous logic
- **React Redux** – Redux bindings for React

---

## ✨ Features Implemented

### 🧠 Server-Side Rendering (SSR)
- Implemented **SSR** for:
  - Initial product listing
  - Category list fetching
- Improves:
  - SEO
  - Initial load performance
  - First Contentful Paint (FCP)

---

### 🖼️ Image Optimization
- Used **Next.js image optimization**
- Benefits include:
  - Automatic image resizing
  - Lazy loading
  - Reduced layout shifts (CLS)
  - Optimized delivery across devices

---

### ♾️ Infinite Scrolling
- Implemented infinite scrolling for product listing
- Additional products are fetched seamlessly without page reload
- Optimized to avoid unnecessary API calls and re-renders

---

### 🔍 Filters (Desktop & Mobile)
- Fully responsive filter section
- Optimized UI for:
  - Desktop view
  - Mobile view
- Filters are integrated with global state management

---

### 🗂️ Global State Management
- Centralized state using **Redux Toolkit**
- **Redux Saga** manages:
  - API calls
  - Pagination logic
  - Filter-based product fetching
  - Other complex asynchronous flows

---

### 🧩 Custom Hooks
- Created reusable custom hooks for:
  - Screen size handling
  - Infinite scrolling
  - UI-related derived state
- Improves separation of concerns and code readability

---

### 📐 Responsive Grid Layout System
- Implemented a **dynamic grid layout system**
- Grid adapts based on:
  - User-selected layout (e.g., 2x2, 3x3)
  - Screen size and responsive constraints
- User preference is preserved while ensuring responsiveness

---

### ❤️ Wishlist, Cart & Favourites
- Fully functional features:
  - Add to Wishlist
  - Add to Cart
  - Add to Favourites
- Data is:
  - Managed via global Redux store
  - Persisted using **localStorage**
- State survives page reloads and browser refreshes

---

### ⚡ Web Vitals & Performance
- Performance optimizations were taken care of for:
  - Largest Contentful Paint (LCP)
  - Cumulative Layout Shift (CLS)
  - Hydration consistency
- Avoided unnecessary client-side re-renders and heavy computations

---

## ⚠️ Known Limitations

### ⭐ Rating Feature
- Rating UI and logic are already implemented
- Rating is currently **not functional** because the API endpoint is not available
- Feature can be enabled by triggering the rating API once available

---

### 🎨 Tailwind CSS Class Organization
- Due to limited time:
  - Some components contain dense Tailwind utility classes
  - Custom reusable class abstractions could not be fully maintained
- This can be improved by refactoring shared styles into reusable Tailwind components

---

## 🔮 Future Improvements

- Enable rating API integration
- Refactor Tailwind classes into reusable components
- Introduce design tokens using CSS variables
- Add skeleton loaders for better loading UX
- Improve accessibility (ARIA roles, keyboard navigation)
- Add unit and integration tests

---

## 📌 Summary

This PLP implementation demonstrates a **production-ready frontend approach**, covering:
- SSR-based data fetching
- Scalable global state management
- Responsive layouts
- Performance optimizations
- Real-world e-commerce interactions

It closely reflects how modern e-commerce platforms handle data, layout adaptability, and user experience.