import React from 'react';
import { Link } from 'react-router';
import errorimg from "../../assets/error-404.png";

const ErrorPage = () => {
   
    return (
       <div className='max-w-[1280px] mx-auto'>
           <div className='text-center flex flex-col items-center'>
            <img src={errorimg} alt="" />
            <h1 className='font-bold text-3xl pt-4'>Oops, page not found!</h1>
            <p className='text-gray-500 pt-4'>The page you are looking for is not available.</p>
            <Link className='mt-4 btn bg-linear-to-br from-[#6918da] to-[#9F62F2]' to='/'>Go Back! </Link>
           </div>
           
        </div>
    );
};

export default ErrorPage;