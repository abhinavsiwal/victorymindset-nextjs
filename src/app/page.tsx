import Hero from "@/components/Hero";
import FounderStory from "@/components/FounderStory";
import AnthonyMessage from "@/components/AnthonyMessage";
import HowWeHelp from "@/components/HowWeHelp";
import StrugglesSolutions from "@/components/StrugglesSolutions";
import FinalVideo from "@/components/FinalVideo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <FounderStory />
      <AnthonyMessage />
      <HowWeHelp />
      <FinalVideo />
      <StrugglesSolutions />
      <Footer />
    </div>
  );
}
