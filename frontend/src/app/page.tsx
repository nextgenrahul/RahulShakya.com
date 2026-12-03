import About from "@/components/portfolio/About";
import Contact from "@/components/portfolio/Contact";
import CustomCursor from "@/components/portfolio/CustomCursor";
import Education from "@/components/portfolio/Education";
import HeroGrid from "@/components/portfolio/HeroGrid";
import Projects from "@/components/portfolio/Projects";
import SiteFooter from "@/components/portfolio/SiteFooter";
import SiteNav from "@/components/portfolio/SiteNav";
import Skills from "@/components/portfolio/Skills";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <div className="mx-auto flex max-w-[1128px] flex-col gap-[72px] px-4 sm:gap-[104px] sm:px-6">
        <main className="flex flex-col gap-[72px] sm:gap-[104px]">
          <HeroGrid />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <SiteFooter />
      </div>
      <CustomCursor />
    </>
  );
}
