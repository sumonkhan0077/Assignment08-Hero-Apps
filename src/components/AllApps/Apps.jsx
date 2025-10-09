import React, { useState, useEffect } from "react";
import SeeAllApps from "../SeeAllApps/SeeAllApps";
import useProducts from "../Hooks/useProducts";
import Sppner from "../sppiner/Sppner";
import AppNotFound from "../AppNotFound/AppNotFound";

const Apps = () => {
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false); 

  const { products, loading } = useProducts();

  const term = search.trim().toLowerCase();

  const searchProducts = term
    ? products.filter((product) =>
        product.title.toLowerCase().includes(term)
      )
    : products;

  useEffect(() => {

          if (search === "") {
            setSearchLoading(false);
            return; 
        }
           
        setSearchLoading(true);
        
      const timeout = setTimeout(() => {
          setSearchLoading(false);
          }, 600); 
       return () => clearTimeout(timeout);
     }, [search]);

  return (
    <div className="mt-12 max-w-[1280px] mx-auto">
      <div className="text-center">
        <h2 className="font-bold text-3xl mb-4">Our All Applications</h2>
        <p className="text-[#627382]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <main className="mt-8 p-4">
        <div className="mb-6 flex justify-between">
          <h1 className="font-semibold text-2xl">
            ({searchProducts.length}) Apps Found
          </h1>
          <div>
            <label className="input">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                required
                placeholder="Search"
              />
            </label>
          </div>
        </div>

        <div>
          {loading || searchLoading ? (
            <Sppner />
          ) : searchProducts.length === 0 ? (
            <div>
              <h1 className="text-center font-bold text-8xl mt-25 mb-25 text-[#15b1ff92]">No App Found</h1>
            </div>
          ) : (
            <div className="grid grid-cols-1  md:grid-cols-4 place-items-center gap-4">
              {searchProducts.map((product) => (
                <SeeAllApps key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Apps;
