import AdminPanel from "./pages/AdminPanel";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import DevProfile from "./pages/DevProfile";
import JobFeed from "./pages/JobFeed";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import Login from "./pages/Login";
import Register from "./pages/Register";

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center"><div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/recruiter" element={<RecruiterDashboard />} />
          <Route path="/profile" element={<DevProfile />} />
          <Route path="/feed" element={<JobFeed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/login" />} />
          {/* More routes will be added as we build more pages */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}