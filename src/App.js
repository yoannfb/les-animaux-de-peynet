import React from 'react';
import ContactForm from './components/ContactForm';
import HeroText from './components/HeroText';


function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">🐾 Les Animaux de Peynet</h1>
          <div className="space-x-6">
            <a href="#services" className="text-gray-600 hover:text-indigo-600 transition">Services</a>
            <a href="#about" className="text-gray-600 hover:text-indigo-600 transition">À propos</a>
            <a href="#zones" className="text-gray-600 hover:text-indigo-600 transition">Zones d'interventions</a>
            <a href="#contact" className="text-gray-600 hover:text-indigo-600 transition">Contact</a>
            <a href="#temoignages" className="text-gray-600 hover:text-indigo-600 transition">Témoignages</a>
          </div>
        </nav>
      </header>

{/* Hero Section */}
<section className="relative h-screen overflow-hidden">
  
  {/* Vidéo en background */}
  <video 
    autoPlay 
    loop 
    muted 
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/dogrunning2.mp4" type="video/mp4" />
    Votre navigateur ne supporte pas les vidéos HTML5.
  </video>
  
  {/* Overlay sombre pour lisibilité du texte */}
  <div className="absolute inset-0 bg-black bg-opacity-40 z-20"></div>

   {/* Texte avec effet typewriter */}
  <HeroText />
</section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Mes Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Garde à domicile</h3>
              <p className="text-gray-600">Votre animal reste dans son environnement familier</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Visites quotidiennes</h3>
              <p className="text-gray-600">Une ou plusieurs visites selon vos besoins</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Photos & nouvelles</h3>
              <p className="text-gray-600">Recevez des nouvelles régulières</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">À propos</h2>
            <p className="text-lg text-gray-600 mb-4">
              Passionné par les animaux depuis toujours, je propose des services de pet-sitting 
              professionnels et personnalisés à La Balme-de-Sillingy et alentours.
            </p>
            <p className="text-lg text-gray-600">
              Avec plus de 5 ans d'expérience, formé aux premiers secours animaliers et assuré.
            </p>
          </div>
        </div>
      </section>

{/* Localisation */}
<section id="zones" className="py-16 bg-gray-100">
  <div className="container mx-auto px-4">
    <img
        src="/localisation.png" 
        alt="Les animaux de Peynet" 
        className="max-w-full h-auto rounded-lg shadow-lg"
    />
  </div>
</section>

{/* Contact Section */}
<section id="contact" className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Contactez-moi</h2>
    <ContactForm />
  </div>
</section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Les Animaux de Peynet. Tous droits réservés.</p>
          <p className="text-gray-400 mt-2">Fait avec ❤️ pour les animaux</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
