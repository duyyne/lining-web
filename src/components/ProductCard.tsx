import { Link } from "react-router";
import type { Product } from "../api/types";
import { IMAGES } from "../constants/images";
import { formatPrice } from "../lib/format";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const outOfStock = product.stock === 0;
  return (
    <article>
      <Link to={`/products/${product.id}`} className="group block">
        <div className="relative aspect-4/5 overflow-hidden bg-surface">
          <img
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${outOfStock ? "opacity-40" : ""}`}
            alt={product.name}
            src={
              product.imageUrl
                ? import.meta.env.VITE_API_URL + product.imageUrl
                : IMAGES.noImage
            }
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = IMAGES.noImage;
            }}
            loading="lazy"
          />
          {outOfStock && (
            <span className="absolute left-0 top-3 bg-ink px-2 py-1 text-sm font-semibold text-white">
              Hết hàng
            </span>
          )}
          {/* Cần backend bổ sung */}
          {/* <span className="absolute left-0 top-3 bg-brand px-2 py-1 text-sm font-semibold text-white">
            -23%
          </span> */}
        </div>
        <h3 className="mt-3 text-sm font-medium group-hover:text-brand">
          {product.name}
        </h3>
        <p className="mt-1 font-semibold text-brand">
          {formatPrice(product.price)}
        </p>
        <p className="text-xs text-muted">
          {outOfStock ? "Hết hàng" : `Còn lại ${product.stock} sản phẩm`}
        </p>
      </Link>
    </article>
  );
};

export default ProductCard;
