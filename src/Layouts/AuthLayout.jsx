import React from 'react';
import Logo from '../Components/Logo/Logo';
import { Outlet } from 'react-router';
// import login1 from '../assets/login1.jpg';

const AuthLayout = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <Logo />
            <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 w-full">
                    <Outlet />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1 w-full">
                    <img className='h-[150px] sm:h-[200px] w-full object-cover' src='https://i.ibb.co.com/rRggTh0y/New-Project-48.jpg' alt="" />
                    <img className='h-[150px] sm:h-[200px] w-full object-cover' src='https://i.ibb.co.com/qMWTDqnj/New-Project-51.jpg' alt="" />
                    <img className='h-[150px] sm:h-[200px] w-full object-cover' src='https://i.ibb.co.com/KjL0Mnkv/New-Project-50.jpg' alt="" />
                    <img className='h-[150px] sm:h-[200px] w-full object-cover' src='https://i.ibb.co.com/VGpfQ2s/New-Project-52.jpg' alt="" />
                    <img className='h-[150px] sm:h-[200px] w-full object-cover' src='https://i.ibb.co.com/6RvK8wLV/New-Project-49.jpg' alt="" />
                    <img className='h-[150px] sm:h-[200px] w-full object-cover' src='https://i.ibb.co.com/LXwQZt7t/New-Project-53.jpg' alt="" />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
