"use client";

import React, { useRef } from "react";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { motion, useInView } from "motion/react";

import { cn } from "@/lib/utils";

const Timeline = () => {
  type Data = {
    title: string;
    content: {
      title: string;
      description: string;
    }[];
  };

  const ref = useRef(null);
  // amount is a threshold ki neeche se kitna dikh rha hai
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  const data: Data[] = [
    {
      title: "2025",
      content: [
        {
          title: "Reached $20k MRR for my VScode fork",
          description:
            "Reached the raven milestone of $20k MRR for my VScode fork",
        },
      ],
    },
    {
      title: "2024",
      content: [
        {
          title: "Released the first public beta",
          description:
            "Opened the editor to early adopters and collected developer feedback",
        },
      ],
    },
    {
      title: "2023",
      content: [
        {
          title: "Started building the VScode fork",
          description:
            "Began working on a faster and cleaner coding experience for developers",
        },
      ],
    },
    {
      title: "2022",
      content: [
        {
          title: "Built my first developer tool",
          description:
            "Created a small utility project that gained traction online",
        },
      ],
    },
    {
      title: "2021",
      content: [
        {
          title: "Learned full-stack development",
          description:
            "Focused on React, Node.js, and modern web development practices",
        },
      ],
    },
  ];
  return (
    <div
      ref={ref}
      className="shadow-section-inset my-6 border-y border-neutral-100 px-4 py-4"
    >
      {data.map((year, index) => (
        <div key={year.title} className="mb-4">
          <motion.h2
            initial={{
              filter: "blur(10px)",
              opacity: 0,
            }}
            animate={{
              filter: isInView ? "blur(0px)" : "blur(10px)",
              opacity: isInView ? 1 : 0,
            }}
            transition={{
              ease: "easeInOut",
              duration: 0.3,
              delay: 0.1 * index,
            }}
            className="shadow-soft mb-2 w-fit rounded-md px-2 py-0.5 font-bold text-black"
          >
            {year.title}
          </motion.h2>
          <div className="flex flex-col gap-4">
            {year.content.map((item, idx) => (
              <div key={item.title} className="pl-4">
                <div className="flex items-center gap-1">
                  <Step isInView={isInView} idx={idx}></Step>
                  <motion.h3
                    initial={{
                      opacity: 0,
                      y: -10,
                    }}
                    animate={{
                      opacity: isInView ? 1 : 0,
                      y: isInView ? 0 : -10,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                      delay: 0.2 * idx,
                    }}
                    className="text-neutral-600"
                  >
                    {item.title}
                  </motion.h3>
                </div>
                <motion.p
                  initial={{
                    opacity: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: isInView ? 1 : 0,
                    y: isInView ? 0 : -10,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                    delay: 0.3 * idx,
                  }}
                  className="pt-1 pl-6 text-sm text-neutral-400"
                >
                  {item.description}
                </motion.p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Step = ({
  className,
  children,
  isInView,
  idx,
}: {
  className?: string;
  children?: React.ReactNode;
  isInView: boolean;
  idx: number;
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -10,
      }}
      animate={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : -10,
      }}
      transition={{
        ease: "easeInOut",
        duration: 0.3,
        delay: 0.2 * idx,
      }}
      className={cn("flex items-start gap-2", className)}
    >
      <IconCircleCheckFilled className="h-4 w-4 text-neutral-500" />
      {children}
    </motion.div>
  );
};

export default Timeline;
