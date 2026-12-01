import React from 'react'
import Header from './Header'
import { useLocation, useNavigation } from 'react-router-dom'
import Blogs from './Blogs';
import Pagination from './Pagination';


function CategoryPage() {

   const  navigation = useNavigation();
  const locaton = useLocation();
  const tag = locaton.pathname.split("/").at(-1);

  return (
    <div>
            <Header />
      <div>
        <button onClick={() => navigation(-1)}>
          Back
          </button>
          <h2>Blogs Tagged <span>#{tag}</span></h2>
      </div>
      <Blogs />
      <Pagination />
    </div>
  )
}

export default CategoryPage