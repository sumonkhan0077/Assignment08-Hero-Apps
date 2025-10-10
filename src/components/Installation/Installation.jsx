
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import icondown from "../../assets/icon-downloads.png";
import iconratings from "../../assets/icon-ratings.png";

const Installation = () => {


  const [installApp, setInstallApp] = useState([]);
  const [sortOrder, setSortOrder] =useState('none')
  useEffect(() => {
    const savedApp = JSON.parse(localStorage.getItem("Install"));
    if (savedApp) setInstallApp(savedApp);
  }, []);

  const sortedItem = () => {
    if(sortOrder === "size-asc"){
      return [...installApp].sort((a,b) => a.size - b.size)
    }
    else if(sortOrder ==='size-dsc'){
      return [...installApp].sort((a,b) => b.size - a.size)
    }
    else{
      return installApp
    }
  }
 
  const handelAppRemove = id => {
    const savedApps = JSON.parse(localStorage.getItem("Install"));
    toast("Uninstalling the App")
    let updataAppList = savedApps.filter(p => p.id !== id);
    setInstallApp(updataAppList)
    localStorage.setItem('Install' , JSON.stringify(updataAppList));
  }


  return (
    <div className="mt-12 max-w-[1280px]  mx-auto ">
      
      <div className="text-center">
        <h2 className="font-bold text-3xl mb-4">Your Installed Apps</h2>
        <p className="text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex justify-between ml-22 mr-22 p-6">
        <h1 className="font-bold text-3xl"> {installApp.length} Apps Found </h1>
        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)} class="select">
          <option value='none' selected>
            Sort By Size
          </option>
          <option value='size-asc'>Low to High</option>
          <option value='size-dsc'>High to Low</option>
        </select>
      </div>
      
       <div className="text-center m-8 font-bold text-4xl">  
          {installApp.length === 0 && (
             <p className="pb-22 pt-22 text-[#0091ff]">No Apps Installed yet.</p>
          )}
      </div>

      <div>
        {sortedItem().map((p) => (
          <main key={p.id} className="bg-gray-200 shadow-sm ml-30 mr-30 mb-6 p-2 rounded-xl">
            <div className="flex justify-between items-center p-2">
              <div className="flex justify-between gap-4 items-center">
                <div>
                  <img
                    className="rounded-xl w-18 h-18"
                    src={p.image}
                    alt=""
                  />
                </div>
                <div>
                  <h2 className="font-medium text-xl  ">
                    {p.title}
                  </h2>
                  <div className="flex gap-4 mt-2 ">
                    <p className="flex items-center gap-1 text-[#00D390]">
                      {" "}
                      <img
                        className="w-4 h-4"
                        src={icondown}
                        alt="download"
                      />
                      {p.downloads}
                    </p>
                    <p className="flex items-center gap-1 text-[#FF8811]">
                      <img
                        className="w-4 h-4"
                        src={iconratings}
                        alt="ratings"
                      />
                      {p.ratingAvg}
                    </p>
                    <p className="text-[#627382]"> {p.size} MB </p>
                  </div>
                </div>
              </div>

              <div onClick={() => handelAppRemove(p.id)}>
                <button className="btn bg-linear-to-br from-[#00D390] to-[#00d390bc]">
                  {" "}
                  Uninstall
                </button>
              </div>
            </div>
          </main>
        ))}
      </div>
    </div>
  );
};

export default Installation;
