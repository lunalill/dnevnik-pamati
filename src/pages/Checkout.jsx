import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { formatPrice } from "../data";

// НОВАЯ ССЫЛКА НА ФОРМУ
const FORM_LINK = "https://forms.yandex.ru/u/6adb248cc45c07a8e526f247";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addOrder({ customerName: name, email: email, items: cart, total: total });
      setSuccess(true);
      clearCart();
    } catch (error) {
      alert("Ошибка при оформлении заказа: " + error.message);
    }
  };

  if (success) {
    return (
      <div className="section max-w-md mt-20 text-center card border-2 border-brand-bg">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl mb-4 font-serif text-brand font-bold">Оплата прошла успешно!</h2>
        <p className="text-text-muted mb-8">Спасибо за заказ! Теперь заполните форму, чтобы мы начали верстку.</p>
        <div className="space-y-4">
          <a href={FORM_LINK} target="_blank" rel="noreferrer" className="btn-primary w-full py-4 text-lg block">
            Заполнить форму
          </a>
          <button onClick={() => navigate("/dashboard")} className="btn-secondary w-full py-4 text-lg">
            Личный кабинет
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="section max-w-md mt-20 text-center">
        <h2 className="text-2xl mb-4 font-serif text-brand font-bold">Корзина пуста</h2>
        <Link to="/" className="btn-primary">Вернуться в магазин</Link>
      </div>
    );
  }

  return (
    <div className="section max-w-4xl mt-10">
      <h1 className="text-4xl mb-8 font-serif font-bold text-brand">Оформление заказа</h1>
      <div className="grid md:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-6">
          <div className="card space-y-4">
            <h3 className="font-semibold text-lg border-b border-border pb-2 mb-4 text-brand">Контактные данные</h3>
            <div>
              <label className="block text-sm mb-1 text-text-muted">Ваше имя</label>
              <input type="text" required className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1 text-text-muted">Email</label>
              <input type="email" required className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm text-text-muted">
            <input type="checkbox" required className="mt-1 accent-brand" />
            <span>
              Я даю согласие на обработку моих персональных данных в соответствии с{" "}
              <Link to="/privacy" target="_blank" className="text-brand underline">
                Политикой обработки персональных данных
              </Link>
            </span>
          </div>

          <button type="submit" className="btn-primary w-full py-4 text-lg">Оплатить {formatPrice(total)}</button>
        </form>
        <div className="md:col-span-2">
          <div className="card sticky top-24">
            <h3 className="font-semibold text-lg mb-4 border-b border-border pb-2 text-brand">Ваш заказ</h3>
            <ul className="space-y-3 mb-6">
              {cart.map((item, index) => (
                <li key={index} className="flex justify-between text-sm">
                  <span className="text-text-muted">{item.title} ({item.selectedFormat})</span>
                  <span className="font-medium text-text-main">{formatPrice(item.price)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-4 flex justify-between font-bold text-brand">
              <span>Итого:</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}