// get_blogs route

import { NextResponse } from "next/server";
import connectMongoDB from "../../lib/mongodb";
import { getAllBlogs } from "../../lib/blogs";
import Blog from "../../lib/models/models";

export async function GET() {
  try {
    await connectMongoDB();
    const blogs = await getAllBlogs();
    return NextResponse.json(blogs);
  } catch (error) {
    console.error("Error retrieving blogs:", error);
    return NextResponse.json(
      { error: "Failed to retrieve blogs" },
      { status: 500 },
    );
  }
}
