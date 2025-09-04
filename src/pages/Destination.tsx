


import React, { useState } from 'react';
const Destination = ({ data }) => {
  const [currentDestination, setCurrentDestination] = useState(data[0]);

  return (
    <section className="flex flex-col lg:flex-row items-center justify-center p-4 ">
      <div className="flex-1 text-center lg:text-left">
        <h2 className="text-xl md:text-3xl font-light uppercase tracking-widest text-gray-400 mb-8">
          <span className=" font-bold  font-barlow condensed mr-2 text-gray-500">01</span> Pick your destination
        </h2>
        <img
          src={currentDestination.image}
          alt={currentDestination.name}
          className="w-64 h-64 md:w-96 md:h-96 mx-auto lg:mx-0 object-cover rounded-full mt-8"
        />
      </div>
      <div className="flex-1 mt-8 lg:mt-0 lg:ml-24">
        <nav className="flex justify-center  lg:justify-start space-x-4 mb-8 ">
          {data.map((dest) => (
            <button
              key={dest.name}
              onClick={() => setCurrentDestination(dest)}
              className={`
                uppercase font-light tracking-widest text-sm md:text-base transition-all duration-300 lg:ml-[11rem] font-barlow-condensed
                ${currentDestination.name === dest.name ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-white'}
              `}
            >
              {dest.name}
            </button>
          ))}
        </nav>
        <h1 className="text-6xl text-center md:text-8xl font-bold uppercase lg:ml-[0rem] font-bellefair ">{currentDestination.name}</h1>
        <p className="mt-4 text-gray-300 max-w-lg leading-relaxed text-center  lg:ml-[3rem] font-barlow">{currentDestination.description}</p>
        <div className="  mt-8 pt-8 border-t border-gray-600 flex flex-col  md:flex-row space-y-4 md:space-y-0 md:space-x-16  justify-center    text-center md:text-left">
          <div  className= "lg:ml-[8rem]">
            <p className="uppercase text-sm tracking-widest text-gray-400 text-barlow-condensed">Avg. distance</p>
            <p className="text-3xl font-thin uppercase mt-2 font-bellefair">{currentDestination.distance}</p>
          </div>
          <div >
            <p className="uppercase text-sm tracking-widest text-gray-400">Est. travel time</p>
            <p className="text-3xl font-thin uppercase mt-2 font-bellefair">{currentDestination.travelTime}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Destination;