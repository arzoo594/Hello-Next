import Image from "next/image";
import Banner from "../../public/components/Banner";
import Hero from "../../public/components/Hero";

export default function Home() {
  return (
    <div>
      Hello Next
      <Banner></Banner>
      <Hero></Hero>
    </div>
  );
}
