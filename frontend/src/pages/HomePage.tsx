import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchProducts } from "../hooks/useSearchProducts";
import SearchResultsList from "../components/SearchResultsList";
import LoadingScreen from "../components/LoadingScreen";
import ErrorMessage from "../components/ErrorMessage";
import { DEFAULT_QUERIES } from "../config/constants";

const getRandomQuery = (): string => {
  const randomIndex = Math.floor(Math.random() * DEFAULT_QUERIES.length);
  return DEFAULT_QUERIES[randomIndex];
};

const HomePage = () => {
  const { t } = useTranslation();
  const [randomQuery, setRandomQuery] = useState("");

  useEffect(() => {
    setRandomQuery(getRandomQuery());
  }, []);

  const { loading, searchResults, error } = useSearchProducts(randomQuery);

  const content = useMemo(() => {
    if (loading) return <LoadingScreen />;
    if (error) return <ErrorMessage message={t("error_api_message")} />;
    if (!searchResults.length) return <ErrorMessage message={t("no_products_found")} />;
    return <SearchResultsList results={searchResults} />;
  }, [loading, error, searchResults, t]);

  if (loading || error || !searchResults.length) {
    return content;
  }

  return (
    <main className="container mx-auto px-4 bg-white">
      {content}
    </main>
  );
};

export default HomePage;