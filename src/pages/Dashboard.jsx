import { Link, useNavigate } from "react-router-dom";
import { useOrders } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../data";

// НОВАЯ ССЫЛКА НА ФОРМУ
const FORM_LINK = "https://forms.yandex.ru/u/6adb248cc45c07a8e526f247";

export default function Dashboard() {
  const { orders } = useOrders();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="section max-w-md mt-20 text-center card">
        <h2 className="text-2xl mb-4 font-serif font-bold text-brand">Вы не авторизованы</h2>
        <p className="text-text-muted mb-6">Пожалуйста, войдите в аккаунт, чтобы увидеть свои заказы.</p>
        <Link to="/login" className="btn-primary">Войти</Link>
      </div>
    );
  }

  const userName = user.displayName || user?.email;

  return (
    <div className="section max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl mb-2 font-serif font-bold text-brand">Личный кабинет</h1>
          <p className="text-text-muted">
            Здравствуйте, <span className="font-bold text-text-main">{userName}</span>!
          </p>
        </div>
        <button 
          onClick={handleLogout}
          className="btn-secondary text-sm py-2 px-4 border-danger text-danger hover:bg-danger hover:text-white transition-colors"
        >
          Выйти из аккаунта
        </button>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card border border-border">
            <h3 className="text-xl font-semibold mb-4 border-b border-border pb-2 text-brand">
              Мои заказы
            </h3>
            
            {orders.length === 0 ? (
              <div className="text-center py-8 text-text-muted">
                <p>У вас пока нет оформленных изданий.</p>
                <Link to="/" className="btn-secondary mt-4 inline-block text-sm">Перейти в магазин</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-border rounded-lg-brand p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-text-main">{order.id}</p>
                        <p className="text-sm text-text-muted">
                          Статус: <span className="font-medium text-brand">{order.status}</span>
                        </p>
                      </div>
                      <p className="font-bold text-lg text-brand">{formatPrice(order.total)}</p>
                    </div>
                    
                    <ul className="text-sm text-text-muted mb-4 space-y-1">
                      {order.items.map((item, i) => (
                        <li key={i}>• {item.title} ({item.selectedFormat || 'А3'})</li>
                      ))}
                    </ul>

                    {order.status !== "Отправлен" && (
                      <div className="bg-brand-bg p-3 rounded-md-brand flex flex-col sm:flex-row justify-between items-center gap-3">
                        <p className="text-sm text-brand font-medium">
                          Остался последний шаг: пришлите материалы для газеты.
                        </p>
                        <a 
                          href={FORM_LINK} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn-primary py-2 px-4 text-sm whitespace-nowrap"
                        >
                          Заполнить анкету
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-brand-bg border-none">
            <h3 className="font-semibold mb-2 text-brand">Как получить газету?</h3>
            <ul className="text-sm text-text-main space-y-2 list-disc pl-4">
              <li>Оплачиваете заказ</li>
              <li>Заполняете анкету</li>
              <li>Мы верстаем PDF</li>
              <li>Высылаем на вашу почту</li>
            </ul>
          </div>
          
          <div className="card">
            <h3 className="font-semibold mb-2 text-brand">Нужна помощь?</h3>
            <p className="text-sm text-text-muted mb-4">
              Напишите нам, и мы поможем с выбором или оформлением.
            </p>
            <p className="text-sm font-medium text-text-main">+7 916 261-58-51</p>
            <p className="text-sm font-medium text-text-main">7099223@bk.ru</p>
          </div>
        </div>
      </div>
    </div>
  );
}