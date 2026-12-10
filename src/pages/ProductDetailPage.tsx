import { useParams } from "react-router";
import ErrorPage from "./ErrorPage";
import ProductDetail from "../components/ProductDetail";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) return <ErrorPage />;

  return <ProductDetail key={id} id={id} />;
};

export default ProductDetailPage;
