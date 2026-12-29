import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleCatalogClick = (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Логотип и название */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="Логотип" className="h-10 w-10 object-contain" />
          <span className="font-serif text-2xl font-bold text-brand hidden sm:block">
            Подарок со смыслом
          </span>
        </Link>
        
        <nav className="hidden md:flex gap-6 items-center">
          <a 
            href="#shop" 
            onClick={handleCatalogClick}
            className="text-sm font-medium text-text-main hover:text-brand transition-colors cursor-pointer"
          >
            Каталог
          </a>
          <Link to="/dashboard" className="text-sm font-medium text-text-main hover:text-brand transition-colors">
            Кабинет
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-text-main hover:text-brand transition-colors mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <span className="text-sm text-text-muted hidden sm:inline">Привет, {user.displayName || 'Гость'}</span>
              <button onClick={handleLogout} className="text-sm font-medium text-text-main hover:text-brand transition-colors">
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-text-main hover:text-brand transition-colors">
                Вход
              </Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-5">
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}