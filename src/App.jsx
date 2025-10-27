import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./Components/LoginPage";
import Dashboard from "./Components/Dashboard";
import ProtectedRoute from "./Components/ProtectedRoute"; // ✅ import this
import OverviewPage from './pages/OverviewPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        {/* ✅ Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="overview" element={<OverviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;
