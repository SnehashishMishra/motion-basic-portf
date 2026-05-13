"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { projects as defaultProjects, Project } from "@/constants/projects";

import SectionHeading from "./SectionHeading";

const Projects = ({ projects = defaultProjects }: { projects?: Project[] }) => {
  return (
    <div className="shadow-section-inset my-4 border-y border-neutral-100 px-4">
      <SectionHeading delay={0.2}>A lifetime in project</SectionHeading>
      <div className={`grid grid-cols-1 gap-4 py-4 md:grid-cols-3`}>
        {projects.map((project, idx) => (
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.3, ease: "easeInOut" }}
            className="group relative mb-4"
            key={project.title}
          >
            <Link href={project.href} target="blank">
              <Image
                src={project.src}
                alt={project.title}
                loading="eager"
                height={500}
                width={500}
                className="w-full rounded-xl object-cover transition duration-200 group-hover:scale-[1.02]"
              />
              <h2 className="mt-2 font-medium tracking-tight text-neutral-500 dark:text-neutral-400">
                {project.title}
              </h2>
              <p className="max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
                {project.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
