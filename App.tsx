import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>KLN Trading - Electrical & Plumbing Suppliers</title>
        <meta name="description" content="KLN Trading supplies electrical and plumbing goods with fast delivery and trusted brands. Contact us for quality products and competitive prices." />
        <link rel="canonical" href="https://yourdomain.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="KLN Trading - Electrical & Plumbing Suppliers" />
        <meta property="og:description" content="KLN Trading supplies electrical and plumbing goods with fast delivery and trusted brands." />
        <meta property="og:image" content="https://yourdomain.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <Products />
        <Services />
        <About />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;