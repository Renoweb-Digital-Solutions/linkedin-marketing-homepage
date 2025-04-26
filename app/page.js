import Bonus from "@/components/Bonus";
import Hero from "@/components/Hero";
import LinkedInMasterclass from "@/components/LinkedInMasterclass";
import Pricing from "@/components/Pricing";
import Results from "@/components/Results";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Section5 from "@/components/Section5";
import Sections4 from "@/components/Sections4";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div>
      <>
        <Hero />
        <LinkedInMasterclass />
        <Section2 />
        <div
          style={{
            background: 'linear-gradient(to bottom, #2768E5 0%, #1753C8 46%, #001C53 100%)',
          }}
        >
          <Results />
          <Section3 />
          <Sections4 />
          <Section5 />
          <Bonus />
          <Testimonials />
          {/* <Pricing /> */}
        </div>
      </>
    </div>
  );
}
