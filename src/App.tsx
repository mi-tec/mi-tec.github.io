import {
  Contact,
  Experience,
  Footer,
  Header,
  Hero,
  Services,
  Work,
} from "./components/PortfolioSections";

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <Services />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
