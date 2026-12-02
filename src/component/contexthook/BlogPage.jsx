import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import Header from './Header';
import BlogDetails from './BlogDetails';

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
      console.log("Error aa gya in blog id wali call");
      setBlog(null);
      setRelatedBlogs([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    if(blogId) {
      fetchRelatedBlogs()
    }
  },[location.pathname] )
  return (
    <div>
      <Header />
      <div>
        <button 
        onClick={() => navigation(-1) }>
          Back
        </button>
      </div>
       {
        loading  ?
        (<div>
          <p> Loading</p>
        </div>) :
        blog ? 
        (<div>
          <BlogDetails post={blog} />
          <h2>Related Blogs</h2>
          {
            relatedblogs.map( (post) => (
              <div key={post.id}>
                <BlogDetails post={post}/>
              </div>
            ))
          }
        </div>) :
      }
    </div>
  )
}

export default BlogPage