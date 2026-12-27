import { NextResponse } from "next/server";
import clientPromise from "../lib/mongodb";

export async function get_blogs() {
  try {
    const client = await clientPromise;
    const db = client.db("database");
    const blogs = await db.collection("blogs").find({}).toArray();

    console.log(NextResponse.json(blogs));
    return NextResponse.json(blogs);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch blogs" },
      { status: 500 },
    );
  }
}
