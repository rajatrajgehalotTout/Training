import { UseLoaderContext } from "../../hooks/loaderHook.js";

export default function Loader() {
  const { loading } = UseLoaderContext();
  if (!loading) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 border-b-blue-600"></div>
        <p className="mt-6 text-gray-700 text-lg font-medium">Loading ...</p>
      </div>
    </div>
  );
}
