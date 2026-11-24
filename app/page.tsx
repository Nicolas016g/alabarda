import { HeroManifesto } from "@/components/sections/HeroManifesto";
import { Unique } from "@/components/sections/Unique";
import { Marquee } from "@/components/sections/Marquee";
import { Instagram } from "@/components/sections/Instagram";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <HeroManifesto />
      <Unique />
      <Marquee />
      <Instagram />
      <FinalCta />
    </>
  );
}
