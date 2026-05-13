"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { Link } from "next-view-transitions";

import { cn } from "@/lib/utils";

import Container from "../Container";

const Navbar = () => {
  const navItems = [
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Projects",
      href: "/projects",
    },
    {
      title: "Contact",
      href: "/contact",
    },
    {
      title: "Blog",
      href: "/blog",
    },
  ];

  const [hovered, setHovered] = useState<number | null>(null);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const y = useTransform(scrollY, [0, 100], [0, 10]);
  const width = useTransform(scrollY, [0, 100], ["58%", "50%"]);
  const opacity = useTransform(scrollY, [0, 100], [1, 0.8]);
  const blurValue = useTransform(scrollY, [0, 100], [0, 10]);
  const filter = useMotionTemplate`blur(${blurValue}px)`;

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      setScrolled(true);
    } else setScrolled(false);
  });

  return (
    <Container>
      <motion.nav
        style={{ width, y, opacity, backdropFilter: filter }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full bg-white px-3 py-2 dark:bg-neutral-900",
          scrolled ? "shadow-soft" : "",
        )}
      >
        <Link href={"/"}>
          <Image
            src="/Images/Avatar.jfif"
            loading="eager"
            alt="Avatar"
            height={100}
            width={100}
            className="h-10 w-10 rounded-full"
          />
        </Link>
        <div className="flex items-center">
          {navItems.map((item, idx) => (
            <Link
              href={item.href}
              key={idx}
              className="relative px-2 py-1 text-sm"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === idx && (
                <motion.span
                  layoutId="hovered-span"
                  className="absolute inset-0 h-full w-full rounded-md bg-neutral-100 dark:bg-neutral-800"
                ></motion.span>
              )}
              <span className="relative z-10">{item.title}</span>
            </Link>
          ))}
        </div>
      </motion.nav>
    </Container>
  );
};

export default Navbar;
