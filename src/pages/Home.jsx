import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div className="flex flex-col justify-center items-center md:mt-20 mt-32 font-display ">
        <h1 className=" heading md:text-6xl font-bold bg-[var(--wood-text)] text-transparent bg-clip-text text-5xl">
          X & O Worlds
        </h1>
        <p className=" text-white/50  md:text-lg ">
          A timeless game carved in wood
        </p>
        <div className="btn-container flex flex-col w-96 mt-20 gap-3 items-center ">
          <Link to="/game" state={{ mode: "2player" }} className=" w-full ">
            <button className="btn ">Play with Friends</button>
          </Link>
          <Link to="/game" state={{ mode: "computer" }} className="w-full">
            <button className="btn ">Play with the Computer</button>
          </Link>
        </div>
      <div className="h-full bottom-0  w-full text-center py-4 text-white/20 text-xs md:mt-60 mt-96 ">
        X & O Worlds © 2025 | Crafted by Kathirvel
      </div>
      </div>
    </div>
  );
};

export default Home;
