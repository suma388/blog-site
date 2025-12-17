import React from "react";
import { FaBookmark } from "react-icons/fa";

const Blog = ({ blog, addToBookMark, handleAddReadTitme }) => {
  console.log(blog);

  return (
    <div>
      <div className="card bg-base-100  shadow-sm">
        <figure>
          <img className="w-full h-[300px]" src={blog.cover} alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="flex justify-between">
            <div className="flex space-x-3 justify-around items-center">
              <img
                className="rounded-full w-14"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                alt=""
              />
              <p className="text-xl font-medium">{blog.author}</p>
            </div>
            <button
              onClick={() => addToBookMark(blog)}
              className="btn border-none bg-none"
            >
              <FaBookmark size={25} />
            </button>
          </div>
          <h1 className="text-left text-lg font-bold">{blog.title}</h1>
          <h2 className="text-left text-lg ">{blog.description}</h2>
          <div className="card-actions justify-end">
            <button
              onClick={() => handleAddReadTitme(blog.readTime, blog.id)}
              className="btn btn-primary"
            >
              Reading time
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
