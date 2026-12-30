"use client";

import { useEffect, useState } from "react";
import { ObjectId } from "mongodb";
import styles from "/src/app/styles/BlogsList.module.css";

/*
  Remember to update the below interface and related display components when adding timestamps for blogs 
*/

interface Blog {
  _id: ObjectId;
  title: string;
  summary: string;
  text: string;
  cover_image: string | null; // cover images are optional
  created_at: string;
  blog_slug: string;
}

interface BlogProp {
  blog: Blog;
}

const Blog = (props: BlogProp) => {
  return (
    <div className={styles.blog}>
      <div className={styles.title_date_div}>
        <a href={`/blogs/${props.blog.blog_slug}`}>
          <h1>{props.blog.title}</h1>
        </a>
        <h1>posted at {new Date(props.blog.created_at).toDateString()}</h1>
      </div>
      <img className={styles.cover_image} src={`${props.blog.cover_image}`} />
      <p className={styles.summary}>{props.blog.summary}</p>
      <div dangerouslySetInnerHTML={{ __html: props.blog.text }}></div>
    </div>
  );
};

interface blogsToListProps {
  blogs: Blog[];
}

function BlogsToList({ blogs }: blogsToListProps) {
  return (
    <div style={{ width: "100%" }}>
      {blogs.map((blog) => {
        return (
          <div key={blog._id.toString()}>
            <Blog blog={blog} />
            <div className={styles.divider_line} />
          </div>
        );
      })}
    </div>
  );
}

interface blogsListProps {
  endpoint: string;
}

export default function BlogsList({ endpoint }: blogsListProps) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getBlogs() {
      console.log("getBlogs has ran");
      try {
        const response = await fetch(endpoint);
        if (!response.ok) {
          const message = `An error occurred: ${response.statusText}`;
          console.error(message);
          return;
        }
        const blogsJSON = await response.json();
        console.log(blogsJSON[0].created_at);
        setBlogs(blogsJSON);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    }
    getBlogs();
  }, [endpoint]);

  if (loading) {
    return <div className="loader">Loading...</div>; // remember to add the css module for this component later
  }

  return (
    <div className={styles.main_div}>
      <h1 className={styles.blog_header}>
        Here are my most recent thoughts on the world!
      </h1>
      <h1 className={styles.blog_header}>Blogs</h1>

      <BlogsToList blogs={blogs} />
    </div>
  );
}
