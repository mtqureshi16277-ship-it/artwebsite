import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, Phone, X} from 'lucide-react';
import {BUSINESS_INFO} from '../data/business';

const NAV_ITEMS = [
  {label: 'Home', to: '/'},
  {label: 'About', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Gallery', to: '/gallery'},
  {label: 'Contact', to: '/contact'},
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const {pathname} = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-md ${
        isScrolled
          ? 'border-white/[0.12] bg-[#0B0C0E]/96 shadow-lg shadow-black/30'
          : 'border-white/[0.08] bg-[#0B0C0E]/88'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Clean text-based "Art's Automotive" wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-bold tracking-tight text-white transition-colors duration-150 hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm whitespace-nowrap shrink-0 sm:text-[1.65rem]"
        >
          {BUSINESS_INFO.wordmark}
        </Link>

        {/* Zone 2: 5 concise single-line navigation links with animated active/hover indicators */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({isActive}) =>
                `relative py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-orange-500/70 after:transition-all after:duration-200 hover:after:w-full'
                }`
              }
            >
              {({isActive}) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="header-nav-underline"
                      transition={{type: 'spring', stiffness: 420, damping: 34}}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-orange-500"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0E] whitespace-nowrap shrink-0"
          >
            Book Enquiry
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#16181D] text-zinc-100 transition-all duration-150 hover:border-orange-500/60 hover:text-white active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-white/[0.08] bg-[#101215] px-4 py-5 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{opacity: 0, x: -8}}
                  animate={{opacity: 1, x: 0}}
                  transition={{duration: 0.2, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1]}}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({isActive}) =>
                      `flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-orange-500/15 text-orange-400'
                          : 'text-zinc-200 hover:bg-white/[0.05] hover:text-orange-400'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-4">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:bg-orange-400 active:scale-[0.98]"
              >
                Book Enquiry
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#16181D] px-4 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:border-orange-500/60 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-orange-500" aria-hidden="true" />
                <span className="font-mono tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
