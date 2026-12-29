import { useState } from "react";
import { useOrders } from "../context/OrderContext";
import { formatPrice } from "../data";
import { Link } from "react-router-dom";

export default function Admin() {
  const { orders, updateOrderStatus } = useOrders();
  const [filter, setFilter] = useState("Все");

  const filteredOrders = filter === "Все" 
    ? orders 
    : orders.filter(o => o.status === filter);

  const totalRevenue = orders
    .filter(o => o.status === "Отправлен")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="section max-w-6xl mt-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold text-brand">Панель администратора</h1>
          <p className="text-text-muted mt-2">Управление заказами и отслеживание выручки.</p>
        </div>
        <div className="bg-brand text-white px-6 py-3 rounded-lg-brand shadow-card">
          <p className="text-sm opacity-80">Выручка (отправлено):</p>
          <p className="text-2xl font-bold">{formatPrice(totalRevenue)}</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {["Все", "Новый", "В работе", "Отправлен"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-capsule text-sm font-medium transition-colors ${
              filter === status 
                ? "bg-brand text-white" 
                : "bg-surface text-text-main border border-border hover:bg-mutedBg"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-surface rounded-xl-brand shadow-card border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-mutedBg text-brand border-b border-border">
              <tr>
                <th className="p-4 font-semibold">Заказ</th>
                <th className="p-4 font-semibold">Клиент</th>
                <th className="p-4 font-semibold">Состав</th>
                <th className="p-4 font-semibold">Сумма</th>
                <th className="p-4 font-semibold">Статус</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-text-muted">Заказов с таким статусом нет.</td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0 hover:bg-mutedBg/50 transition-colors">
                    <td className="p-4 align-top">
                      <p className="font-bold text-text-main">{order.id}</p>
                      <p className="text-sm text-text-muted">{order.date}</p>
                    </td>
                    <td className="p-4 align-top">
                      <p className="font-medium text-text-main">{order.customerName}</p>
                      <a href={`mailto:${order.email}`} className="text-sm text-brand hover:underline">{order.email}</a>
                    </td>
                    <td className="p-4 align-top">
                      <ul className="text-sm space-y-1">
                        {order.items && order.items.length > 0 ? (
                          order.items.map((item, i) => (
                            <li key={i} className="text-text-muted">• {item.title} ({item.selectedFormat || 'А3'})</li>
                          ))
                        ) : (
                          <li className="text-text-muted">Нет товаров</li>
                        )}
                      </ul>
                    </td>
                    <td className="p-4 align-top font-bold text-brand">
                      {formatPrice(order.total)}
                    </td>
                    <td className="p-4 align-top">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className={`text-sm font-medium px-3 py-1.5 rounded-md-brand border outline-none cursor-pointer ${
                          order.status === "Новый" ? "bg-blue-50 text-blue-700 border-blue-200" :
                          order.status === "В работе" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                          "bg-green-50 text-green-700 border-green-200"
                        }`}
                      >
                        <option value="Новый">Новый</option>
                        <option value="В работе">В работе</option>
                        <option value="Отправлен">Отправлен</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-8 text-center text-sm text-text-muted">
        <Link to="/" className="hover:text-brand underline">Вернуться на сайт</Link>
      </div>
    </div>
  );
}