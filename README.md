# Product Explorer

DummyJSON Products API par based responsive React + Vite product browser.

## Project locally kaise chalayein

1. Node.js (LTS) install karein.
2. Is project folder mein terminal kholein.
3. Dependencies install karein:

   ```bash
   npm install
   ```

4. Development server start karein:

   ```bash
   npm run dev
   ```

5. Vite jo local URL dikhayein (aksar `http://localhost:5173`), use browser mein kholein.
6. Production build banane ke liye `npm run build` chalayein.

## Beginner-friendly walkthrough (step by step)

### 1. App shuru karna aur pages ke beech navigation

`src/main.jsx` React app ko start karta hai aur `BrowserRouter` navigation enable karta hai. `src/App.jsx` pages ke routes define karta hai:

- `/` par products ki list dikhti hai.
- `/products/:id` par ek product ki details dikhti hain.
- Baaki URLs par not-found page aata hai.

### 2. Axios se API data lana

`src/services/productApi.js` mein `https://dummyjson.com` ke liye Axios client hai. Iski functions product list, categories, aur ek product fetch karti hain. Search `/products/search` endpoint use karta hai. Category select karne par category endpoint use hota hai. Dono filters saath hon, to search results ko selected category se bhi filter kiya jata hai.

### 3. Search, category filter, loading aur error

`src/pages/HomePage.jsx` mein React `useState` search text, selected category, products, loading aur error ko manage karta hai. Search ya category badalne par `useEffect` Axios request chalata hai. Nayi request aane ya page band hone par purani request cancel hoti hai. UI reusable loading, error aur empty states dikhata hai.

### 4. Reusable components banana

`ProductGrid` har product ke liye `ProductCard` render karta hai. `Header`, `LoadingState`, `ErrorState` aur `EmptyState` bhi alag reusable UI components hain.

### 5. Add-to-cart feature

`src/store/cartSlice.js` Redux Toolkit ke saath cart items, quantities, drawer state aur derived cart data manage karta hai. `src/store/store.js` Redux store configure karta hai aur cart items ko browser ke `localStorage` mein save karta hai, isliye reload ke baad bhi rehte hain. Cards ya details page se item add karein; header ke Bag button se quantity badhayein, item hataayein, aur subtotal dekhein.

### 6. Product details page

Kisi card par click karne se `/products/:id` khulta hai. `ProductDetailsPage.jsx`, `useParams` se `id` leta hai, API se product fetch karta hai aur image, description, price, rating aur stock dikhata hai.

### 7. Tailwind CSS se responsive design

Tailwind CSS ka setup `tailwind.config.js` aur `postcss.config.js` mein hai. Responsive utility classes mobile, tablet aur desktop layouts ko adjust karti hain. `src/index.css` mein shared page styles aur motion settings hain.

## Project ke important folders/files

```text
src/
  components/   Reusable UI components and cart drawer
  context/      Shared cart state and localStorage persistence
  pages/        Home, details, and 404 pages
  services/     DummyJSON Axios requests
  App.jsx       Routes and shared page layout
  index.css     Tailwind and global styles
  main.jsx      React entry point
```
