import NewsSection from '@/component/Homepage/news-section/NewsSection';
import RightSidebar from '@/component/Homepage/news-section/RightSidebar';
import Sidebar from '@/component/Homepage/news-section/Sidebar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import React from 'react';

const NewsCategoryPage = async({params}) => {
const {id} = await params;
console.log(id,"paramsres");

const news = await getNewsByCategoryId(id)
console.log(news,'news');

const categories = await getCategories()
  console.log(categories.news_category);

    return (
        <div className="container mx-auto grid grid-cols-4 gap-4 my-[60px]">
      <div className="col-span-1">
       <Sidebar categories={categories} activeId={id} />
      </div>
      <div className=" col-span-2">
       <h2 className='text-lg font-bold'> News by category</h2>
        <div className="space-y-4 mt-4">
          {news.length > 0 ?
          news.map((n) =>{
            return <NewsSection key={n._id} news={n}></NewsSection>
          }) : <h2 className='font-bold text-2xl text-center'>No news found</h2>
        }
        </div>
      </div>
      <div className=" col-span-1">
        <RightSidebar />
      </div>
    </div>

    );
};

export default NewsCategoryPage;