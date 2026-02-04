import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import PortalLogin from './pages/portal/PortalLogin';
import PortalHome from './pages/portal/PortalHome';
import { useAuthStore } from './store/useAuthStore';

// Simple wrapper for protected routes
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useAuthStore();

    if (!isAuthenticated) {
        return <Navigate to="/portal/login" replace />;
    }

    return <>{children}</>;
};

function App() {
    return (
        <BrowserRouter>
            <Toaster position="top-center" richColors />
            <Routes>
                {/* Public Redirect */}
                <Route path="/" element={<Navigate to="/portal/login" replace />} />

                {/* Portal Routes */}
                <Route path="/portal/login" element={<PortalLogin />} />
                <Route path="/portal/home" element={
                    <ProtectedRoute>
                        <PortalHome />
                    </ProtectedRoute>
                } />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/portal/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
