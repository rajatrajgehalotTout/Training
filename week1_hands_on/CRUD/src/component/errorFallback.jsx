function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-lg w-[400px] mx-auto mt-60 ">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Error</h2>
        <button className="text-gray-600 hover:text-gray-900 text-2xl">
          &times;
        </button>
      </div>
      {error.message}
      <button
        className="inline-block px-7 py-1.5 overflow-hidden text-sm font-semibold transition-transform rounded-full group text text-white-700/70 bg-red-300/30 hover:bg-red-500/70 hover:text-white mt-4 cursor-pointer"
        onClick={resetErrorBoundary}
      >
        <span
          before="try again"
          class="relative py-1.5 transition-transform inline-block before:content-[attr(before)] before:py-1.5 before:absolute before:top-full group-hover:-translate-y-full"
        >
          try again
        </span>
      </button>
    </div>
  );
}
export default ErrorFallback;
