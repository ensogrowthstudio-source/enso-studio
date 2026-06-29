import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Portfolio from './components/Portfolio.tsx';
import ServicesComp from './components/Services.tsx';
import Footer from './components/Footer.tsx';
import CampaignLaunch from './pages/CampaignLaunch.tsx';
import About from './pages/About.tsx';
import PortfolioFull from './pages/PortfolioFull.tsx';
import ProjectDetail from './pages/ProjectDetail.tsx';
import ServicesPage from './pages/Services.tsx';
import PricesPage from './pages/Prices.tsx';
import Contact from './pages/Contact.tsx';
import MobileCTA from './components/MobileCTA.tsx';
import NotFound from './pages/NotFound.tsx';
import SocialMarketingDIY from './pages/SocialMarketingDIY.tsx';
import Blog from './pages/Blog.tsx';
import BlogPost from './pages/BlogPost.tsx';
import ReadyMade from './pages/ReadyMade.tsx';
import OneStopShopWidget from './components/OneStopShopWidget.tsx';
import BlogWidget from './components/BlogWidget.tsx';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <main className="flex flex-col animate-apple">
    <Hero />
    <ServicesComp />
    <OneStopShopWidget />
    <Portfolio />
    <BlogWidget />
  </main>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />

      {/* High-Conversion Sticky Bar */}
      <MobileCTA />

      <div className="relative min-h-screen selection:bg-black selection:text-white bg-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/campanie" element={<CampaignLaunch />} />
          <Route path="/despre" element={<About />} />
          <Route path="/servicii" element={<ServicesPage />} />
          <Route path="/social-marketing-diy" element={<SocialMarketingDIY />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/site-uri-gata-facute" element={<ReadyMade />} />

          <Route path="/preturi" element={<PricesPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portofoliu" element={<PortfolioFull />} />
          <Route path="/portofoliu/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
};

export default App;