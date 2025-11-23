import HeroMain from "./components/heroSection/HeroMain";
import SubHeroSection from "./components/heroSection/SubHeroSection";
import HeroGradient from "./components/heroSection/HeroGradient";
import NavMain from "./components/navbar/NavMain";
import AboutMain from "./components/aboutSection/AboutMain";
import SkillMain from "./components/skillSection/skillMain";
import ExperienceMain from "./components/experienceSection/ExperienceMain";
import ProjectMain from "./components/projectsSection/ProjectMain";
import ContactMeMain from "./components/contactMeSection/ContactMeMain";
import FooterMain from "./components/footerSection/FooterMain";

function App() {
  return (
    <>
      <main className="font-body">
        <NavMain />
        <HeroMain />
        <HeroGradient/>
        <SubHeroSection/>
        <AboutMain />
        <SkillMain />
        <ExperienceMain/>
        <ProjectMain/>
        <ContactMeMain/>
        <FooterMain/>
      </main>
    </>
  );
}

export default App;
