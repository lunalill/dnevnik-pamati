import { Link } from "react-router-dom";
import { PRODUCTS, formatPrice } from "../data";
import { useCart } from "../context/CartContext";

export default function ProductGrid() {
  const { cart, addToCart, removeFromCart } = useCart();

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {PRODUCTS.map((product) => {
        const inCartItem = cart.find((item) => item.id === product.id);
        
        return (
          <div key={product.id} className="card flex flex-col group">
            <Link to={`/product/${product.id}`} className="block overflow-hidden rounded-lg-brand mb-4 bg-mutedBg flex items-center justify-center h-64">
              <img src={product.image} alt={product.title} className="object-contain h-full w-full transition-transform duration-300 group-hover:scale-105 p-2" />
            </Link>
            
            <Link to={`/product/${product.id}`}>
              <h3 className="text-xl font-semibold text-brand mb-2 hover:text-accent transition-colors">{product.title}</h3>
            </Link>
            
            <p className="text-text-muted text-sm mb-2 flex-grow">{product.description}</p>
            
            <div className="mb-2">
              <span className="inline-block bg-brand-bg text-brand text-xs font-bold px-2 py-1 rounded">
                Формат: {product.formats.join(" / ")}
              </span>
            </div>

            <div className="mb-3">
              <span className="text-xs text-text-muted block">Цена:</span>
              <span className="text-xl font-bold text-brand">{formatPrice(product.price)}</span>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
              {inCartItem ? (
                <button onClick={() => removeFromCart(inCartItem.id, inCartItem.selectedFormat)} className="btn-secondary text-sm py-2 px-4 border-danger text-danger hover:bg-danger hover:text-white w-full">
                  В корзине
                </button>
              ) : (
                <button onClick={() => addToCart({ ...product, selectedFormat: product.formats[0] })} className="btn-accent w-full">
                  Купить
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}