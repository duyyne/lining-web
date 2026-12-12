import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link } from "react-router";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // ...
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <section className="mx-auto w-full max-w-md">
        <h1 className="disp text-4xl sm:text-5xl">Đăng nhập</h1>
        <p className="mt-3 text-sm text-muted">
          Dùng email đã đăng ký để mua hàng và xem đơn của bạn.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-6 border-2 border-brand px-4 py-3 text-sm text-brand"
          >
            {error}
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="ten@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 min-h-11 w-full border-2 border-line px-4 placeholder:text-muted"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-semibold">
              Mật khẩu
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 min-h-11 w-full border-2 border-line px-4 placeholder:text-muted"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 w-full items-center justify-center bg-brand px-10 font-semibold text-white hover:bg-ink disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
          >
            {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="font-semibold text-ink underline hover:text-brand"
          >
            Đăng ký
          </Link>
        </p>
      </section>
    </main>
  );
};

export default LoginPage;
