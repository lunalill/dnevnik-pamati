import { createContext, useContext, useState, useEffect } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, onSnapshot, query, where, updateDoc, doc } from "firebase/firestore";
import { useAuth } from "./AuthContext";

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    
    // Проверяем, находимся ли мы на странице /admin
    const isAdminPage = window.location.pathname === "/admin";

    // Если админка — грузим все заказы. Если обычная страница — только свои.
    const q = isAdminPage 
      ? query(collection(db, "orders"))
      : query(collection(db, "orders"), where("userId", "==", user.uid));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => {
        const data = doc.data();
        return { 
          id: doc.id, 
          ...data,
          date: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString('ru-RU') : new Date().toLocaleDateString('ru-RU')
        };
      });
      // Сортировка от новых к старым
      ordersData.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
      setOrders(ordersData);
    }, (error) => {
      console.error("Ошибка при загрузке заказов:", error);
    });
    
    return () => unsubscribe();
  }, [user]);

  const addOrder = async (orderData) => {
    if (!user) throw new Error("Нужно войти в аккаунт!");
    
    try {
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        customerName: orderData.customerName,
        email: orderData.email,
        items: orderData.items,
        total: orderData.total,
        status: "Новый",
        createdAt: new Date()
      });
    } catch (error) {
      console.error("Ошибка при сохранении заказа:", error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    const orderRef = doc(db, "orders", orderId);
    await updateDoc(orderRef, { status: newStatus });
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => useContext(OrderContext);