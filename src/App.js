import React from "react";
import "./App.css";
import blog from "./blog";
import Header from "./components/Header";
import About from "./components/About";
import ArticleList from "./components/ArticleList";

function App() {
  return (
    <div className="App">
      <Header title={blog.title} />
      <About text={blog.about} />
      <ArticleList posts={blog.posts} />
    </div>
  );
}

export default App;
