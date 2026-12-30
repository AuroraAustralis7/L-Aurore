// blog page

import { Suspense } from "react";
import { getBlogBySlug } from "../../lib/blogs";

// Define the params type
interface BlogPageProps {
  params: Promise<{ blog_slug: string }>;
}

// Server Component (default in App Router)
export async function BlogContent({ params }: BlogPageProps) {
  const { blog_slug } = await params;

  const blog = await getBlogBySlug(blog_slug);

  /*
    Comment for future me: WOW OKAY!
    Turns out that checking !blog.blog_slug CAUSED THE ERROR IN THE FIRST PLACE!
    it works perfectly fine without it, likely because there is a brief moment where
    blog.blog_slug IS null, thereby crashing everything when read, but it works after a few hundred ms.

    Note to self: await doesn't completely stop the function for some reason?
    I'm so f*cking stupid...
  */
  if (!blog) {
    console.log(blog);
    return <div>Blog Slug not found</div>;
  }

  return (
    <div>
      <a href={`/blog/${blog.blog_slug}`}>
        <h1>{blog.title}</h1>
      </a>
      <p>{blog.summary}</p>
      <div dangerouslySetInnerHTML={{ __html: blog.text }} />
    </div>
  );
}

export default function BlogPage({ params }: BlogPageProps) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <BlogContent params={params} />
    </Suspense>
  );
}
