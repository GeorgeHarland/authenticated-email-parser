import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import DashboardPage from './pages/Dashboard';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { user, loading } = useAuth()

    if (loading) return <div>Loading...</div>

    return user ? children : <Navigate to="/login" />
}

const AppRoutes = () => {
    const { user } = useAuth()

    return (
        <BrowserRouter>
            <Routes>
                <Route 
                    path="/login" 
                    element={user ? <Navigate to="/" /> : <LoginPage />} 
                />
                <Route 
                    path="/" 
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    } 
                />
            </Routes>
        </BrowserRouter>
    )
}

const App = () => {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    )
}

export default App;
