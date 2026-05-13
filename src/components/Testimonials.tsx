import React from "react";
import Marquee from "react-fast-marquee";

import SectionHeading from "./SectionHeading";

const Testimonials = () => {
  const data = [
    {
      quote:
        "Tylor is so great with his work, our production shut down the first day itself. Highly recommended.",
      name: "Elon Musk",
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Working with Tylor was a game changer for our team. His attention to detail and communication were exceptional.",
      name: "Sundar Pichai",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The project exceeded expectations thanks to Tylor's creativity and reliability. Highly recommend for any creative work.",
      name: "Melinda Gates",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "A fantastic experience from start to finish. Tylor delivered on time and the results were outstanding.",
      name: "Sheryl Sandberg",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Tylor brought our vision to life with professionalism and skill. I would hire him again without hesitation.",
      name: "Satya Nadella",
      avatar:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <div className="shadow-section-inset my-4 border-y border-neutral-100 px-4 py-4">
      <SectionHeading className="mb-4" delay={0.8}>
        People love my work
      </SectionHeading>
      <div className="mask-ace">
        <Marquee speed={30} pauseOnHover>
          <div className="flex py-4">
            {data.map((item, idx) => (
              <TestimonialCard key={`testimonial-${idx}`} {...item} />
            ))}
          </div>
        </Marquee>
      </div>
    </div>
  );
};

const TestimonialCard = ({
  quote,
  name,
  avatar,
}: {
  quote: string;
  name: string;
  avatar: string;
}) => {
  return (
    <div className="shadow-soft mx-4 flex h-50 w-full max-w-60 flex-col justify-between gap-4 rounded-xl p-4 transition duration-300 hover:shadow-md">
      <p className="text-sm text-neutral-700">{quote}</p>
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="size-5 rounded-full object-cover"
        />
        <p className="text-sm text-neutral-500">{name}</p>
      </div>
    </div>
  );
};

export default Testimonials;
