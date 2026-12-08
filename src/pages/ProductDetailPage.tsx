import { useParams } from "react-router";
import NotFoundPage from "./NotFoundPage";
import ProductDetail from "../components/ProductDetail";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) return <NotFoundPage />;

  return <ProductDetail key={id} id={id} />;
};

export default ProductDetailPage;
