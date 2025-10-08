import React from "react";
import { Link } from "react-router";

const Installation = () => {
  return (
    <div className="mt-12 max-w-[1280px]  mx-auto ">
      <div className="text-center">
        <h2 className="font-bold text-3xl mb-4">Your Installed Apps</h2>
        <p className="text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex justify-between p-6">
        <h1 className="font-bold text-3xl"> 1 Apps Found </h1>
        <select class="select">
          <option disabled selected>
            Pick a color
          </option>
          <option>Crimson</option>
          <option>Amber</option>
          <option>Velvet</option>
        </select>
      </div>


      <main className="bg-gray-200 shadow-sm m-6 p-2 rounded-xl">
        <div className="flex justify-between items-center">
        <div className="flex justify-between gap-4 items-center">
          <div>
            <img className="rounded-xl" src="src/assets/demo-app (2).webp" alt="" />
          </div>
          <div>
            <h2>Forest: Focus for Productivity</h2>
            <div className="flex  gap-2">
              <p className="flex items-center gap-1">
                {" "}
                <img
                  className="w-4 h-4"
                  src="../../../src/assets/icon-downloads.png"
                  alt="download"
                />
                3m
              </p>
              <p className="flex items-center gap-1 ">
                <img
                  className="w-4 h-4"
                  src="../../../src/assets/icon-ratings.png"
                  alt="ratings"
                />
                5.2
              </p>
              <p> 555mb </p>
            </div>
          </div>
        </div>

        <div>
          <Link className="btn"> Uninstall</Link>
        </div>
        </div>
      </main>
    </div>
  );
};

export default Installation;
