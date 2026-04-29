import Navigation from "@/components/Navigation";
import CursorSpotlight from "@/components/CursorSpotlight";
import TerminalUI from "@/components/TerminalUI";
import Hero from "@/components/sections/Hero";
import DataInsights from "@/components/sections/DataInsights";
import Projects from "@/components/sections/Projects";
import CurrentlyBuilding from "@/components/sections/CurrentlyBuilding";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="relative">
      <CursorSpotlight />
      <Navigation />
      <TerminalUI />
      
      <div className="space-y-0">
        <Hero />
        <DataInsights />
        <Projects />
        <CurrentlyBuilding />
        <CTA />
      </div>
      
      <footer className="text-center py-6 text-neutral-500 text-sm border-t border-white/5 bg-black/50">
        <p>Crafted for impact. © {new Date().getFullYear()} Santhushi Ekanayake.</p>
      </footer>
    </main>
  );
}
