import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Sections4 from "@/components/Sections4";

export default function Home() {
  return (
    <div>
      <>
        <Hero />
        <Section2 />
        <div
          style={{
            background: 'linear-gradient(to bottom, #2768E5 0%, #1753C8 46%, #001C53 100%)',
          }}
        >
          <Section3 />
          <Sections4 />
          <Pricing />
        </div>
      </>
    </div>
  );
}
