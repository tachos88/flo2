import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import KnowledgeCards from './pages/KnowledgeCards';
import ExerciseTips from './pages/ExerciseTips';
import NutritionTips from './pages/NutritionTips';
import Goals from './pages/Goals';
import Method from './pages/Method';
import WhyLifestyle from './pages/WhyLifestyle';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
          {/* Public: landing op /, methode op /methode */}
          <Route path="/" element={<Landing />} />
          <Route path="/methode" element={<Method />} />
          <Route path="/waarom" element={<WhyLifestyle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected (ingelogd) */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/kenniskaarten" element={<KnowledgeCards />} />
            <Route path="/beweegtips" element={<ExerciseTips />} />
            <Route path="/voedingstips" element={<NutritionTips />} />
            <Route path="/doelen" element={<Goals />} />
          </Route>

          {/* Onbekend pad → naar home */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;