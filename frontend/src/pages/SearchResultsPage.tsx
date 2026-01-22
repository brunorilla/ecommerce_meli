import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSearchProducts } from "../hooks/useSearchProducts";
import SearchResultsList from "../components/SearchResultsList";
import Breadcrumb from "../components/Breadcrumb";
import LoadingScreen from "../components/LoadingScreen";
import ErrorMessage from "../components/ErrorMessage";
import { SEARCH_PARAMS } from "../config/constants";

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get(SEARCH_PARAMS.QUERY) || "";
  const category = searchParams.get(SEARCH_PARAMS.CATEGORY) || "";
  const { loading, searchResults, error, categories } = useSearchProducts(
    query,
    category
  );
  const { t } = useTranslation();

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorMessage message={t("error_api_message")} />;
  if (!searchResults.length)
    return <ErrorMessage message={t("no_products_found")} />;

  return (
    <>
      <section className="container mx-auto px-4 py-2">
        <Breadcrumb categories={categories} />
      </section>
      <section className="container mx-auto px-4 bg-white">
        <SearchResultsList results={searchResults} />
      </section>
    </>
  );
};

export default SearchResultsPage;