import { ScrollScenes } from "@/components/animations/Effects";
import HeroSlider from "@/components/hero/HeroSlider";
import { Search } from "@/components/destinations/Search";
import { Intro, SwissStory } from "@/components/sections/Editorial";
import Notes from "@/components/sections/Notes";
import Adventure from "@/components/experiences/Adventure";
import Collections from "@/components/destinations/Collections";
export default function Home() {
  return (
    <>
      <HeroSlider />
      <div className="wrap">
        <Search compact />
        <Intro />
        <Collections />
      </div>
      <Adventure />
      <SwissStory />
      <Notes />
      <ScrollScenes />
    </>
  );
}
