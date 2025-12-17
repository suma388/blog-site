import { useState } from "react";
import "./App.css";
import Blogs from "./components/blogs/Blogs";
import Navbar from "./components/navbar/Navbar";

function App() {
  const [marked, setMarked] = useState([]);
  const [readTime, setReadTime] = useState(0);
  const handleAddReadTitme = (time, id) => {
    setReadTime(readTime + time);
    removeBookMark(id);
  };
  const addToBookMark = (blog) => {
    setMarked([...marked, blog]);
  };
  const removeBookMark = (id) => {
    const newBookMarked = marked.filter((mark) => mark.id !== id);
    setMarked(newBookMarked);
  };
  return (
    <>
      <Navbar></Navbar>
      <div className="blogs-container flex m-5">
        <div className="left-side w-[70%] text-center bg-slate-100">
          <Blogs
            addToBookMark={addToBookMark}
            handleAddReadTitme={handleAddReadTitme}
          ></Blogs>
        </div>
        <div className="right-side w-[30%] p-5 bg-slate-200">
          <h1 className="text-2xl font-medium">Reading time : {readTime}</h1>
          <h1 className="text-2xl font-medium pb-5 mb-4 border-b-4 border-slate-300">
            Bookmarked Count : {marked.length}
          </h1>
          {marked.map((mark) => (
            <p
              className="text-lg font-medium bg-red-600 rounded text-white p-3 mb-2"
              key={mark.id}
            >
              {mark.title}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
