import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import MentorshipTimeline from "@/components/sections/MentorshipTimeline";
import SystemsGrid from "@/components/sections/SystemsGrid";
import NarrativeStudio from "@/components/sections/NarrativeStudio";
import HarmonySpace from "@/components/sections/HarmonySpace";
import SoundVision from "@/components/sections/SoundVision";
import ResonanceBlog from "@/components/sections/ResonanceBlog";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navigation />

      <Hero />

      <MentorshipTimeline />

      <SystemsGrid />

      <NarrativeStudio />

      <HarmonySpace />

      <SoundVision />

      <ResonanceBlog />

      <Footer />
    </main>
  );
}
