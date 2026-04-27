import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2, CiStar } from 'react-icons/ci';
import { IoEye, IoStar } from 'react-icons/io5';

const NewsSection = ({ news }) => {
    return (
        <div className="card bg-base-100 w-full shadow-sm">
            <div className="card-body">
                {/* author info */}
                <div className='flex gap-4 items-center justify-between bg-slate-200 p-4 '>
                    <div className='flex gap-4 items-center'>
                        <div>
                            {/* <Image src={news.author?.img} alt={news.author?.name}
                                width={40} height={40}
                                className='rounded-full'
                            /> */}
                            <Image
                                src={news.author?.img || "/default-avatar.png"}
                                alt={news.author?.name || "Author image"}
                                width={40}
                                height={40}
                                className="rounded-full"
                            />
                        </div>
                        <div>
                            <h2 className='font-semibold'>{news.author?.name}</h2>
                            <p className='text-xs'>{news.author?.published_date}</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <CiBookmark className='text-xl' />
                        <CiShare2 className='text-xl' />
                    </div>
                </div>

                <h2 className="card-title">{news.title}</h2>

                <figure>
                    <Image
                        src={news.image_url}
                        alt={news.title} width={300} height={300}
                        className='w-full' />
                </figure>
                <p className='line-clamp-3'>{news.details}</p>
                <div className='flex justify-between gap-2'>
                    <div className='flex items-center gap-2'>
                        <h2 className='flex items-center gap-2'><IoStar className='taxt-lg text-amber-500' />{news.rating.number}</h2>
                        <h2 className='flex items-center gap-2'><IoEye className='text-lg' />{news.total_view}</h2>
                    </div>
                    <Link href={`/news/${news._id}`}>
                        <button className='btn'>See Details</button>
                    </Link>
                </div>
            </div>

        </div>
    );
};

export default NewsSection;