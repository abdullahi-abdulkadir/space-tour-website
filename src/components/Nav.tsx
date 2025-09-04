
import logo from '../assets/shared/logo.svg';
import hamburger from '../assets/shared/icon-hamburger.svg';
import closeIcon from '../assets/shared/icon-close.svg'
import { React, useState } from 'react';



const Header = ({ currentPage, setCurrentPage }) => {
  const pages = ['home', 'destination', 'crew', 'technology'];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getPageNumber = (pageName) => {
    const index = pages.indexOf(pageName);
    return `0${index}`;
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false); // Close the menu after selecting a page
  };

  return (
    <header className="flex items-center justify-between p-6 relative z-50">
      <h1 className="">
       <img src={logo} alt="Logo" className="w-46px h-48px" />
      </h1>

      {/* Hamburger Menu Button for mobile */}
      <button 
        className="md:hidden text-white text-3xl z-50 p-2"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        
        
      <img   src={isMenuOpen ? closeIcon : hamburger}  alt={closeIcon? "close": "menu"} className="w-10 h-10"   />
      
      </button>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-4 md:space-x-8 lg:space-x-12 p-4 bg-white bg-opacity-5 backdrop-filter backdrop-blur-lg">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`
              uppercase font-light tracking-widest text-sm md:text-base transition-all duration-300
              ${currentPage === page ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-white  font-normal font-barlow condensed'}
            `}
          >
            <span className="font-bold mr-2">{getPageNumber(page)}</span>
            {page}
          </button>
        ))}
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="fixed top-0 right-0 w-64 h-screen pt-24 pr-8 bg-black bg-opacity-70 backdrop-filter backdrop-blur-xl transition-transform duration-300 transform translate-x-0 md:hidden">
          <nav className="flex flex-col space-y-8">
            {pages.map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`
                  block uppercase font-light tracking-widest text-sm md:text-base transition-all duration-300 w-full text-left p-4
                  ${currentPage === page ? 'text-white border-r-2 border-white' : 'text-gray-400 hover:text-white'}
                `}
              >
                <span className="font-bold mr-2">{getPageNumber(page)}</span>
                {page}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;


