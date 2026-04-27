import { getDetailsNewsByCategoryId } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { IoEye, IoStar } from 'react-icons/io5';

export const generateMetadata = async({params}) =>{
    console.log(params,'metadataparams');
    const{id} = await params;
     console.log(id,'metadata');
    const news = await getDetailsNewsByCategoryId(id);
    // console.log(news, 'metadata');
    return{
        title: news.title,
        description: news.details,
    }
}

const NewsDetailsPage = async({params}) => {
    const {id} = await params
    console.log(id,'params');
    const news = await getDetailsNewsByCategoryId(id);
   // console.log(news,'newsdetails');



    return (
        <div className='max-w-4xl mx-auto my-8'>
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
                <p>{news.details}</p>
                <div className='flex justify-between gap-2'>
                    <div className='flex items-center gap-2'>
                        <h2 className='flex items-center gap-2'><IoStar className='taxt-lg text-amber-500' />{news.rating.number}</h2>
                        <h2 className='flex items-center gap-2'><IoEye className='text-lg' />{news.total_view}</h2>
                    </div>
                    <Link href={`/category/${news.category_id}`}>
                        <button className='btn bg-purple-500 text-white'>
                            See other news for this category<BsArrowRight/></button>
                    </Link>
                </div>
            </div>

        </div>
        </div>
    );
};

export default NewsDetailsPage;