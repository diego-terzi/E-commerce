// src/pages/HomePage.js
import React from 'react';
import HeroSection from '../components/HeroSection';
import Categories from '../components/Categories';
import ReviewsSection from '../components/ReviewsSection';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

function HomePage() {
    return (
        <div>
          <HeroSection />
          <AboutSection />
          <Categories />
          <ReviewsSection />
          <Footer />
        </div>
      );
}

export default HomePage;
