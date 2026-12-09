import { useEffect, useState } from "react";
import type { Pagination, Product } from "../api/types";
import { request } from "../api/client";
import ProductCard from "./ProductCard";

const RelatedProduct = ({
  categoryId,
  excludeId,
}: {
  categoryId: number;
  excludeId: number;
}) => {
  const [relatedProduct, setRelatedProduct] =
    useState<Pagination<Product> | null>(null);
  const [loadingRelatedProduct, setLoadingRelatedProduct] = useState(true);
  const [errorRelatedProduct, setErrorRelatedProduct] = useState<string | null>(
    null,
  );

  useEffect(() => {
    let ignore = false;
    request<Pagination<Product>>(
      `/products?page=1&limit=5&categoryId=${categoryId}`,
    )
      .then((result) => {
        if (!ignore) setRelatedProduct(result);
      })
      .catch((e: unknown) => {
        if (!ignore) {
          setErrorRelatedProduct(
            e instanceof Error ? e.message : "Có lỗi xảy ra",
          );
        }
      })
      .finally(() => {
        if (!ignore) setLoadingRelatedProduct(false);
      });
    return () => {
      ignore = true;
    };
  }, [categoryId]);

  const related =
    relatedProduct?.items.filter((item) => item.id !== excludeId).slice(0, 4) ??
    [];

  if (loadingRelatedProduct) return <p>Đang tải dữ liệu...</p>;
  if (errorRelatedProduct) return <p>{errorRelatedProduct}</p>;
  if (related.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="disp text-4xl sm:text-5xl">Sản phẩm liên quan</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {related.map((item) => {
          return <ProductCard key={item.id} product={item} />;
        })}
      </div>
    </section>
  );
};

export default RelatedProduct;
