import ContactUs from "@/components/contact-us";
import Hero from "@/components/hero";
import OurMenu from "@/components/our-menu";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <OurMenu />
      <Pricing />
      <Testimonials />
      <ContactUs />
    </>
  );
}
