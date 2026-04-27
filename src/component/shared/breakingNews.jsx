import React from 'react';
import Marquee from 'react-fast-marquee';

const newsData = [
  { id: 1, title: "Breaking News: Tech Industry Sees Rapid AI Growth" },
  { id: 2, title: "Breaking News: Global Climate Talks Resume" },
  { id: 3, title: "Breaking News: New Smartphone Model Released" }
];

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 px-2 py-2 container mx-auto'>
            <button className='btn bg-red-800 text-white'>Latest News</button>
            <Marquee pauseOnHover={true} speed={100}>
                {
                    newsData.map((n) => {
                        return <span key={n.id} className='mr-10'>{n.title}</span>
                    })
                }
            </Marquee>
        </div>
    );
};

export default BreakingNews;