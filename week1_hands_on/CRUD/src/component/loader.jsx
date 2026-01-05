import { useLoaderContext } from "../hook/loaderHook.js";

function Loader() {
  const { loading } = useLoaderContext();
  return (
    <>
      {loading && (
        <div class="relative flex justify-center items-center min-h-screen">
          <div class="absolute animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-purple-500"></div>
          <img
            src="https://www.svgrepo.com/show/509001/avatar-thinking-9.svg"
            class="rounded-full h-28 w-28"
          ></img>
        </div>
      )}
    </>
  );
}

export default Loader;
