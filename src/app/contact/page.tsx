import React from "react";

import ContactForm from "@/components/ContactForm";
import Container from "@/components/Container";
import Heading from "@/components/Heading";
import Scales from "@/components/Scales";
import Subheading from "@/components/Subheading";

const page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Container className="min-h-screen px-8 md:pt-20 md:pb-10">
        <Scales />
        <Heading>Contact Me</Heading>
        <Subheading>
          I'm open to freelancing offers. Reach out to me to inquire more about
          my work.
        </Subheading>
        <ContactForm />
      </Container>
    </div>
  );
};

export default page;
