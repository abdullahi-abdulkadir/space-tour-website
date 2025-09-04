

import React, { useState } from 'react';
// import data from "../data/data.js";

const Crew = ({ data }) => {
  const [currentCrew, setCurrentCrew] = useState(data[0]);

  return (
    <section className="flex flex-col lg:flex-row-reverse items-center justify-center p-4 min-h-[70vh]">
      <div className="flex-1 flex justify-center lg:justify-end">
        <img
          src={currentCrew.image}
          alt={currentCrew.name}
          className="w-64 h-64 md:w-96 md:h-96 object-contain"
        />
      </div>
      <div className="flex-1 mt-8 lg:mt-0 lg:mr-24 text-center lg:text-left">
        <h2 className="text-xl  font-barlow-condensed md:text-3xl font-light uppercase tracking-widest text-gray-400 mb-8">
          <span className="font-bold mr-2 text-gray-500">02</span> Meet your crew
        </h2>
        <p className="uppercase text-2xl md:text-4xl font-light font-bellefair text-gray-400">{currentCrew.role}</p>
        <h1 className="text-4xl md:text-6xl font-bold uppercase mt-2 font-bellefair">{currentCrew.name}</h1>
        <p className="mt-4 text-gray-300 max-w-lg leading-relaxed font-barlow">{currentCrew.bio}</p>
        <div className="flex justify-center lg:justify-start mt-8 space-x-4">
          {data.map((crewMember, index) => (
            <button
              key={index}
              onClick={() => setCurrentCrew(crewMember)}
              className={`w-4 h-4 rounded-full transition-colors duration-300
                ${currentCrew.name === crewMember.name ? 'bg-white' : 'bg-gray-600 hover:bg-gray-400'}
              `}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Crew;