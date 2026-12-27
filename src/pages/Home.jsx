
import PageLayout from "../components/layout/PageLayout";

import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import ProjectGrid from "../components/projects/ProjectGrid";
import Services from "../sections/Services";
import Experience from "../sections/Experience";
import Contact from "../sections/Contact";

function Home() {
  return (
    <PageLayout>
      <main className="portfolio-stack">
        <div className="portfolio-panel">
          <Hero />
        </div>

        <div className="portfolio-panel">
          <About />
        </div>


        <div className="portfolio-panel">
          <ProjectGrid />
        </div> 
        
        <div className="portfolio-panel">
          <Skills />
        </div>


        <div className="portfolio-panel">
          <Services />
        </div>

        <div className="portfolio-panel">
          <Experience />
        </div>

        <div className="portfolio-panel">
          <Contact />
        </div>
      </main>
    </PageLayout>
  );
}

export default Home;
