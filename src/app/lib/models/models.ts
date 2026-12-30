import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
  {
    title: String,
    summary: String,
    text: String,
    cover_image: String,
    blog_slug: String,
  },
  {
    timestamps: true,
  },
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;
