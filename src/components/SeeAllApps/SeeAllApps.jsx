import React from "react";
import { Link } from "react-router";
import icondown from "../../assets/icon-downloads.png";
import iconratings from "../../assets/icon-ratings.png";

const SeeAllApps = ({ product }) => {
  // console.log(product)
  const { image, title, downloads, ratingAvg, id } = product;
  return (
    <div>
      <Link to={`/product/${id}`}>
      <div className="hover:scale-105 transition ease-in-out cursor-pointer">
        <div className="card mb-3 bg-base-100 w-70 h-90 shadow-sm">
          <figure className="">
            <img
              className="p-2 rounded-xl w-full h-full object-center"
              src={image}
              alt={title}
            />
          </figure>
          <div className="">
            <h2 className="pl-2 mb-3 font-medium text-xl">{title}</h2>

            <div className="flex justify-between pb-3 ">
              <div className="badge bg-[#F1F5E8] px-4 py-4 ml-3 text-[#00D390]">
                <img
                  className="w-4 h-4"
                  src={icondown}
                  alt="download"
                />
                {downloads}
              </div>

              <div className="badge bg-[#FFF0E1] px-4 py-4 mr-3 text-[#FF8811]">
                <img
                  className="w-4 h-4"
                  src={iconratings}
                  alt="ratings"
                />
                {ratingAvg}
              </div>
            </div>
          </div>
        </div>
      </div>
      </Link>
    </div>
  );
};

export default SeeAllApps;
