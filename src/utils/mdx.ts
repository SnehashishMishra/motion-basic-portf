import { promises as fs } from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";

type FrontMatter = {
  title: string;
  description: string;
  date: string;
  image: string;
};

// A frontmatter is a metadata section at the top of a markdown file that contains information about the content of the file. In this case, the FrontMatter type defines the structure of the metadata for a blog post, which includes the title, description, date, and image. This metadata can be used to display information about the blog post in a listing page or to generate a blog details page.
// TODO: Add error handling and logging
// This function is used to get the content and frontmatter data of a single blog post based on the slug for the blog details page
export const getSingleBlog = async (slug: string) => {
  try {
    const singleBlog = await fs.readFile(
      path.join(process.cwd(), "src/data", `${slug}.mdx`),
      "utf-8",
    );

    if (!singleBlog) {
      return null;
    }

    const { content, frontmatter } = await compileMDX<FrontMatter>({
      source: singleBlog,
      options: { parseFrontmatter: true },
    });

    return { content, frontmatter };
  } catch (error) {
    console.log(`Error reading blog file for slug "${slug}"`, error);
    return null;
  }
};

// This function is used to get the list of all blogs with their frontmatter data for the blogs listing page
export const getBlogs = async () => {
  const files = await fs.readdir(path.join(process.cwd(), "src/data"));

  const allBlogs = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(".mdx", "");
      const frontmatter = await getBlogFrontMatterFromSlug(slug);

      return { slug, ...frontmatter };
    }),
  );

  return allBlogs;
};

// This function is used to get only the frontmatter data of a single blog post based on the slug for the blogs listing page
export const getBlogFrontMatterFromSlug = async (slug: string) => {
  const singleBlog = await fs.readFile(
    path.join(process.cwd(), "src/data/", `${slug}.mdx`),
    "utf-8",
  );

  if (!singleBlog) {
    return null;
  }

  const { frontmatter } = await compileMDX<FrontMatter>({
    source: singleBlog,
    options: { parseFrontmatter: true },
  });

  return frontmatter;
};
