import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data";

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="section max-w-4xl mt-10">
      <h1 className="text-4xl mb-8 font-serif font-bold text-brand">Ваша корзина</h1>
      
      {cart.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-lg text-text-muted mb-4">Ваша корзина пока пуста.</p>
          <Link to="/" className="btn-primary">Перейти в магазин</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div key={`${item.id}-${item.selectedFormat}-${index}`} className="card flex justify-between items-center p-4">
                <div className="flex gap-4">
                  <div className="w-20 h-24 bg-mutedBg rounded-md-brand flex items-center justify-center p-1">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-brand">{item.title}</h3>
                    <p className="text-sm text-text-muted">Формат: {item.selectedFormat}</p>
                    <p className="text-sm text-text-muted">{item.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl text-brand mb-2">{formatPrice(item.price)}</p>
                  <button 
                    onClick={() => removeFromCart(item.id, item.selectedFormat)} 
                    className="text-sm text-danger hover:underline"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="md:col-span-1">
            <div className="card bg-mutedBg sticky top-24 border-none">
              <h3 className="font-semibold text-xl mb-4 border-b border-border pb-2 text-brand">Итого</h3>
              <div className="flex justify-between mb-2 text-sm text-text-muted">
                <span>Товаров:</span>
                <span>{cart.length}</span>
              </div>
              <div className="flex justify-between mb-6 text-lg font-bold">
                <span className="text-brand">К оплате:</span>
                <span className="text-brand">{formatPrice(total)}</span>
              </div>
              <Link to="/checkout" className="btn-primary w-full text-center">Оформить заказ</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}