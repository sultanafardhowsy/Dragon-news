import Navbar from '@/component/shared/Navbar';
import React from 'react';

const AuthLayout = ({children}) => {
    return (
        <div className='${montserrat}'>
        <Navbar></Navbar>
        {children}
        </div>
    );
};

export default AuthLayout;