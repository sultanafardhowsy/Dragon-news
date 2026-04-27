import BreakingNews from '@/component/shared/breakingNews';
import Header from '@/component/shared/header';
import Navbar from '@/component/shared/Navbar';
import React from 'react';

const MainLayout = ({children}) => {
    return (
        <>
        <Header></Header>
        <BreakingNews></BreakingNews>
        <Navbar></Navbar>
        {children}
        </>
    );
};

export default MainLayout;