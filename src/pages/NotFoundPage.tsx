import { Link } from "react-router";

const NotFoundPage = ({ message }: { message?: string }) => {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      Lỗi: {message ?? "Không tìm thấy trang"} <br />{" "}
      <Link to={"/"}>Trở về trang chủ</Link>
    </main>
  );
};

export default NotFoundPage;
