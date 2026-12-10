const ProductDetailSkeleton = () => (
  <main
    className="mx-auto max-w-7xl px-4 py-10"
    aria-busy="true"
    aria-label="Đang tải sản phẩm"
  >
    <div className="h-4 w-64 animate-pulse bg-surface" />
    <section className="mt-6 grid gap-10 lg:grid-cols-2">
      <div className="aspect-4/5 animate-pulse bg-surface" />
      <div className="space-y-4">
        <div className="h-4 w-24 animate-pulse bg-surface" />
        <div className="h-12 w-3/4 animate-pulse bg-surface" />
        <div className="h-9 w-40 animate-pulse bg-surface" />
        <div className="h-4 w-32 animate-pulse bg-surface" />
        <div className="h-20 max-w-prose animate-pulse bg-surface" />
        <div className="h-12 w-48 animate-pulse bg-surface" />
      </div>
    </section>
  </main>
);

export default ProductDetailSkeleton;
