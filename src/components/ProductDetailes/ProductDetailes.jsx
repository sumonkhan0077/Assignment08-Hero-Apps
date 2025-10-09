import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import useProducts from "../Hooks/useProducts";
import icondown from "../../assets/icon-downloads.png";
import iconratings from "../../assets/icon-ratings.png";
import iconreview from "../../assets/icon-review.png";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "react-toastify";
import AppNotFound from "../AppNotFound/AppNotFound";

const ProductDetailes = () => {
  const [install, setInstall] = useState(false);

  const { id } = useParams();
  const { products, loading } = useProducts();

  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    if (!product) return;
    const savedApps = JSON.parse(localStorage.getItem("Install")) || [];
    const isInstalled = savedApps.some((p) => p.id === product.id);
    setInstall(isInstalled);
  }, [product]);

  if (loading) {
    return <div>Loading...</div>;
  }
   if (!product) {
    return (
      <div className="mt-12 max-w-[1280px] mx-auto p-8 text-center">
        <AppNotFound/>
      </div>
    );
  }
  const {
    title,
    companyName,
    image,
    downloads,
    ratingAvg,
    reviews,
    description,
    size,
  } = product;

  const handelInstallBtn = () => {
    const previousData = JSON.parse(localStorage.getItem("Install")) || [];

    toast("Installing the App");

    const updateDataList = [...previousData, product];
    localStorage.setItem("Install", JSON.stringify(updateDataList));
    setInstall(true);
  };

  return (
    <div className="mt-12 max-w-[1280px]  mx-auto p-8">
      <header className="  md:flex gap-8">
        <div>
          <img className="w-80 h-80" src={image} alt={title} />
        </div>
        <div>
          <h1 className="font-bold text-2xl mt-4">{title}</h1>
          <p className="text-[#627382] mt-4">
            Developed by <span className="text-[#632EE3]">{companyName}</span>
          </p>
          <hr className="mt-4 text-[#4747473b] w-50 md:w-200" />
          <div className="flex gap-4 mt-8">
            <div>
              <img
                className="h-6 w-6"
                src={icondown}
                alt="Downloads"
              />
              <p className="mt-1 mb-1">Downloads</p>
              <h1 className="font-bold text-2xl">{downloads}</h1>
            </div>
            <div>
              <img
                className="h-6 w-6"
                src={iconratings}
                alt="Average Ratings"
              />
              <p className="mt-1 mb-1">Average Ratings</p>
              <h1 className="font-bold text-2xl">{ratingAvg}</h1>
            </div>
            <div>
              <img
                className="h-6 w-6"
                src={iconreview}
                alt="Total Reviews"
              />
              <p className="mt-1 mb-1">Total Reviews</p>
              <h1 className="font-bold text-2xl">{reviews}</h1>
            </div>
          </div>
          <div
            disabled={install}
            onClick={() => {
              setInstall(true);
              handelInstallBtn();
            }}
            className="mt-8 text-white btn bg-linear-to-br from-[#00D390] to-[#00d390bc]"
          >
            <Link> {install ? "Installed" : `Install Now (${size} MB)`} </Link>
          </div>
        </div>
      </header>
      <hr className="mt-4 text-[#4747473b]" />
      <div className="mt-4">
        <p className="font-bold text-xl mb-3">Ratings</p>        
        <BarChart width={1200} height={400} layout="vertical" data={product.ratings}>
         
          <XAxis  type="number" /> 
          <YAxis dataKey="name" type="category" reversed/> 
          <Tooltip /> 
         
          <Bar dataKey="count" fill="#00D390" barSize={30} /> 
        </BarChart>
      </div>
      <hr className="mt-4 text-[#4747473b]" />
      <div>
        <h1 className="font-semibold text-2xl mt-4 mb-2">Description</h1>
        <p className="text-[#627382]">{description}</p>
      </div>
    </div>
  );
};

export default ProductDetailes;
