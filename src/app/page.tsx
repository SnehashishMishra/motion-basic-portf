import Container from "@/components/Container";
import Heading from "@/components/Heading";
import LandingBlogs from "@/components/LandingBlogs";
import Projects from "@/components/Projects";
import Scales from "@/components/Scales";
import Subheading from "@/components/Subheading";
import Testimonials from "@/components/Testimonials";
import { projects } from "@/constants/projects";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-start">
      <Container className="min-h-screen px-8 md:pt-20 md:pb-10">
        <Scales />
        <div className="flex items-center">
          <Heading>Tylor Durden</Heading>

          <Subheading className="shadow-soft m-0 rounded-md p-1">
            Software Engineer
          </Subheading>
        </div>
        <Subheading>
          I'm a software engineer with passion for building scalable and
          efficient systems. I am currently pursuing MCA at SRM.
        </Subheading>
        <Projects projects={projects.slice(0, 3)} />
        <LandingBlogs />
        <Testimonials />
      </Container>
    </div>
  );
}
