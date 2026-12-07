const Footer = () => {
  return (
    <footer className="mx-auto max-w-7xl px-4 py-14">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-semibold">Về Lining</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href="#" className="hover:text-brand">
                Giới thiệu
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Hệ thống cửa hàng
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Thông tin liên hệ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Chính sách bán hàng</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href="#" className="hover:text-brand">
                Bảo mật
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Thanh toán
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Vận chuyển
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Đổi trả
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Hỗ trợ khách hàng</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href="#" className="hover:text-brand">
                Điều khoản dịch vụ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Hướng dẫn mua hàng
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand">
                Hướng dẫn đo size và bảo quản
              </a>
            </li>
          </ul>
        </div>
        <form>
          <label htmlFor="email" className="font-semibold">
            Nhận tin khuyến mãi
          </label>
          <div className="mt-3 flex">
            <input
              id="email"
              type="email"
              placeholder="Email của bạn"
              className="min-h-11 min-w-0 flex-1 border-2 border-line px-4 placeholder:text-muted"
            />
            <button
              type="button"
              className="min-h-11 bg-brand px-5 font-semibold text-white"
            >
              Đăng ký
            </button>
          </div>
        </form>
      </div>
      <p className="mt-12 border-t border-line pt-6 text-sm text-muted">
        © 2026 Lining. Bản thiết kế mẫu: tên, giá và nội dung chỉ mang tính minh
        họa.
      </p>
    </footer>
  );
};

export default Footer;
