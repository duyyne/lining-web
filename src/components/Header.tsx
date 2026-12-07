export const Header = () => {
  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-sm text-white">
        Miễn phí vận chuyển cho đơn từ 1.000.000đ. Hotline 1900 0000
      </div>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <a href="#" className="disp text-4xl text-brand">
            Lining
          </a>
          <nav className="hidden items-center lg:flex" aria-label="Chính">
            <a
              href="#mon"
              className="px-4 py-3 text-sm font-semibold uppercase hover:text-brand"
            >
              Môn thể thao
            </a>
            <div className="group relative">
              <a
                href="#"
                className="block px-4 py-3 text-sm font-semibold uppercase hover:text-brand"
              >
                Nam
              </a>
              <div className="invisible absolute left-0 top-full z-20 grid w-140 grid-cols-4 gap-6 border border-line bg-white p-6 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div>
                  <p className="mb-2 text-sm font-semibold">Giày dép</p>
                  <ul className="space-y-1 text-sm text-muted">
                    <li>
                      <a href="#" className="hover:text-brand">
                        Giày chạy bộ
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-brand">
                        Dép
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Áo</p>
                  <ul className="space-y-1 text-sm text-muted">
                    <li>
                      <a href="#" className="hover:text-brand">
                        Áo gió
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-brand">
                        Áo nỉ
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-brand">
                        Áo thun
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Quần</p>
                  <ul className="space-y-1 text-sm text-muted">
                    <li>
                      <a href="#" className="hover:text-brand">
                        Quần gió
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-brand">
                        Quần short
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Phụ kiện</p>
                  <ul className="space-y-1 text-sm text-muted">
                    <li>
                      <a href="#" className="hover:text-brand">
                        Mũ
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-brand">
                        Balo
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <a
              href="#"
              className="px-4 py-3 text-sm font-semibold uppercase hover:text-brand"
            >
              Nữ
            </a>
            <a
              href="#"
              className="px-4 py-3 text-sm font-semibold uppercase hover:text-brand"
            >
              Young
            </a>
            <a
              href="#bst"
              className="px-4 py-3 text-sm font-semibold uppercase hover:text-brand"
            >
              New arrivals
            </a>
            <a
              href="#outlet"
              className="px-4 py-3 text-sm font-semibold uppercase text-brand"
            >
              Outlet
            </a>
          </nav>
          <div className="flex items-center">
            <button
              className="grid size-11 place-items-center"
              aria-label="Tìm kiếm"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </button>
            <button
              className="grid size-11 place-items-center"
              aria-label="Tài khoản"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
            </button>
            <button
              className="relative grid size-11 place-items-center"
              aria-label="Giỏ hàng, 2 sản phẩm"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 7h12l1 13H5L6 7Z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
              <span className="absolute right-0.5 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-semibold text-white">
                2
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
