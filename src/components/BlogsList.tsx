"use client";

import { useEffect, useState } from "react";
import { ObjectId } from "mongodb";

interface Blog {
  _id: ObjectId;
  title: string;
  summary: string;
  text: string;
  cover_image: string | null; // cover images are optional
}

interface BlogProp {
  blog: Blog;
}

const Blog = (props: BlogProp) => (
  <>
    <img src={`${props.blog.cover_image}`} />
    <h1>{props.blog.title}</h1>
    <p>{props.blog.summary}</p>
    <p>{props.blog.text}</p>
  </>
);

interface blogsToListProps {
  blogs: Blog[];
}

function BlogsToList({ blogs }: blogsToListProps) {
  return (
    <div>
      {blogs.map((blog) => {
        return <Blog blog={blog} key={blog._id.toString()} />;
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
      try {
        const response = await fetch(endpoint);
        if (!response.ok) {
          const message = `An error occurred: ${response.statusText}`;
          console.error(message);
          return;
        }
        const blogsJSON = await response.json();
        setBlogs(blogsJSON);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    }
    getBlogs();
  }, [blogs]);

  if (loading) {
    return <div className="loader">Loading...</div>; // remember to add the css module for this component later
  }

  return (
    <div>
      <h1>Blogs</h1>

      <BlogsToList blogs={blogs} />
    </div>
  );
}
