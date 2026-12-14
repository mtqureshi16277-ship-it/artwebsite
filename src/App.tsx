import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {AnnouncementBar} from './components/AnnouncementBar';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {ScrollManager} from './components/ScrollManager';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {GalleryPage} from './pages/GalleryPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {ServicesPage} from './pages/ServicesPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{opacity: 0, y: 6}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -4}}
        transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <div className="flex min-h-screen flex-col bg-[#0B0C0E] text-[#F4F5F7]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-orange-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
          >
            Skip to main content
          </a>

          <AnnouncementBar />
          <Header />

          <main id="main-content" className="flex-1">
            <AnimatedRoutes />
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
