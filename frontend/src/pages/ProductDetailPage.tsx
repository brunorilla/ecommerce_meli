import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useProductDetail } from "../hooks/useProductDetail";
import ProductDetailComponent from "../components/ProductDetail";
import Breadcrumb from "../components/Breadcrumb";
import LoadingScreen from "../components/LoadingScreen";
import ErrorMessage from "../components/ErrorMessage";

const ProductDetailPage = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { loading, selectedProduct, error } = useProductDetail(id || "");

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorMessage message={t("error_api_message")} />;
  if (!selectedProduct) return <ErrorMessage message={t("no_products_found")} />;

  return (
    <main className="container mx-auto p-4">
      <Breadcrumb categories={selectedProduct.categories} />
      <ProductDetailComponent product={selectedProduct} />
    </main>
  );
};

export default ProductDetailPage;