import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Steps from "./components/Steps";
import Footer from "./components/Footer";

import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Privacy from "./pages/Privacy";

function Home() {
  return (
    <>
      <Hero />
      
      {/* КАТАЛОГ ТОВАРОВ И ЦЕНЫ */}
      <section id="shop" className="section bg-mutedBg">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand mb-3">
            Каталог товаров и цены
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Все цены фиксированные. Выберите издание, добавьте в корзину и оплатите онлайн на сайте.
          </p>
        </div>
        
        <ProductGrid />
        
        {/* Краткое описание услуги для платёжной системы */}
        <div className="max-w-3xl mx-auto mt-12 bg-surface border border-border rounded-xl-brand p-6 text-sm text-text-main">
          <h3 className="font-semibold text-brand mb-2">Что можно оплатить онлайн на сайте?</h3>
          <p className="text-text-muted">
            Оплата принимается за изготовление и вёрстку печатного издания (PDF) по материалам клиента.
            После оплаты клиент заполняет анкету, присылает фото и текст, а готовый PDF мы отправляем на его email.
            Стоимость каждого товара указана в карточках выше — 1199 ₽. Цены фиксированные.
          </p>
        </div>
      </section>
      
      <Steps />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/product/:id" element={<Product />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/privacy" element={<Privacy />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}