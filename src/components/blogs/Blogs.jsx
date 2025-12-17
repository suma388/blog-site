import React, { useEffect, useState } from "react";
import Blog from "./Blog";

const Blogs = ({ addToBookMark, handleAddReadTitme }) => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);
  return (
    <div>
      <h1 className="p-5 pb-11 text-3xl font-semibold border-4 border-slate-200 mb-10">
        Total Blogs : {blogs.length}
      </h1>
      <div className="grid grid-cols-2 gap-3 p-1">
        {blogs.map((blog) => (
          <Blog
            key={blog.id}
            blog={blog}
            addToBookMark={addToBookMark}
            handleAddReadTitme={handleAddReadTitme}
          ></Blog>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
