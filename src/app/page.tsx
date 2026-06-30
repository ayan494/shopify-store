'use client';

import React from 'react';
import { Loader } from '@/components/Loader';
import { IconSprite } from '@/components/IconSprite';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { PulseDiv } from '@/components/PulseDiv';
import { FeaturedSection } from '@/components/sections/FeaturedSection';
import { WhySection } from '@/components/sections/WhySection';
import { BestsellersSection } from '@/components/sections/BestsellersSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';
import { Footer } from '@/components/sections/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { ExitIntentModal } from '@/components/ExitIntentModal';
import { StickyAddToCart } from '@/components/StickyAddToCart';
import { ToastHost } from '@/components/ToastHost';
import { ScrollReveal } from '@/components/ScrollReveal';
import { AppProvider } from '@/context/AppContext';

function PageContent() {
  return (
    <>
      <Loader />
      <IconSprite />
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <PulseDiv />
        <FeaturedSection />
        <WhySection />
        <PulseDiv />
        <BestsellersSection />
        <ReviewsSection />
        <StatsSection />
        <FAQSection />
        <NewsletterSection />
      </main>
      <Footer />
      <StickyAddToCart />
      <CartDrawer />
      <QuickViewModal />
      <ExitIntentModal />
      <ToastHost />
      <ScrollReveal />
    </>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <PageContent />
    </AppProvider>
  );
}
