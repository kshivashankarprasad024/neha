import {
  HeroSection,
  AboutSection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  CertificationsSection,
  ActivitiesSection,
  ContactSection,
} from "@/components/portfolio-sections"

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-gray-950 text-gray-200 font-sans">
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <ActivitiesSection />
        <ContactSection />
      </main>
      <footer className="py-8 w-full shrink-0 items-center px-4 md:px-6 border-t border-gray-800 bg-gray-900 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Neha Kalyankar. All rights reserved.</p>
        <p className="text-xs mt-1">Designed with a professional, structured approach.</p>
      </footer>
    </div>
  )
}
