import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='h-[80vh] flex justify-center items-center flex-col'>
          <h2 className='text-5xl font-bold text-purple-600 gap-4'>This page is not found</h2>  
          <Link href={'/'}>
          <button className='bg-purple-600 text-white font-bold mt-4 px-2 py-2'>Go back to home</button>
          </Link>
        </div>
    );
};

export default NotFound;