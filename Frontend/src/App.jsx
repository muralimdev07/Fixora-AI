import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import ShopDashboard from './pages/ShopDashboard';
import UploadDiagnosis from './pages/UploadDiagnosis';
import DiagnosisResult from './pages/DiagnosisResult';
import RepairHistory from './pages/RepairHistory';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<MainLayout />}>
          <Route path="customer/dashboard" element={<CustomerDashboard />} />
          <Route path="shop/dashboard" element={<ShopDashboard />} />
          <Route path="diagnosis/upload" element={<UploadDiagnosis />} />
          <Route path="diagnosis/result" element={<DiagnosisResult />} />
          <Route path="repair-history" element={<RepairHistory />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
