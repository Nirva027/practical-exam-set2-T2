import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import { lazy, Suspense } from "react";

import { AuthProvider } from "./context/AuthContext";

import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import ClassesPage from "./pages/ClassesPage";
import MyBookingsPage from "./pages/MyBookingsPage";

const AdminPanel = lazy(() =>
    import("./pages/AdminPanel")
);

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Navigation />

                <Routes>
                    <Route
                        path="/"
                        element={<LoginPage />}
                    />

                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/classes"
                            element={<ClassesPage />}
                        />

                        <Route
                            path="/my-bookings"
                            element={<MyBookingsPage />}
                        />
                    </Route>

                    <Route
                        path="/admin"
                        element={
                            <Suspense
                                fallback={
                                    <p>Loading Admin Panel...</p>
                                }
                            >
                                <AdminPanel />
                            </Suspense>
                        }
                    />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;