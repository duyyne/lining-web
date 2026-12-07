import { useEffect, useState } from "react";
import type { Pagination, Product } from "../api/types";
import { request } from "../api/client";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const [data, setData] = useState<Pagination<Product> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    request<Pagination<Product>>("/products?page=1&limit=10")
      .then(setData)
      .catch((e: unknown) =>
        setError(e instanceof Error ? e.message : "Có lỗi xảy ra"),
      )
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return (
    <main>
      <section className="stripes relative h-115 overflow-hidden bg-brand text-white sm:h-130 lg:h-150">
        <div className="mx-auto flex h-full max-w-7xl items-center px-4">
          <div className="max-w-xl">
            <h1 className="disp text-6xl sm:text-7xl lg:text-8xl">
              Bắt nhịp thành phố
            </h1>
            <p className="mt-5 max-w-sm text-lg">
              Bộ sưu tập gió thu đông: nhẹ, chắn gió, gấp gọn bỏ túi.
            </p>
            <a
              href="#bst"
              className="mt-8 inline-flex min-h-11 items-center bg-white px-7 font-semibold text-ink hover:bg-ink hover:text-white"
            >
              Mua bộ sưu tập gió
            </a>
          </div>
        </div>
        <svg
          viewBox="0 0 100 100"
          className="absolute -right-10 bottom-[-12%] w-3/4 max-w-140 sm:right-8"
          fill="#fff"
          stroke="#141414"
          strokeWidth=".8"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <use href="#knit" />
        </svg>
      </section>

      <section id="mon" className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="disp text-4xl sm:text-5xl">Môn thể thao</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-brand p-4 text-white"
          >
            <span className="disp text-3xl">Pickleball</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-ink p-4 text-white"
          >
            <span className="disp text-3xl">Cầu lông</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-[#2a2a2a] p-4 text-white"
          >
            <span className="disp text-3xl">Chạy bộ</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-brand p-4 text-white"
          >
            <span className="disp text-3xl">Tập luyện</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-ink p-4 text-white"
          >
            <span className="disp text-3xl">Bóng rổ</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-[#2a2a2a] p-4 text-white"
          >
            <span className="disp text-3xl">Golf</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-brand p-4 text-white"
          >
            <span className="disp text-3xl">Bóng đá</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
          <a
            href="#"
            className="stripes group relative flex aspect-4/3 items-end bg-ink p-4 text-white"
          >
            <span className="disp text-3xl">Bóng bàn</span>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-white transition-transform group-hover:scale-x-100"></span>
          </a>
        </div>
      </section>

      <section id="bst" className="mx-auto max-w-7xl px-4 pb-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line">
          <h2 className="disp pb-3 text-4xl sm:text-5xl">
            Fall/Winter collection
          </h2>
          <div className="flex gap-5" role="tablist">
            <button
              role="tab"
              aria-selected="true"
              className="min-h-11 border-b-4 border-brand px-1 pb-2 font-semibold uppercase text-brand"
            >
              Gió
            </button>
            <button
              role="tab"
              aria-selected="false"
              className="min-h-11 border-b-4 border-transparent px-1 pb-2 font-semibold uppercase"
            >
              Nỉ
            </button>
            <button
              role="tab"
              aria-selected="false"
              className="min-h-11 border-b-4 border-transparent px-1 pb-2 font-semibold uppercase"
            >
              T-shirt
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {loading && <p>Đang tải dữ liệu...</p>}

          {error && <p>Có lỗi xảy ra!</p>}

          {data && !loading && !error
            ? data.items.map((item) => {
                return <ProductCard key={item.id} product={item} />;
              })
            : ""}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex min-h-11 items-center border-2 border-ink px-7 font-semibold hover:bg-ink hover:text-white"
          >
            Xem tất cả
          </a>
        </div>
      </section>

      <section id="outlet" className="stripes bg-brand text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-14">
          <h2 className="disp text-5xl sm:text-7xl">
            Outlet
            <br />
            giảm đến 50%
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex min-h-11 items-center border-2 border-white px-7 font-semibold hover:bg-white hover:text-brand"
            >
              Giảm 30%
            </a>
            <a
              href="#"
              className="inline-flex min-h-11 items-center border-2 border-white px-7 font-semibold hover:bg-white hover:text-brand"
            >
              Giảm 40%
            </a>
            <a
              href="#"
              className="inline-flex min-h-11 items-center bg-white px-7 font-semibold text-brand hover:bg-ink hover:text-white"
            >
              Giảm 50%
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="disp text-4xl sm:text-5xl">Tin tức sản phẩm</h2>
          <a
            href="#"
            className="text-sm font-semibold underline underline-offset-4"
          >
            Xem tất cả
          </a>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <a href="#" className="group block">
            <div className="stripes grid aspect-16/10 place-items-center bg-ink">
              <svg
                viewBox="0 0 100 100"
                className="w-1/3"
                fill="#F30D29"
                stroke="#fff"
                strokeWidth="1"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <use href="#knit" />
              </svg>
            </div>
            <h3 className="mt-3 font-semibold group-hover:text-brand">
              Ra mắt bộ sưu tập nỉ mùa đông: ấm mà vẫn gọn
            </h3>
            <p className="text-sm text-muted">
              Chất nỉ dày vừa phải, mặc đi làm lẫn đi tập.
            </p>
          </a>
          <a href="#" className="group block">
            <div className="stripes grid aspect-16/10 place-items-center bg-brand">
              <svg
                viewBox="0 0 100 100"
                className="w-1/3"
                fill="#fff"
                stroke="#141414"
                strokeWidth="1"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <use href="#tee" />
              </svg>
            </div>
            <h3 className="mt-3 font-semibold group-hover:text-brand">
              Chọn áo chạy bộ theo thời tiết nóng ẩm
            </h3>
            <p className="text-sm text-muted">
              Ba tiêu chí cần nhìn trước khi bỏ vào giỏ.
            </p>
          </a>
          <a href="#" className="group block">
            <div className="stripes grid aspect-16/10 place-items-center bg-[#2a2a2a]">
              <svg
                viewBox="0 0 100 100"
                className="w-1/3"
                fill="#fff"
                stroke="#F30D29"
                strokeWidth="1"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <use href="#knit" />
              </svg>
            </div>
            <h3 className="mt-3 font-semibold group-hover:text-brand">
              Hướng dẫn đo size và bảo quản đồ thể thao
            </h3>
            <p className="text-sm text-muted">
              Giặt đúng cách để áo giữ form lâu hơn.
            </p>
          </a>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <li className="flex gap-3">
            <svg
              className="shrink-0 text-brand"
              width="30"
              height="30"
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
            <div>
              <h3 className="font-semibold">Giao hàng toàn quốc</h3>
              <p className="text-sm text-muted">Miễn phí từ 1.000.000đ</p>
            </div>
          </li>
          <li className="flex gap-3">
            <svg
              className="shrink-0 text-brand"
              width="30"
              height="30"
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
            <div>
              <h3 className="font-semibold">Đổi trả trong 7 ngày</h3>
              <p className="text-sm text-muted">Đổi size hoặc hoàn tiền</p>
            </div>
          </li>
          <li className="flex gap-3">
            <svg
              className="shrink-0 text-brand"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <div>
              <h3 className="font-semibold">Thanh toán linh hoạt</h3>
              <p className="text-sm text-muted">Chuyển khoản hoặc thẻ</p>
            </div>
          </li>
          <li className="flex gap-3">
            <svg
              className="shrink-0 text-brand"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            </svg>
            <div>
              <h3 className="font-semibold">Hỗ trợ 8:00 đến 21:00</h3>
              <p className="text-sm text-muted">Hotline 1900 0000</p>
            </div>
          </li>
        </ul>
      </section>
    </main>
  );
};

export default HomePage;
