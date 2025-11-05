export default function Loading() {
    return (
        <div className="transform transition-all duration-300 w-full h-96 bg-gray-800 rounded-xl animate-pulse">
            <div className="w-full h-48 bg-gray-700 rounded-t-xl"></div>
            <div className="p-4 space-y-3">
                <div className="h-6 bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            </div>
        </div>
    );
}