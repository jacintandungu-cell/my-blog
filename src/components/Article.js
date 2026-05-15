import React from "react";
import "./Article.css";

function Article({ title, date, content }) {
  return (
    <article className="article">
      <h3>{title}</h3>
      <small>{date}</small>
      <p>{content}</p>
    </article>
  );
}

export default Article;

