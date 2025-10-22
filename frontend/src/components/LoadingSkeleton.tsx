export const ProductCardSkeleton = () => {
    return (
        <div className="flex border-b border-gray-200 py-4 animate-pulse">
            <div className="w-40 h-40 bg-gray-200 rounded mr-4 flex-shrink-0"></div>
            <div className="flex-1 flex flex-col justify-center">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
        </div>
    );
};

export const ProductDetailSkeleton = () => {
    return (
        <div className="container mx-auto p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="w-full h-96 bg-gray-200 rounded"></div>
                    <div className="flex flex-col space-y-4">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-10 bg-gray-200 rounded w-1/3"></div>
                        <div className="h-12 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const SearchResultsSkeleton = () => {
    return (
        <div className="container mx-auto p-6">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-6 animate-pulse"></div>
            <div className="bg-white rounded-lg shadow-md p-6">
                {[...Array(4)].map((_, i) => (
                    <ProductCardSkeleton key={i} />
                ))}
            </div>
        </div>
    );
};
