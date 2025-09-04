
import React, { useState } from 'react';
const Technology = ({ data }) => {
  const [currentTech, setCurrentTech] = useState(data[0]);

  return (
    <section className="flex flex-col lg:flex-row  items-center justify-center lg:justify-between p-4 min-h-[70vh] sm:min-h-[100vh]">
      
      <div className="flex-1 mt-8 lg:mt-0 lg:mr-24 text-center lg:text-left">

        <h2 className="text-xl  font-barlow-condensed md:text-3xl font-light uppercase tracking-widest text-gray-400 mb-8">
          <span className="font-bold mr-2 text-gray-500">03</span> Space Launch 101
        </h2>
       {/* image to display on small screens  */}
     <div className=" flex justify-center lg:justify-end mt-[2rem] mb-10 lg:hidden  px-0 sm:px-0">
        <img
          src={currentTech.image}
          alt={currentTech.name}
          className="w-full min-w-[100vw]  h-60 object-cover "
        />
      </div>



        <nav className="flex justify-center lg:justify-start space-x-4 mb-8">
          {data.map((tech, index) => (
            <button
              key={tech.name}
              onClick={() => setCurrentTech(tech)}
              className={`w-12 h-12 rounded-full border border-gray-500 flex items-center justify-center text-xl font-bold transition-colors duration-300
                ${currentTech.name === tech.name ? 'bg-white text-black' : 'text-white hover:border-white'}
              `}
            >
              {index + 1}
            </button>
          ))}
        </nav>
        <p className="uppercase text-xl md:text-2xl font-light text-gray-400 font-bellefair">The Terminology...</p>
        <h1 className="text-4xl md:text-6xl font-bold uppercase mt-2 font-bellefair">{currentTech.name}</h1>
        <p className="mt-4 !sm:pb-20 text-gray-300 max-w-lg leading-relaxed flex sm:justify-center-center font-barlow">{currentTech.description}</p>
      </div>
      {/* image to display on large screens  */}
      <div className="flex-1  justify-center lg:justify-end mt-[2rem] sm:mt-[5rem] hidden lg:block">
        <img
          src={currentTech.image}
          alt={currentTech.name}
          className="w-full max-w-lg h-96 object-cover "
        />
      </div>
    </section>
  );
};

export default Technology;