import React from 'react';
import ErrorImg from "/error-404.png"
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='my_container flex flex-col items-center my-16'>
            <img src={ErrorImg} alt="" />
            <div className='text-center mt-4'>
                <h2 className='text-3xl sm:text-5xl font-semibold text-[#001931] mb-2'>Oops, page not found!</h2>
                <p className='text-[16px] sm:text-[20px] text-[#627382] mb-4'>The page you are looking for is not available.</p>
                <button className='btn  bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white'><Link to="/">Go Back!</Link></button>
            </div>
        </div>
    );
};

export default Error;