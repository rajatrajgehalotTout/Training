import List from "./pages/list.jsx";
import { Routes, Route } from "react-router-dom";
import UserDetail from "./pages/userDetail.jsx";
import Create from "./pages/create.jsx";
import LoaderContextProvider from "./context/LoaderContext.jsx";
import Loader from "./component/loader.jsx";
import { Toaster } from "react-hot-toast";
import { ErrorBoundary } from "react-error-boundary";
import Lightning from "./component/lightening.jsx";
import DataContextProvider from "./context/DataContext.jsx";

import ErrorFallback from "./component/errorFallback.jsx";

/* function App() {
  return (
    <>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <LoaderContextProvider>
          <Toaster />
          <Loader />
          <div style={{ width: "100%", height: "600px", position: "relative" }}>
            <Lightning hue={220} xOffset={0} speed={1} intensity={1} size={1} />
            <Routes>
              <Route path="/" element={<List />} />
              <Route path="/users/:id" element={<UserDetail />} />
              <Route
                path="/users/edit/:id"
                element={<Create btnText="update" method="put" />}
              />
              <Route
                path="/create"
                element={<Create btnText="create" method="post" />}
              />
              <Route path="*" element={<h1>404 Not Found</h1>} />
            </Routes>
          </div>
        </LoaderContextProvider>
      </ErrorBoundary>
    </>
  );
} */

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <LoaderContextProvider>
        <DataContextProvider>
          <div
            style={{
              position: "relative",
              width: "100%",
              minHeight: "100vh",
              overflow: "hidden",
            }}
          >
            {/* Lightning background */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
              }}
            >
              <Lightning
                hue={220}
                xOffset={0}
                speed={1}
                intensity={1}
                size={1}
              />
            </div>

            {/* App content */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
              }}
            >
              <Toaster />
              <Loader />
              <Routes>
                <Route path="/" element={<List />} />
                <Route path="/users/:id" element={<UserDetail />} />
                <Route
                  path="/users/edit/:id"
                  element={<Create btnText="update" method="put" />}
                />
                <Route
                  path="/create"
                  element={<Create btnText="create" method="post" />}
                />
                <Route path="*" element={<h1>404 Not Found</h1>} />
              </Routes>
            </div>
          </div>
        </DataContextProvider>
      </LoaderContextProvider>
    </ErrorBoundary>
  );
}

export default App;

//==================
