import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Projects from "@/components/Projects";
import Scales from "@/components/Scales";
import Subheading from "@/components/Subheading";
import { projects } from "@/constants/projects";

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Container className="min-h-screen px-8 md:pt-20 md:pb-10">
        <Scales />
        <Heading>Projects</Heading>
        <Subheading>
          I'm a passionate web developer dedicated to crafting elegant solutions
          for complex problems. With expertise in full-stack development, I
          building enjoy user centric applications that make a difference.
        </Subheading>
        <Projects projects={projects} />
      </Container>
    </div>
  );
}
