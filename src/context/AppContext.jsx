import { createContext, useState } from "react";
import { ApiUrl } from "../pages/ApiUrl";

//Step1
export const AppContext = createContext();

export default function AppContextProvider({children}) {
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(null); 

    //Data Filling Pending

    const fetchBlogPosts = async (page = 1, tag=null, category) => {
        setLoading(true);
        let url = `${ApiUrl}?page=${page}`;
        if(tag){
            url +=`$tag=${tag}`;
        }
        if(category){
            url +=`&category=${category}`;
        }
        try{
            const res = await fetch(url);
            const data = await res.json();
            if (!data.posts || data.posts.length === 0)
                throw new Error ("Something Went Wrong");
            console.log("Api Response", data);
            setPage(data.page);
            setPosts(data.posts);
            setTotalPages(data.totalPages);
        }
        catch(error) {
            console.log("Enter in Fetching BlogPosts", error);
            setPage(1);
            setPosts([]);
            setTotalPages(null);
        }
        setLoading(false);
    }

    function handlePageChange(page) {
        setPage(page);
        fetchBlogPosts(page);
    }
    const value = {
        posts,
        setPosts,
        loading,
        setLoading,
        page, setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange
    };

    //Step2
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>;
}