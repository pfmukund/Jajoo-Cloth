import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { Atmosphere } from "./components/Atmosphere";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";
import { Cursor } from "./components/Cursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { WhatsAppFab } from "./components/WhatsAppFab";
import { SeoOrganization } from "./components/Seo";

import Home from "./pages/Home";

// Sub-pages are split into separate chunks so the initial Home payload
// stays small. They load on demand when the user navigates.
const About    = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./pages/Products"));
const Contact  = lazy(() => import("./pages/Contact"));

// FabricStorm is an easter-egg overlay. Defer it so it doesn't sit in the
// critical bundle.
const FabricStorm = lazy(() =>
  import("./components/FabricStorm").then((m) => ({ default: m.FabricStorm }))
);

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        id="main"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Suspense fallback={null}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Smooth-scroll is a polish, not a load-critical feature. Defer the Lenis
    // module so it leaves the main bundle and parses on idle time after first
    // paint instead of competing with hydration.
    let raf = 0;
    let cancelled = false;
    type LenisHandle = { raf: (t: number) => void; destroy: () => void };
    let lenis: LenisHandle | null = null;

    const idle: (cb: () => void) => number =
      typeof (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback === "function"
        ? (window as unknown as { requestIdleCallback: (cb: () => void) => number }).requestIdleCallback
        : ((cb: () => void) => window.setTimeout(cb, 250)) as unknown as (cb: () => void) => number;

    idle(() => {
      if (cancelled) return;
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        lenis = new Lenis({
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        const tick = (time: number) => {
          lenis?.raf(time);
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SeoOrganization />
      <Loader />
      <Atmosphere />
      <Cursor />
      <ScrollProgress />
      <Suspense fallback={null}><FabricStorm /></Suspense>
      <Nav />
      <ScrollToTopOnRoute />
      <AppRoutes />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
