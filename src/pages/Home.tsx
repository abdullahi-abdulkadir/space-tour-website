const Home = () => {
  return (
    <section 
      className="flex flex-col lg:flex-row items-center justify-center lg:justify-between min-h-[80vh]  lg:p-0 bg-cover bg-no-repeat bg-center"
    >
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left ">
        <h1 className="text-xl md:text-3xl font-barlow-condensed uppercase tracking-widest mt-0 text-[#d0d6f9]">
          So, you want to travel to
        </h1>
        <h2 className="text-6xl md:text-9xl font-bellefair font-normal text-white uppercase mt-4">
          Space
        </h2>
        <p className="mt-6 text-sm md:text-base max-w-md lg:max-w-lg leading-relaxed text-[#d0d6f9] font-barlow font-normal ">
          Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of this world experience!
        </p>
      </div>
      <button className="mt-12 lg:mt-0 bg-white font-bellefair font-normal text-[#0b0d17] uppercase w-40 h-40 rounded-full text-xl hover:scale-110 transition-transform duration-300 mx-auto lg:mr-60">
        Explore
      </button>
    </section>
  );
};

export default Home;