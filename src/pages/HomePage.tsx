import { useEffect, useState } from "react";
import type { Pagination, Product } from "../api/types";
import { request } from "../api/client";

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
      .finally(() => setLoading(false));
  }, []);
  return <div>HomePage</div>;
};

export default HomePage;
