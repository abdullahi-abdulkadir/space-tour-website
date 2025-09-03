import europa  from '../assets/destination/image-europa.png';
import mars  from '../assets/destination/image-mars.png';
import moon  from '../assets/destination/image-moon.png';
import titan  from '../assets/destination/image-titan.png';

import douglas  from '../assets/crew/image-douglas-hurley.png';
import mark  from '../assets/crew/image-mark-shuttleworth.png';
import victor  from '../assets/crew/image-victor-glover.png';
import anousheh  from '../assets/crew/image-anousheh-ansari.png';


import launchVehicle from '../assets/technology/image-launch-vehicle-landscape.jpg';
import spaceport from '../assets/technology/image-spaceport-landscape.jpg';
import spaceCapsule from '../assets/technology/image-space-capsule-landscape.jpg';




const data = {
  destinations: [
    {
      name: 'Moon',
      image: moon,
      description: 'See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.',
      distance: '384,400 KM',
      travelTime: '3 DAYS'
    },
    {
      name: 'Mars',
      image: mars,
      description: 'Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s a great place to visit!',
      distance: '225 MIL. KM',
      travelTime: '9 MONTHS'
    },
    {
      name: 'Europa',
      image: europa,
      description: 'The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or stunning a cruise on the icy sea.',
      distance: '628 MIL. KM',
      travelTime: '3 YEARS'
    },
    {
      name: 'Titan',
      image: titan,
      description: 'The only moon known to have a dense atmosphere other than Earth, Titan is a prime target for space tourism. With its dense atmosphere and rich methane lakes, it is a truly unique destination.',
      distance: '1.6 BIL. KM',
      travelTime: '7 YEARS'
    }
  ],
  crew: [
    {
      name: 'Douglas Hurley',
      role: 'Commander',
      image: douglas,
      bio: 'Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.'
    },
    {
      name: 'Mark Shuttleworth',
      role: 'Mission Specialist',
      image: mark,
      bio: 'Mark Richard Shuttleworth is a South African entrepreneur, philanthropist, and commercial space traveler. He founded Canonical Ltd. and is the CEO of Ubuntu, a Linux-based operating system.'
    },
    {
      name: 'Victor Glover',
      role: 'Pilot',
      image: victor,
      bio: 'Victor J. Glover is a NASA astronaut, pilot, and engineer. He served as pilot of the SpaceX Crew-1 mission to the International Space Station, becoming the first African-American to complete a long-duration spaceflight.'
    },
    {
      name: 'Anousheh Ansari',
      role: 'Flight Engineer',
      image: anousheh,
      bio: 'Anousheh Ansari is an Iranian-American engineer and co-founder and chairman of Prodea Systems. She is the first Iranian woman in space and the first Muslim woman to fly to space as a tourist.'
    }
  ],
  technology: [
    {
      name: 'Launch Vehicle',
      image: launchVehicle,
      description: 'A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth\'s surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it\'s quite an awe-inspiring sight on the launch pad!'
    },
    {
      name: 'Spaceport',
      image: spaceport,
      description: 'A spaceport or cosmodrome is a site for launching or receiving spacecraft. While most modern spaceports have to deal with horizontal and vertical launches, our Spaceport is designed to handle all types of launches.'
    },
    {
      name: 'Space Capsule',
      image: spaceCapsule,
      description: 'A space capsule is an often-manned spacecraft that contains all the necessary equipment to survive in space. Our Space Capsule is designed to provide a comfortable and safe journey for up to 4 people.'
    }
  ]
};

export default data;