import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import Image from 'next/image';
import Navlink from './Navlink';

const Navbar = () => {
    return (
        <div className='container mx-auto flex justify-between mt-6'>
            <div></div>
            <ul className='flex justify-between items-center gap-2 text-gray-700'>
                <li>
                    <Navlink href={'/'}>Home</Navlink>
                </li>
                <li>
                    <Navlink href={'/about-us'}>About</Navlink>
                </li>
                <li>
                    <Navlink href={'/career-page'} className={"text-yellow-600"}>Career</Navlink>
                </li>
            </ul>
            <div className='flex items-center gap-2'>
                <Image src={userAvatar} alt="user avater" height={60} width={60}/>
                <button className='bg-purple-500 text-white btn'>
                    <Link href={'/login'}>Log In</Link>
                </button>
            </div>
        </div>
    );
};

export default Navbar;