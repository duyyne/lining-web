import { Link } from "react-router";
import { useEffect, useState } from "react";
import type { Product } from "../api/types";
import { request } from "../api/client";
import { getImage, getImageError } from "../lib/image";
import { formatPrice } from "../lib/format";
import NotFoundPage from "../pages/NotFoundPage";

const ProductDetail = ({ id }: { id: string }) => {
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!id) return;

    let ignore = false;

    request<Product>(`/products/${id}`)
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch((e: unknown) => {
        if (!ignore) {
          setError(e instanceof Error ? e.message : "Có lỗi xảy ra");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <div>Đang tải thông tin sản phẩm...</div>;
  if (error) return <NotFoundPage message={error} />;
  if (!data) return <div>Không tìm thấy sản phẩm.</div>;

  const outOfStock = data.stock === 0;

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
        / <span className="text-ink">{data.name}</span>
      </nav>

      <section className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-4/5 overflow-hidden bg-surface">
          <img
            className="w-full h-full object-cover"
            src={getImage(data.imageUrl)}
            alt={data.name}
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
            to={`/categories/${data.categoryId}`}
            className="text-sm text-muted hover:text-brand"
          >
            {data.category.name}
          </Link>
          <h1 className="disp mt-2 text-4xl sm:text-5xl">{data.name}</h1>
          <p className="mt-4 text-3xl font-bold text-brand">
            {formatPrice(data.price)}
          </p>
          <p className="mt-1 text-sm text-muted">
            {outOfStock ? "Hết hàng" : `Còn lại ${data.stock} sản phẩm`}
          </p>
          <p className="mt-6 max-w-prose text-muted">
            Áo gió nhẹ, chắn gió tốt, gấp gọn bỏ túi. Vải phủ chống thấm nước
            nhẹ, phù hợp đi làm lẫn chạy bộ buổi sáng.
          </p>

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
                  max="99"
                  value={quantity}
                  onChange={(e) => {
                    const value = e.target.valueAsNumber;

                    if (!Number.isNaN(value)) {
                      setQuantity(Math.min(99, Math.max(1, value)));
                    }
                  }}
                  className="w-16 border-x-2 border-line text-center font-semibold"
                />
                <button
                  type="button"
                  className="grid size-11 place-items-center text-xl hover:text-brand"
                  aria-label="Tăng số lượng"
                  disabled={quantity >= 99}
                  onClick={() => setQuantity((prev) => Math.min(99, prev + 1))}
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

      {/* Cái này làm sau */}
      <section className="mt-16">
        <h2 className="disp text-4xl sm:text-5xl">Sản phẩm liên quan</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          <article>
            <a href="#" className="group block">
              <div className="relative aspect-4/5 overflow-hidden bg-brand">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-x-[10%] top-[14%] w-[80%] transition-transform duration-300 group-hover:scale-105"
                  fill="#fff"
                  stroke="#141414"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Ảnh sản phẩm"
                >
                  <use href="#knit" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-medium group-hover:text-brand">
                Áo gió thể thao AW-101
              </h3>
              <p className="mt-1 font-semibold text-brand">1.290.000đ</p>
              <p className="text-xs text-muted">Còn lại 120 sản phẩm</p>
            </a>
          </article>
          <article>
            <a href="#" className="group block">
              <div className="relative aspect-4/5 overflow-hidden bg-[#B7B7B7]">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-x-[10%] top-[14%] w-[80%] transition-transform duration-300 group-hover:scale-105"
                  fill="#fff"
                  stroke="#141414"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Ảnh sản phẩm"
                >
                  <use href="#knit" />
                </svg>
                <span className="absolute left-0 top-3 bg-brand px-2 py-1 text-sm font-semibold text-white">
                  -23%
                </span>
              </div>
              <h3 className="mt-3 text-sm font-medium group-hover:text-brand">
                Áo khoác gió gấp gọn AW-117
              </h3>
              <p className="mt-1 font-semibold text-brand">
                990.000đ{" "}
                <s className="ml-1 text-sm font-normal text-muted">
                  1.290.000đ
                </s>
              </p>
              <p className="text-xs text-muted">Còn lại 5 sản phẩm</p>
            </a>
          </article>
          <article>
            <a href="#" className="group block">
              <div className="relative aspect-4/5 overflow-hidden bg-ink">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-x-[10%] top-[14%] w-[80%] transition-transform duration-300 group-hover:scale-105"
                  fill="#fff"
                  stroke="#141414"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Ảnh sản phẩm"
                >
                  <use href="#knit" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-medium group-hover:text-brand">
                Bộ quần áo nỉ Nam EW-003
              </h3>
              <p className="mt-1 font-semibold text-brand">1.560.000đ</p>
              <p className="text-xs text-muted">Còn lại 64 sản phẩm</p>
            </a>
          </article>
          <article>
            <a href="#" className="group block">
              <div className="relative aspect-4/5 overflow-hidden bg-brand">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-x-[10%] top-[14%] w-[80%] transition-transform duration-300 group-hover:scale-105"
                  fill="#fff"
                  stroke="#141414"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Ảnh sản phẩm"
                >
                  <use href="#tee" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-medium group-hover:text-brand">
                Áo T-shirt thể thao TS-210
              </h3>
              <p className="mt-1 font-semibold text-brand">450.000đ</p>
              <p className="text-xs text-muted">Còn lại 210 sản phẩm</p>
            </a>
          </article>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
