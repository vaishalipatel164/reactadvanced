import React, { useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

function BlogPage() {

  const [blog, setBlog] = useState (null);
  const [relatedblogs, setRelatedBlogs] = useState([]);
  const location = useLocation ();
  const navigation = useNavigate(); 
  const [loading, setLoading] = useContext (AppContext);

  const blogId = location.pathname.split("/").at(-1);
  
  async function fetchRelatedBlogs() {
    setLoading(true);
    let url = `${ApiUrl}?blogId=${blogId}`;
    try{
      const res = await fetch(url);
      const data = await res.json();

      setBlog(data.blog);
      setRelatedBlogs(data.relatedblogs);

    }
    catch(error) {

    }
  }
  return (
    <div>

    </div>
  )
}

export default BlogPage