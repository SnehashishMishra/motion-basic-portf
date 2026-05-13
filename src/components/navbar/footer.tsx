import React from "react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { Link } from "next-view-transitions";

import Container from "../Container";

const Footer = () => {
  return (
    <Container className="flex justify-between border-t border-neutral-100 px-10 py-3">
      <p className="text-xs text-neutral-500">Built with ❤️ by Me</p>
      <div className="flex items-center justify-center gap-4">
        <Link href="https://x.com">
          <IconBrandX className="size-4 rounded-full text-neutral-500 transition-all hover:scale-130 hover:bg-neutral-700 hover:p-0.5 hover:text-white" />
        </Link>
        <Link href="https://linkedin.com">
          <IconBrandLinkedin className="size-4 rounded-full text-neutral-500 transition-all hover:scale-130 hover:bg-neutral-700 hover:p-0.5 hover:text-white" />
        </Link>
        <Link href="https://github.com">
          <IconBrandGithub className="size-4 rounded-full text-neutral-500 transition-all hover:scale-130 hover:bg-neutral-700 hover:p-0.5 hover:text-white" />
        </Link>
      </div>
    </Container>
  );
};

export default Footer;
