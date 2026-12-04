import React, { useEffect } from 'react';
import usePageSEO from '../hooks/usePageSEO';
import { useLanguage } from '../context/LanguageContext';
import GameStudioApp from '../game-studio/App';
import '../game-studio/game-studio.css';

export default function GameStudioPage() {
  const { lang } = useLanguage();
  usePageSEO({
    title: lang === 'en' ? 'Xlerion Game Studio | Serious Games & Simulators' : 'Xlerion Game Studio | Simuladores y Videojuegos Serios',
    description: lang === 'en' ? 'Industrial simulators, serious games and interactive 3D experiences by Xlerion.' : 'Simuladores industriales, videojuegos serios y experiencias 3D interactivas de Xlerion.',
    path: '/game-studio',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="gamestudio-root">
      <GameStudioApp />
    </div>
  );
}
