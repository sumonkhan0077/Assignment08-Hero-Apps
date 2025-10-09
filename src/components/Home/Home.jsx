import { faAppStoreIos, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import useProducts from "../Hooks/useProducts";
import Sppner from "../sppiner/Sppner";
import Product from "../product/product";
import { Link } from "react-router";
import hero from "../../assets/hero.png";

const Home = () => {
    
    const { products, loading } = useProducts()
    // console.log(products)
    const homeProducts = products.slice(0 , 8)
  return (
    <div className="max-w-[1280px] mx-auto mt-8">
      <header className="flex flex-col items-center ">
        <div className="text-center">
          <h1 className="font-bold text-4xl">
            We Build <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6918da] to-[#9F62F2]">Productive</span> Apps
          </h1>
          <p className="text-[#627382] mt-2">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div className="mt-8 ">
            <a
              className="btn mr-3.5 shadow-xl bg-white hover:scale-105 transition ease-in-out"
              href="https://play.google.com/store/games?hl=en"
              target="blank"
            >
            <FontAwesomeIcon icon={faGooglePlay}/>
             Google Play
            </a>
            <a
              className="btn shadow-xl bg-white hover:scale-105 transition ease-in-out"
              href="https://www.apple.com/app-store/"
              target="blank"
            >
                <FontAwesomeIcon icon={faAppStoreIos} />
              App Store
            </a>
          </div>
        </div>
        <div className="mt-8 w-90 md:w-[800px]"> 
            <img src={hero} alt="" />
        </div>
        <div className=" text-white w-[1250px]  bg-linear-to-br from-[#6918da] to-[#9F62F2] text-center flex flex-col items-center justify-center pt-16 pb-18" >
             <div>
                <h1 className="font-bold text-3xl pb-9">Trusted by Millions, Built for You</h1>
             </div>
             <div className=" md:flex justify-center  gap-16">
                <div>
                   <p className="text-[#ffffffb3] mb-3">Total Downloads</p>
                   <h2 className="font-bold text-4xl mb-3">29.6M</h2>
                   <p className="text-[#ffffffb3]">21% more than last month</p>
                </div> 
                <div>
                   <p className="text-[#ffffffb3] mb-3">Total Reviews</p>
                   <h2 className="font-bold text-4xl mb-3">906K</h2>
                   <p className="text-[#ffffffb3]">46% more than last month</p>
                </div>
                <div>
                   <p className="text-[#ffffffb3] mb-3">Active Apps</p>
                   <h2 className="font-bold text-4xl mb-3">132+</h2>
                   <p className="text-[#ffffffb3]">31 more will Launch</p>
                </div>
                
             </div>
        </div>
      </header>
      <main className="mt-14">
            <div className="text-center ">
                <h2 className="font-bold text-4xl">Trending Apps</h2>
                <p className="text-[#627382] pt-2">Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className="mt-8 p-5">
                {
                    loading? 
                    (<Sppner></Sppner>) : 
                    (
                        <div className="grid grid-cols-1  md:grid-cols-4 place-items-center gap-4">
                            {
                             homeProducts.map(product => (
                                 <Product key={product.id} product={product}></Product>
                                ))
                            }
                            
                        </div>
                    )
                }  
            </div>
            <div className="text-center mb-6 ">
            <Link className="btn px-8 hover:scale-105 transition ease-in-out text-white bg-linear-to-br from-[#6918da] to-[#9F62F2]" to='/apps'>Show All</Link>
            </div>
      </main>
      
    </div>
  );
};

export default Home;
