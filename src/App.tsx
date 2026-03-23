import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Marketplace from './pages/Marketplace';
import Dashboard from './pages/Dashboard';
import CreateSkill from './pages/CreateSkill';
import SkillDetail from './pages/SkillDetail';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/skill/:id" element={<SkillDetail />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/create-skill" 
          element={
            <ProtectedRoute>
              <CreateSkill />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
