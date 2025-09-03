

import React, { useState, useEffect } from 'react';
import Header from './components/Nav';
import Home from './pages/Home';
import Destination from './pages/Destination';
import Crew from './pages/Crew';
import Technology from './pages/Technology';
import data from "./data/data.js";

// Desktop backgrounds
import bgHomeDesktop from './assets/home/background-home-desktop.jpg';
import bgDestinationDesktop from './assets/destination/background-destination-desktop.jpg';
import bgCrewDesktop from './assets/crew/background-crew-desktop.jpg';
import bgTechnologyDesktop from './assets/technology/background-technology-desktop.jpg';





// Mobile backgrounds
import bgHomeMobile from           './assets/home/background-home-mobile.jpg';
import bgDestinationMobile from    './assets/destination/background-destination-mobile.jpg';
import bgCrewMobile from            './assets/crew/background-crew-mobile.jpg';
import bgTechnologyMobile from      './assets/technology/background-technology-mobile.jpg';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Page-specific background images
  const getBackgroundImage = () => {
    // Determine which background set to use based on screen size
    const bgSet = isMobile ? {
      home: bgHomeMobile,
      destination: bgDestinationMobile,
      crew: bgCrewMobile,
      technology: bgTechnologyMobile
    } : {
      home: bgHomeDesktop,
      destination: bgDestinationDesktop,
      crew: bgCrewDesktop,
      technology: bgTechnologyDesktop
    };

    switch (currentPage) {
      case 'home':
        return `url(${bgSet.home})`;
      case 'destination':
        return `url(${bgSet.destination})`;
      case 'crew':
        return `url(${bgSet.crew})`;
      case 'technology':
        return `url(${bgSet.technology})`;
      default:
        return `url(${bgSet.home})`;
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center font-inter text-white transition-all duration-500 ease-in-out"
      style={{ backgroundImage: getBackgroundImage() }}
    >
      <div className="min-h-screen bg-black bg-opacity-70 px-4 md:px-12 lg:p-16">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="mt-0 lg:mt-0">
          {(() => {
            switch (currentPage) {
              case 'home':
                return <Home />;
              case 'destination':
                return <Destination data={data.destinations} />;
              case 'crew':
                return <Crew data={data.crew} />;
              case 'technology':
                return <Technology data={data.technology} />;
              default:
                return <Home />;
            }
          })()}
        </main>
      </div>
    </div>
  );
};

export default App;