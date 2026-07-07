import Hero from '../../components/Hero/Hero';
import TrustedBy from '../../components/TrustedBy/TrustedBy';
import Features from '../../components/Features/Features';
import ProductShowcase from '../../components/ProductShowcase/ProductShowcase';
import CTA from '../../components/CTA/CTA';
import Testimonials from '../../components/Testimonials/Testimonials';
import FAQ from '../../components/FAQ/FAQ';

import Footer from '../../components/Footer/Footer';

import './Home.css';

export default function Home() {
  return (
    <div className="home-page-wrapper">

      <main className="landing-main-flow">

        <Hero />

        <TrustedBy />

        <Features />

        <ProductShowcase />

        

        <Testimonials />

        <FAQ />
        
        <CTA />

        

      </main>

      

    </div>
  );
}