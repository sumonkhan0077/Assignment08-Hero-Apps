import React from 'react';
import { Link } from 'react-router';
import errorapp from "../../assets/App-Error.png";

const AppNotFound = () => {
    return (
        <div className='max-w-[1280px] mx-auto'>
           <div className='text-center flex flex-col items-center'>
            <img src={errorapp} alt="" />
            <h1 className='font-bold text-3xl pt-4'>OPPS!! APP NOT FOUND</h1>
            <p className='text-gray-500 pt-4'>The App you are requesting is not found on our system.  please try another apps</p>
            <Link className='mt-4 btn bg-linear-to-br from-[#6918da] to-[#9F62F2]' to='/apps'>Go Back! </Link>
           </div>
        </div>
    );
};

export default AppNotFound;