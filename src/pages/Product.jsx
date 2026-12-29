import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS, formatPrice } from "../data";
import { useCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const { cart, addToCart, removeFromCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  
  const product = PRODUCTS.find((p) => p.id === id);
  const [selectedFormat, setSelectedFormat] = useState(product ? product.formats[0] : "");

  if (!product) {
    return (
      <div className="section max-w-md text-center py-20">
        <h2 className="text-2xl mb-4 font-serif font-bold text-brand">Товар не найден</h2>
        <Link to="/" className="btn-primary">Вернуться в магазин</Link>
      </div>
    );
  }

  const isInCart = cart.some((item) => item.id === product.id && item.selectedFormat === selectedFormat);

  const handleAddToCart = () => {
    addToCart({ ...product, selectedFormat });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="section max-w-5xl mt-10">
      <div className="text-sm text-text-muted mb-6">
        <Link to="/" className="hover:text-brand transition-colors">Каталог</Link>
        <span className="mx-2">/</span>
        <span className="text-text-main">{product.title}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-mutedBg rounded-panel p-4 flex items-center justify-center border border-border">
          <img src={product.image} alt={product.title} className="w-full h-auto max-h-[600px] object-contain rounded-md" />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-serif font-bold text-brand mb-4">{product.title}</h1>
          
          <div className="mb-6">
            <span className="text-sm text-text-muted block">Цена:</span>
            <span className="text-3xl font-bold text-accent">{formatPrice(product.price)}</span>
          </div>
          
          <p className="text-text-muted mb-8 leading-relaxed">{product.fullDescription}</p>

          <div className="bg-mutedBg rounded-xl-brand p-6 mb-8 space-y-4 border border-border">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-border pb-4">
              <span className="text-text-muted mb-2 sm:mb-0">Выберите формат</span>
              <div className="flex gap-2">
                {product.formats.map(fmt => (
                  <button
                    key={fmt}
                    onClick={() => setSelectedFormat(fmt)}
                    className={`px-4 py-2 rounded-md font-medium border transition-colors ${
                      selectedFormat === fmt 
                        ? "bg-brand text-white border-brand" 
                        : "bg-white text-text-main border-border hover:bg-mutedBg"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between border-b border-border pb-2">
              <span className="text-text-muted">Срок изготовления</span>
              <span className="font-medium text-text-main">{product.deadline}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Доставка</span>
              <span className="font-medium text-text-main">PDF на Email</span>
            </div>
          </div>

          <div className="flex gap-4">
            {isInCart ? (
              <button onClick={() => removeFromCart(product.id, selectedFormat)} className="btn-secondary flex-1 border-danger text-danger hover:bg-danger hover:text-white">
                Удалить из корзины
              </button>
            ) : (
              <button onClick={handleAddToCart} className="btn-primary flex-1 py-4 text-lg" disabled={isAdded}>
                {isAdded ? "Добавлено!" : "Добавить в корзину"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}