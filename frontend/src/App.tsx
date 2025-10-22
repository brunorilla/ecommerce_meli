import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Header from "./components/Header.tsx";
import LoadingScreen from "./components/LoadingScreen";
import ErrorBoundary from "./components/ErrorBoundary";

// Lazy load pages for better performance
const HomePage = lazy(() => import("./pages/HomePage"));
const SearchResultsPage = lazy(() => import("./pages/SearchResultsPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));

function App() {
    return (
        <ErrorBoundary>
            <Router>
                <Header />
                <Suspense fallback={<LoadingScreen />}>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/items" element={<SearchResultsPage />} />
                        <Route path="/items/:id" element={<ProductDetailPage />} />
                    </Routes>
                </Suspense>
            </Router>
        </ErrorBoundary>
    );
}

export default App;