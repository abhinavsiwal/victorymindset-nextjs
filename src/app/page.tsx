import Hero from "@/components/Hero";
import FounderStory from "@/components/FounderStory";
import AnthonyMessage from "@/components/AnthonyMessage";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <FounderStory />
      <AnthonyMessage />
      
      {/* Spacer for scroll testing */}
      <div className="h-[50vh] bg-white flex items-center justify-center">
        <p className="text-text-muted">More content coming soon...</p>
      </div>
    </div>
  );
}
