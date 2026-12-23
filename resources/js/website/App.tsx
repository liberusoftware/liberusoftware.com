import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { CommandMenu } from './components/CommandMenu';
import { CookieConsentProvider } from './components/CookieConsent';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastProvider } from './components/ToastContext';
import { useRouteDocumentMeta } from './lib/documentMeta';
import { Link, RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

function NotFoundView({ pathname }: { pathname: string }) {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <p className="font-mono text-xs text-[#91A8FF]">HTTP 404</p>
        <h1 className="optical-heading mt-3 text-3xl font-bold text-white">Page Not Found</h1>
        <p className="mt-3 text-sm text-[#AAB5C2]">
          No product or directory route matched{' '}
          <span className="font-mono text-[#F5F4EF]">{pathname}</span>.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/products"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#F5F4EF] px-5 py-2.5 text-sm font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF]"
          >
            <span>Browse All 16 Products</span>
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[rgba(170,181,194,0.22)] px-5 py-2.5 text-sm font-semibold text-[#F5F4EF] transition-colors hover:border-[#91A8FF] hover:text-[#91A8FF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { pathname, search } = useRouter();
  useRouteDocumentMeta(pathname, search);

  let page: React.ReactNode;
  if (pathname === '/') {
    page = <HomePage />;
  } else if (pathname === '/products') {
    page = <ProductsPage />;
  } else if (pathname.startsWith('/products/')) {
    const slug = pathname.slice('/products/'.length);
    page = <ProductDetailPage slug={slug} />;
  } else if (pathname === '/documentation') {
    page = <DocumentationPage />;
  } else if (pathname === '/about') {
    page = <AboutPage />;
  } else if (pathname === '/contact') {
    page = <ContactPage />;
  } else if (pathname === '/privacy-policy') {
    page = <LegalPage mode="privacy" />;
  } else if (pathname === '/cookies') {
    page = <LegalPage mode="cookies" />;
  } else if (pathname === '/terms') {
    page = <LegalPage mode="terms" />;
  } else if (pathname === '/refund-policy' || pathname === '/refunds') {
    page = <LegalPage mode="refund" />;
  } else {
    page = <NotFoundView pathname={pathname} />;
  }

  return (
    <div className="relative min-h-screen bg-[#101923] text-[#F5F4EF]">
      <AmbientBackground />
      <CommandMenu />
      <FloatingContact />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
              }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.14, ease: [0.16, 1, 0.3, 1] },
              }}
            >
              {page}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <RouterProvider>
          <CookieConsentProvider>
            <AppRoutes />
          </CookieConsentProvider>
        </RouterProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
