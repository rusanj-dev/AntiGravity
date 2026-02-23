import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SearchPanel from './components/SearchPanel';
import NewShoesSection from './components/NewShoesSection';
import CuratedOutfitBanner from './components/CuratedOutfitBanner';
import FinishYourLook from './components/FinishYourLook';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <HeroSection />
        <SearchPanel />
        <NewShoesSection />
        <CuratedOutfitBanner />
        <FinishYourLook />
      </main>
      <Footer />
      <Toast />
    </>
  );
}
