import React from 'react';
import logo from "../../assets/logo.png";

const Sppner = () => {
    return (
        <>
        {/* <div className='max-w-[1280px]  mx-auto w-200 h-200'>
            <span className="  loading loading-spinner text-info"></span>
        </div> */}
        <div className=' m-10 flex items-center justify-center'>
            <h1 className='font-bold text-8xl mt-25 mb-25 text-[#15b1ff92]'>L </h1>
            <div>
                <img className='w-20 h-20 rounded-full animate-[spin_2s_linear_infinite]' src={logo} alt="" />
            </div>
             <h1 className='font-bold text-8xl mt-25 mb-25 text-[#15b1ff92]'>ading</h1>
             <span className="mt-20 text-[#15b1ff92]  loading loading-dots loading-xl"></span>
            
        </div>
        </>
    );
};

export default Sppner;