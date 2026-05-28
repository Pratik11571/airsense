import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from '@/components/common/Sidebar';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Analytics  = lazy(() => import('./pages/Analytics'));
const History    = lazy(() => import('./pages/History'));
const Alerts     = lazy(() => import('./pages/Alerts'));
const Arduino    = lazy(() => import('./pages/Arduino'));

const SuspenseFallback = (
  <div className="flex flex-1 items-center justify-center h-full">
    <LoadingSpinner />
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden bg-bg">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Suspense fallback={SuspenseFallback}>
            <Routes>
              <Route path="/"          element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/history"   element={<History />} />
              <Route path="/alerts"    element={<Alerts />} />
              <Route path="/arduino"   element={<Arduino />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}
