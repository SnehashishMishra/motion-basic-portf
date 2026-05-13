import Collage from "@/components/Collage";
import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Scales from "@/components/Scales";
import SectionHeading from "@/components/SectionHeading";
import Subheading from "@/components/Subheading";
import Timeline from "@/components/Timeline";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Container className="min-h-screen px-8 md:pt-20 md:pb-10">
        <Scales />
        <Heading>About Me</Heading>
        <Subheading className="text-justify">
          I’m Snehashish — a passionate full-stack developer and problem solver
          who enjoys building scalable, visually polished, and user-focused
          applications. I specialize in modern web technologies including React,
          Next.js, TypeScript, Tailwind CSS, Flask, REST APIs, and MongoDB. I
          enjoy creating clean architectures, smooth user experiences, and
          interactive interfaces that combine functionality with creativity.
          Beyond development, I constantly explore new technologies and
          strengthen my understanding of software engineering, cloud computing,
          system design, and application architecture. I believe in writing
          maintainable, production-ready code rather than relying on shortcuts.
          I’m someone who learns by building — whether it’s developing MERN
          stack applications, experimenting with advanced animations, designing
          scalable backend systems, or improving performance and developer
          experience. I pay close attention to detail, enjoy solving complex
          problems, and continuously push myself to improve both technically and
          creatively.
        </Subheading>
        <Collage />
        <SectionHeading className="text-secondary max-w-lg pt-4 text-justify text-sm md:text-sm">
          Here's a timeline of my life achievements
        </SectionHeading>
        <Timeline />
      </Container>
    </div>
  );
}
