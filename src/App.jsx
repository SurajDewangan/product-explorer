import { Route, Routes } from "react-router-dom";
import CartDrawer from "./components/CartDrawer.jsx";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";
import { CartProvider } from "./context/CartContext.jsx";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-paper text-ink">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer className="border-t border-ink/10 bg-paper">
          <div className="page-shell flex flex-col gap-2 py-6 text-xs font-medium uppercase tracking-[0.12em] text-ink/50 sm:flex-row sm:items-center sm:justify-between">
            <p>Product Explorer · good things, found.</p>
            <p>Product data provided by DummyJSON</p>
          </div>
        </footer>
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
