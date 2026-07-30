import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SportTabs from "@/components/SportTabs";
import LiveSection from "@/components/LiveSection";
import MatchList from "@/components/MatchList";
import NewsSection from "@/components/NewsSection";
import IntroSection from "@/components/IntroSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SportTabs />
        <LiveSection />
        <MatchList />
        <NewsSection />
        <IntroSection />
      </main>
      <Footer />
    </>
  );
}
