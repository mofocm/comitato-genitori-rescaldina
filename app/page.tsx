import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { ContextSwitcher } from "../components/home/ContextSwitcher";
import { FeaturedCommunications } from "../components/home/FeaturedCommunications";
import { Hero } from "../components/home/Hero";
import { HowItWorks } from "../components/home/HowItWorks";
import { Participation } from "../components/home/Participation";
import { Resources } from "../components/home/Resources";
import { UpcomingEvents } from "../components/home/UpcomingEvents";

export default function Home() {
  return <><Header /><main id="inizio"><Hero /><ContextSwitcher /><FeaturedCommunications communications={[]} /><UpcomingEvents events={[]} /><HowItWorks /><Resources /><Participation /></main><Footer /></>;
}
