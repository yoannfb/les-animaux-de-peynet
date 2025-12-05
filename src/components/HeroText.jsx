import React, { useState, useEffect } from 'react';

export default function HeroText() {
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const [titleText, setTitleText] = useState('');
  const [subtitleText, setSubtitleText] = useState('');

  const fullTitle = "Les Animaux de Peynet";
  const fullSubtitle = "Votre Pet-Sitter de confiance";

  useEffect(() => {
    // Commencer après 3 secondes
    const startTimer = setTimeout(() => {
      setShowTitle(true);
    }, 3000);

    return () => clearTimeout(startTimer);
  }, []);

  // Animation du titre
  useEffect(() => {
    if (!showTitle) return;

    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullTitle.length) {
        setTitleText(fullTitle.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        // Lancer le sous-titre après le titre
        setTimeout(() => setShowSubtitle(true), 300);
      }
    }, 80);

    return () => clearInterval(timer);
  }, [showTitle]);

  // Animation du sous-titre
  useEffect(() => {
    if (!showSubtitle) return;

    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullSubtitle.length) {
        setSubtitleText(fullSubtitle.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        // Afficher le bouton après le sous-titre
        setTimeout(() => setShowButton(true), 300);
      }
    }, 60);

    return () => clearInterval(timer);
  }, [showSubtitle]);

  return (
    <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center z-30">
      {/* Titre avec effet machine à écrire */}
      <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white drop-shadow-lg min-h-[3rem]">
        {titleText}
        {showTitle && titleText.length < fullTitle.length && (
          <span className="animate-pulse">|</span>
        )}
      </h2>

      {/* Sous-titre avec effet machine à écrire */}
      <p className="text-lg md:text-xl mb-8 text-white drop-shadow-lg min-h-[2rem]">
        {subtitleText}
        {showSubtitle && subtitleText.length < fullSubtitle.length && (
          <span className="animate-pulse">|</span>
        )}
      </p>

      {/* Bouton avec animation fade-in */}
      {showButton && (
        <a 
          href="#contact" 
          className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition animate-fade-in"
          style={{
            animation: 'fadeIn 0.8s ease-in'
          }}
        >
          Demander un devis
        </a>
      )}

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}