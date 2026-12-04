import {useCallback, useEffect, useState } from "react";
import {GameProvider, useGame } from './context/GameContext';
import {useKonami, useScrollLock } from './lib/hooks';
import {Loader } from './components/Loader';
import {Header } from './components/Header';
import {Hero } from './components/Hero';
import {Overlays } from './components/Overlays';
import {TrailerModal, WishlistModal } from './components/Modals';
import {Footer } from './components/Footer';
import {Studio } from './sections/Studio';
import {Flagship } from './sections/Flagship';
import {Games } from './sections/Games';
import {Pillars, Tech } from './sections/Pillars';
import {Process } from './sections/Process';
import {Arcade } from './sections/Arcade';
import {Awards } from './sections/Awards';
import {News } from './sections/News';
import {Community, Roadmap } from './sections/Community';
import {Publishing } from './sections/Publishing';
import {Careers } from './sections/Careers';
import {FAQ, PressKit } from './sections/PressKit';
import {Contact } from './sections/Contact';

function shouldShowLoader() {try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("xlerion-booted");
  } catch {return true;
  }
}

function Site() {const { setBooted, unlock, setRetro, visit } = useGame();
  const [loading, setLoading] = useState(shouldShowLoader);
  useScrollLock(loading);

  // Loader skipped (same session / reduced motion): boot straight away.
  useEffect(() => {if (!loading) {
      setBooted(true);
      unlock("boot");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onLoaderDone = useCallback(() => {try {
      sessionStorage.setItem("xlerion-booted", "1");
    } catch {/* ignore */
    }
    setLoading(false);
    setBooted(true);
    window.setTimeout(() => unlock("boot"), 600);
  }, [setBooted, unlock]);

  // ↑ ↑ ↓ ↓ ← → ← → B A
  useKonami(() => {unlock("konami");
    setRetro((r) => !r);
  });

  // Every section crossing the middle of the viewport counts(+XP).
  useEffect(() => {const els = document.querySelectorAll("[data-section]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          const id = en.target.getAttribute("data-section");
          if (en.isIntersecting && id) visit(id);
        });
      },
      {rootMargin: "-40% 0px -40% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [visit]);

  return (
    <>
      {loading && <Loader onDone={onLoaderDone} />}
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Studio />
        <Flagship />
        <Games />
        <Pillars />
        <Tech />
        <Process />
        <Arcade />
        <Awards />
        <News />
        <Community />
        <Roadmap />
        <Publishing />
        <Careers />
        <PressKit />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Overlays />
      <TrailerModal />
      <WishlistModal />
    </>
  );
}

export default function App() {return (
    <GameProvider>
      <Site />
    </GameProvider>
  );
}
