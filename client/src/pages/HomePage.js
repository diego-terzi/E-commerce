import React from 'react';
import Title from '../components/Title';
import AboutSection from '../components/AboutSection';
import Categories from '../components/Categories';
import TopProductsCarousel from '../components/TopProductsCarousel';
import ReviewsSection from '../components/ReviewsSection';
import Footer from '../components/Footer';

function HomePage() {
    return (
        <div>
            <Title />
            <TopProductsCarousel />
            <Categories />
            <AboutSection />
            <ReviewsSection />
            <Footer />
        </div>
    );
}

export default HomePage;
