import { Link } from "react-router";
import { ApiError } from "../api/client";

const ERROR_MESSAGES: Record<number, { title: string; description: string }> = {
  400: {
    title: "400 - Yêu cầu không hợp lệ",
    description: "Dữ liệu gửi lên không đúng định dạng hoặc thiếu thông tin.",
  },
  401: {
    title: "401 - Chưa đăng nhập",
    description: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  },
  403: {
    title: "403 - Không có quyền truy cập",
    description: "Bạn không được phép xem nội dung này.",
  },
  404: {
    title: "404 - Không tìm thấy dữ liệu",
    description:
      "Trang hoặc sản phẩm bạn đang tìm không tồn tại hoặc đã bị xóa.",
  },
  408: {
    title: "408 - Hết thời gian chờ",
    description: "Kết nối quá chậm, máy chủ không phản hồi kịp thời.",
  },
  429: {
    title: "429 - Thao tác quá nhanh",
    description: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.",
  },
  500: {
    title: "500 - Lỗi hệ thống máy chủ",
    description: "Máy chủ đang gặp sự cố. Vui lòng thử lại sau.",
  },
  502: {
    title: "502 - Lỗi cổng kết nối",
    description: "Máy chủ trung gian nhận được phản hồi không hợp lệ.",
  },
  503: {
    title: "503 - Dịch vụ tạm ngưng",
    description: "Hệ thống đang bảo trì hoặc quá tải. Vui lòng quay lại sau.",
  },
};

// Hàm helper tách bạch 3 trường hợp lỗi
const getErrorInfo = (error?: Error | ApiError) => {
  // Trường hợp 1: Không truyền error (dùng cho route path="*" khi gõ sai URL)
  if (!error) {
    return {
      title: "404 - Không tìm thấy trang",
      description: "Đường dẫn bạn truy cập không tồn tại hoặc đã bị di chuyển.",
    };
  }

  // Trường hợp 2: Có mã lỗi HTTP từ API (ApiError)
  if (error instanceof ApiError) {
    return (
      ERROR_MESSAGES[error.status] ?? {
        title: `Lỗi ${error.status}`,
        description: error.message || "Đã xảy ra lỗi từ máy chủ.",
      }
    );
  }

  // Trường hợp 3: Có error nhưng không có status (TypeError: Failed to fetch, rớt mạng, sập server...)
  const isNetworkError =
    error instanceof TypeError ||
    error.message.toLowerCase().includes("failed to fetch") ||
    error.message.toLowerCase().includes("network");

  return {
    title: "Không thể kết nối máy chủ",
    description: isNetworkError
      ? "Vui lòng kiểm tra lại kết nối mạng hoặc thử lại sau ít phút."
      : error.message || "Đã xảy ra lỗi không xác định.",
  };
};

const ErrorPage = ({ error }: { error?: Error | ApiError }) => {
  const errorInfo = getErrorInfo(error);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-bold">{errorInfo.title}</h1>
      <p className="mt-2 text-muted">{errorInfo.description}</p>

      <Link to="/" className="mt-4 inline-block underline hover:text-brand">
        Trở về trang chủ
      </Link>
    </main>
  );
};

export default ErrorPage;
