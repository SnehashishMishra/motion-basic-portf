import { Metadata } from "next";
import { Link } from "next-view-transitions";

import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Scales from "@/components/Scales";
import Subheading from "@/components/Subheading";
import { getBlogs } from "@/utils/mdx";

export const metadata: Metadata = {
  title: "All blogs - Tylor Durden",
  description:
    "A perfects portfolio website template that showcases your skills, minimal and smooth microinteractions, perfect for devlopers and designers",
};

export default async function BlogsPage() {
  const allBlogs = await getBlogs();

  const truncate = (str: string, length: number) => {
    return str.length > length ? str.substring(0, length) + "..." : str;
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Container className="min-h-screen px-8 md:pt-20 md:pb-10">
        <Scales />
        <Heading>All Blogs</Heading>
        <Subheading>
          I'm a software engineer with passion for building scalable and
          efficient systems. I am currently pursuing MCA at SRM.
        </Subheading>
        <div className="flex flex-col gap-8 px-4 py-10">
          {allBlogs.map((blog) => (
            <Link key={blog.slug} href={`/blog/${blog.slug}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-primary text-base font-bold tracking-tight">
                  {blog.title}
                </h2>
                <p className="text-secondary text-sm md:text-sm">
                  {new Date(blog.date || "").toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <p className="text-secondary max-w-lg pt-2 text-justify text-sm md:text-sm">
                {truncate(blog.description || "", 150)}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
