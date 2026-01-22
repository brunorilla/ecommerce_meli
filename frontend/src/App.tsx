import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LoadingScreen from "./components/LoadingScreen";
import { ROUTES } from "./config/constants";

const HomePage = lazy(() => import("./pages/HomePage"));
const SearchResultsPage = lazy(() => import("./pages/SearchResultsPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));

function App() {
  return (
    <Router>
      <Header />
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ITEMS} element={<SearchResultsPage />} />
          <Route path={ROUTES.ITEM_DETAIL} element={<ProductDetailPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;