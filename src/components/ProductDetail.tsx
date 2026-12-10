import { Link } from "react-router";
import { useEffect, useState } from "react";
import type { Product } from "../api/types";
import { ApiError, request } from "../api/client";
import { getImage, getImageError } from "../lib/image";
import { formatPrice } from "../lib/format";
import ErrorPage from "../pages/ErrorPage";
import RelatedProduct from "./RelatedProduct";
import ProductDetailSkeleton from "./skeletons/ProductDetailSkeleton";

const ProductDetail = ({ id }: { id: string }) => {
  // Sản phẩm chi tiết
  const [product, setProduct] = useState<Product | null>(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [errorProduct, setErrorProduct] = useState<Error | ApiError | null>(
    null,
  );
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!id) return;

    let ignore = false;

    request<Product>(`/products/${id}`)
      .then((result) => {
        if (!ignore) setProduct(result);
      })
      .catch((e: unknown) => {
        if (!ignore) {
          setErrorProduct(e instanceof Error ? e : new Error("Có lỗi xảy ra"));
        }
      })
      .finally(() => {
        if (!ignore) setLoadingProduct(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loadingProduct) return <ProductDetailSkeleton />;
  if (errorProduct) return <ErrorPage error={errorProduct} />;
  if (!product) return <div>Không tìm thấy sản phẩm.</div>;

  const outOfStock = product.stock <= 0;
  const maxQuantity = Math.min(99, product.stock);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link to="/" className="hover:text-brand">
          Trang chủ
        </Link>{" "}
        /{" "}
        <Link to="/products" className="hover:text-brand">
          Sản phẩm
        </Link>{" "}
        / <span className="text-ink">{product.name}</span>
      </nav>

      <section className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-4/5 overflow-hidden bg-surface">
          <img
            className="w-full h-full object-cover"
            src={getImage(product.imageUrl)}
            alt={product.name}
            onError={getImageError}
          />
          {outOfStock && (
            <span className="absolute left-0 top-3 bg-ink px-2 py-1 text-sm font-semibold text-white">
              Hết hàng
            </span>
          )}
        </div>

        <div>
          <Link
            to={`/categories/${product.categoryId}`}
            className="text-sm text-muted hover:text-brand"
          >
            {product.category.name}
          </Link>
          <h1 className="disp mt-2 text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-3xl font-bold text-brand">
            {formatPrice(product.price)}
          </p>
          <p className="mt-1 text-sm text-muted">
            {outOfStock ? "Hết hàng" : `Còn lại ${product.stock} sản phẩm`}
          </p>
          {product.description && (
            <p className="mt-6 max-w-prose text-muted">{product.description}</p>
          )}

          {!outOfStock && (
            <div className="mt-8">
              <label htmlFor="qty" className="text-sm font-semibold mr-2">
                Số lượng
              </label>
              <div className="mt-2 inline-flex border-2 border-line">
                <button
                  type="button"
                  className="grid size-11 place-items-center text-xl hover:text-brand"
                  aria-label="Giảm số lượng"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <input
                  id="qty"
                  type="number"
                  min="1"
                  max={maxQuantity}
                  value={quantity}
                  onChange={(e) => {
                    const value = e.target.valueAsNumber;

                    if (!Number.isNaN(value)) {
                      setQuantity(Math.min(maxQuantity, Math.max(1, value)));
                    }
                  }}
                  className="w-16 border-x-2 border-line text-center font-semibold"
                />
                <button
                  type="button"
                  className="grid size-11 place-items-center text-xl hover:text-brand"
                  aria-label="Tăng số lượng"
                  disabled={quantity >= maxQuantity}
                  onClick={() =>
                    setQuantity((prev) => Math.min(maxQuantity, prev + 1))
                  }
                >
                  +
                </button>
              </div>
            </div>
          )}

          {outOfStock ? (
            <button
              type="button"
              disabled
              className="mt-6 inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center bg-line px-10 font-semibold text-muted sm:w-auto"
            >
              Hết hàng
            </button>
          ) : (
            <button
              type="button"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-brand px-10 font-semibold text-white hover:bg-ink sm:w-auto"
            >
              Thêm vào giỏ
            </button>
          )}

          <ul className="mt-8 border-b border-line text-sm">
            <li className="flex items-center gap-3 border-t border-line py-3">
              <svg
                className="shrink-0 text-brand"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 6h13v10H2z" />
                <path d="M15 9h4l3 3v4h-7" />
                <circle cx="6.5" cy="17.5" r="1.8" />
                <circle cx="18" cy="17.5" r="1.8" />
              </svg>
              Miễn phí vận chuyển cho đơn từ 1.000.000đ
            </li>
            <li className="flex items-center gap-3 border-t border-line py-3">
              <svg
                className="shrink-0 text-brand"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
                <path d="M21 3v5h-5" />
                <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
                <path d="M3 21v-5h5" />
              </svg>
              Đổi trả trong 7 ngày
            </li>
          </ul>
        </div>
      </section>

      <RelatedProduct categoryId={product.categoryId} excludeId={product.id} />
    </main>
  );
};

export default ProductDetail;
