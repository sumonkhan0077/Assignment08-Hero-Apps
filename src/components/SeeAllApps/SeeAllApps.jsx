import React from "react";

const SeeAllApps = ({ product }) => {
  // console.log(product)
  const { image, title, downloads, ratingAvg } = product;
  return (
    <div>
      <div className="hover:scale-105 transition ease-in-out cursor-pointer">
        <div class="card mb-3 bg-base-100 w-70 h-90 shadow-sm">
          <figure className="">
            <img
              className="p-2 rounded-xl w-full h-full object-center"
              src={image}
              alt={title}
            />
          </figure>
          <div class="">
            <h2 class="pl-2 mb-3 font-medium text-xl">{title}</h2>

            <div class="flex justify-between pb-3 ">
              <div class="badge bg-[#F1F5E8] px-4 py-4 ml-3 text-[#00D390]">
                <img
                  className="w-4 h-4"
                  src="../../../src/assets/icon-downloads.png"
                  alt="download"
                />
                {downloads}
              </div>

              <div class="badge bg-[#FFF0E1] px-4 py-4 mr-3 text-[#FF8811]">
                <img
                  className="w-4 h-4"
                  src="../../../src/assets/icon-ratings.png"
                  alt="ratings"
                />
                {ratingAvg}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeeAllApps;
