import React, { useContext, useEffect } from 'react'
import Header from '../component/contexthook/Header'
import Blogs from '../component/contexthook/Blogs'
import Pagination from '../component/contexthook/Pagination'
import { AppContext } from '../context/AppContext'
import { Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import Home from '../component/contexthook/Home'
import BlogPage from '../component/contexthook/BlogPage'
import TagPage from '../component/contexthook/TagPage'
import CategoryPage from '../component/contexthook/CategoryPage'

function ContextHooks() {
  const {fetchBlogPosts} = useContext(AppContext);

  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    const page = searchParams.get("page") ?? 1;

    if (location.pathname.includes("tags")) {
      const tag = location.pathname.split("/").at(-1).replaceAll("-"," ");      //iska mtlb tag wala page show krna hai
      fetchBlogPosts(Number(page), tag);
    }
    else if(location.pathname.includes("categories") ) {
      const category = location.pathname.split("/").at(-1).replaceAll("-"," ");
      fetchBlogPosts(Number(page), null, category);
    }
    else{
      fetchBlogPosts(Number(page));
    }
  },[location.pathname, location.search ]);
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/blog/:blogId' element={<BlogPage />} />
      <Route path='/tags/:tag' element={<TagPage />} />
      <Route path='/categories/:category' element={<CategoryPage />} />
    </Routes>
    </>
  )
}

export default ContextHooks