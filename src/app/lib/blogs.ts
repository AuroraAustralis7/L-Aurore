// src/app/lib/blogs.ts
import "server-only";
import { io } from "next/cache";
import connectMongoDB from "./mongodb";
import Blog from "./models/models";

export async function getBlogBySlug(blogSlug: string) {
  await io();
  await connectMongoDB();
  let foundBlog = Blog.findOne({ blog_slug: blogSlug }).lean();
  return foundBlog;
}

export async function getAllBlogs() {
  await io();
  await connectMongoDB();
  return Blog.find().lean();
}
