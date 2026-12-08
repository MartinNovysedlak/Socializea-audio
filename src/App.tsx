"use client";

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Index from './pages/Index';
import Prenajom from './pages/Prenajom';
import EquipmentDetail from './pages/EquipmentDetail';
import Kontakt from './pages/Kontakt';
import Admin from './pages/Admin';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import Predaj from './pages/Predaj';
import ProductDetail from './pages/ProductDetail';
import ObchodnePodmienky from './pages/ObchodnePodmienky';
import PodmienkyPouzivania from './pages/PodmienkyPouzivania';
import PodmienkyZmluvy from './pages/PodmienkyZmluvy';
import NotFound from './pages/NotFound';
import FloatingCart from './components/FloatingCart';
import CookieBanner from './components/CookieBanner';
import ScrollToTop from './components/ScrollToTop';
import { useEquipment } from './hooks/useEquipment';
import AmbientBackground from './components/AmbientBackground';
import SeoDedupe from './components/SeoDedupe';
import AnalyticsInit from './components/AnalyticsInit';
import AdminAnalytics from './pages/AdminAnalytics';

function LegacyEquipmentRedirect() {
  const { id } = useParams();
  return <Navigate to={id ? `/prenajom/${id}` : '/prenajom'} replace />;
}

function App() {
  const { equipment, loading: equipmentLoading } = useEquipment();
  
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem("cyber_cart_quantities");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cyber_cart_quantities", JSON.stringify(quantities));
    } catch (e) {
      console.error("Nedá sa uložiť košík do localStorage:", e);
    }
  }, [quantities]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoDedupe />
      <AnalyticsInit />
      <AmbientBackground />
      
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route 
            path="/prenajom" 
            element={
              <Prenajom 
                quantities={quantities} 
                setQuantities={setQuantities} 
                equipment={equipment}
                loading={equipmentLoading}
              />
            } 
          />
          <Route 
            path="/prenajom/:id" 
            element={
              <EquipmentDetail 
                quantities={quantities} 
                setQuantities={setQuantities} 
                equipment={equipment}
              />
            } 
          />
          <Route path="/equipment/:id" element={<LegacyEquipmentRedirect />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/analytika" element={<AdminAnalytics />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPostDetail />} />
          <Route path="/predaj" element={<Predaj />} />
          <Route path="/predaj/:id" element={<ProductDetail />} />
          <Route path="/obchodne-podmienky" element={<ObchodnePodmienky />} />
          <Route path="/podmienky-pouzivania" element={<PodmienkyPouzivania />} />
          <Route path="/podmienky-zmluvy/2026-12-08" element={<PodmienkyZmluvy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Globálny plávajúci košík – zobrazí sa na všetkých stránkach, ak má položky */}
      <FloatingCart 
        quantities={quantities} 
        setQuantities={setQuantities} 
        equipment={equipment} 
      />
      <CookieBanner />
    </BrowserRouter>
  );
}

export default App;