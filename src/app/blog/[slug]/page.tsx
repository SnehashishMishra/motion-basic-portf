import { Metadata } from "next";
import { redirect } from "next/navigation";

import Container from "@/components/Container";
import Scales from "@/components/Scales";
import { getBlogFrontMatterFromSlug, getSingleBlog } from "@/utils/mdx";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const frontmatter = await getBlogFrontMatterFromSlug(slug);
  if (!frontmatter) {
    return { title: "Blog not found" };
  }

  return {
    title: frontmatter.title + " by Mishra G",
    description: frontmatter.description,
  };
}

export default async function SingleBlogPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const blog = await getSingleBlog(slug);

  if (!blog) {
    redirect("/blog");
  }
  const { content, frontmatter } = blog;
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Container className="min-h-screen px-8 md:pt-20 md:pb-10">
        <Scales />
        <img
          src={frontmatter.image}
          alt={frontmatter.title}
          className="mx-auto mb-20 max-h-96 w-full max-w-2xl rounded-2xl object-cover shadow-xl"
        />
        <div className="prose mx-auto">{content}</div>
      </Container>
    </div>
  );
}
