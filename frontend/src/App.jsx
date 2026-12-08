
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import { AuthProvider } from "./context/AuthContext";
import "./App.css";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import BookParcelPage from "./pages/BookParcelPage";
import MyParcelsPage from "./pages/MyParcelsPage";

// Lazy load Agent Panel
const AgentPanel = lazy(() => import("./pages/AgentPanel"));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <NavBar />

          <main className="app-main">
            <Routes>
              {/* Public route */}
              <Route path="/" element={<LoginPage />} />

              {/* Routes accessible to logged-in users */}
              <Route element={<ProtectedRoute />}>
                <Route
                  path="/book-parcel"
                  element={<BookParcelPage />}
                />

                <Route
                  path="/my-parcels"
                  element={<MyParcelsPage />}
                />
              </Route>

              {/* Agent-only lazy-loaded route */}
              <Route element={<ProtectedRoute requiredRole="agent" />}>
                <Route
                  path="/agent"
                  element={
                    <Suspense
                      fallback={
                        <div className="page-container">
                          <div className="state-card state-card--loading">
                            <span className="spinner" aria-hidden="true" />
                            <p>Loading agent tools...</p>
                          </div>
                        </div>
                      }
                    >
                      <AgentPanel />
                    </Suspense>
                  }
                />
              </Route>

              {/* Invalid route */}
              <Route
                path="*"
                element={
                  <div className="page-container">
                    <div className="state-card not-found-card">
                      <span className="section-label">Error 404</span>
                      <h2>404 - Page Not Found</h2>
                      <p className="state-hint">
                        The page you requested does not exist or has moved.
                      </p>
                    </div>
                  </div>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
