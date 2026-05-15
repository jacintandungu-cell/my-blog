import React from "react";
import Article from "./Article";
import "./ArticleList.css";

function ArticleList({ posts }) {
  return (
    <section className="article-list">
      <h2>Articles</h2>
      {posts.map(post => (
        <Article key={post.id} title={post.title} date={post.date} content={post.content} />
      ))}
    </section>
  );
}

export default ArticleList;
