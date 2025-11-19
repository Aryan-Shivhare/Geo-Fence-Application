import {
    Navigate,
    Route,
    BrowserRouter as Router,
    Routes,
} from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { SidebarProvider } from "./context/SidebarContext";
import AlertHistory from "./pages/AlertHistory";
import Alerts from "./pages/Alerts";
import Contacts from "./pages/Contacts";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import GeoFence from "./pages/Geofence";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

function App() {
  return (
    <SidebarProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
          <Route 
            path="/geofence" 
            element={<ProtectedRoute><GeoFence /></ProtectedRoute>} 
          />
          <Route 
            path="/contacts" 
            element={<ProtectedRoute><Contacts /></ProtectedRoute>} 
          />
          <Route 
            path="/alert-history" 
            element={<ProtectedRoute><AlertHistory /></ProtectedRoute>} 
          />
          <Route 
            path="/alerts" 
            element={<ProtectedRoute><Alerts /></ProtectedRoute>} 
          />
          <Route 
            path="/profile" 
            element={<ProtectedRoute><Profile /></ProtectedRoute>} 
          />

          {/* Fallback for unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </SidebarProvider>
  );
}

export default App;
