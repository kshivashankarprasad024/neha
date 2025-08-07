import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="hero" className="relative w-full py-16 md:py-24 lg:py-32 bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden">
      {/* Subtle geometric background pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40H40V0ZM20 0H0V20H20V0ZM40 20H20V40H40V20Z" fill="rgba(255,255,255,0.05)"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>
      <div className="container relative z-10 px-4 md:px-6 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-teal-300">
            Neha Kalyankar
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-[700px] mx-auto lg:mx-0 leading-relaxed">
            A second-year MBA student with a Dual specialization in Finance and Human Resource, adept at problem-solving, critical thinking, and analytical skills, ready to drive business success.
          </p>
          <div className="flex justify-center lg:justify-start space-x-4 pt-6">
            <a href="#contact" className="inline-flex h-12 items-center justify-center rounded-md bg-teal-500 px-8 text-base font-medium text-gray-900 shadow-lg transition-colors hover:bg-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900">
              Connect with Me
            </a>
            <a href="https://linkedin.com/in/neha-kalyankar" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-md border border-gray-600 bg-transparent px-8 text-base font-medium text-white shadow-sm transition-colors hover:bg-gray-700 hover:border-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900">
              View LinkedIn
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-teal-500 shadow-2xl">
            <Image
              src="/neha-kalyankar.jpeg"
              alt="Neha Kalyankar"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-gray-950 text-gray-200">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight text-teal-300">About Me</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a second-year MBA student with a Dual specialization in Finance and Human Resource at International Institute of Business Studies in Bengaluru. My academic journey has equipped me with a robust foundation in problem-solving, critical thinking, and analytical skills. I have consistently applied these abilities across diverse events and projects, demonstrating my capacity to adapt and learn quickly in dynamic business environments.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My professional drive is rooted in leveraging financial acumen and strategic human resource management to foster organizational growth and success. I am actively seeking opportunities to contribute my expertise within a challenging and progressive corporate setting.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight text-teal-300">Education</h3>
            <div className="grid gap-6">
              <Card className="bg-gray-900 border-gray-700 text-gray-200 p-6 shadow-md">
                <CardTitle className="text-xl font-semibold text-teal-300">MBA - Finance and HR</CardTitle>
                <p className="text-base text-gray-400">International Institute of Business Studies, Bengaluru</p>
                <p className="text-sm text-gray-500 mt-1">2024 - 2025</p>
              </Card>
              <Card className="bg-gray-900 border-gray-700 text-gray-200 p-6 shadow-md">
                <CardTitle className="text-xl font-semibold text-teal-300">Bachelor of Commerce (Taxation)</CardTitle>
                <p className="text-base text-gray-400">Shree Medha Degree College, Ballari</p>
                <p className="text-sm text-gray-500 mt-1">2020 - 2023</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SkillsSection() {
  const technicalSkills = ["SAP FICO", "Financial Analysis & Reporting", "Power BI", "CRM Tools", "Tally", "MS-Excel"]
  const softSkills = ["Leadership", "Creative Thinking", "Resilience", "Flexibility & Agility"]

  return (
    <section id="skills" className="py-16 md:py-24 lg:py-32 bg-gray-900 text-gray-200">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-teal-300 text-center mb-12">Core Competencies</h2>
        <div className="grid gap-10 md:grid-cols-2 max-w-5xl mx-auto">
          <Card className="bg-gray-950 border-gray-700 text-gray-200 p-8 shadow-lg">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-semibold text-teal-300">Technical Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <Badge key={skill} className="bg-gray-700 text-gray-100 hover:bg-gray-600 px-4 py-2 text-base rounded-full transition-colors">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-gray-950 border-gray-700 text-gray-200 p-8 shadow-lg">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-semibold text-teal-300">Soft Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <Badge key={skill} className="bg-gray-700 text-gray-100 hover:bg-gray-600 px-4 py-2 text-base rounded-full transition-colors">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24 lg:py-32 bg-gray-950 text-gray-200">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-teal-300 text-center mb-12">Professional Experience</h2>
        <Card className="max-w-4xl mx-auto bg-gray-900 border-gray-700 text-gray-200 p-8 shadow-lg">
          <CardHeader className="pb-6">
            <CardTitle className="text-2xl font-semibold text-teal-300">Marketing Intern</CardTitle>
            <p className="text-lg text-gray-400">Iris Business Services Ltd. (Iris Carbon), Hyderabad</p>
            <p className="text-sm text-gray-500 mt-1">February 2025 - April 2025</p>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6 space-y-3 text-lg text-gray-300">
              <li>Cleaned and structured raw data using Microsoft Excel to support accurate reporting and business insights.</li>
              <li>Conducted comprehensive company research and updated key contact details, significantly improving the quality and integrity of CRM records in HubSpot.</li>
              <li>Collaborated effectively with the data operations team to enhance data accuracy, streamline workflows, and maintain overall CRM integrity.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 lg:py-32 bg-gray-900 text-gray-200">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-teal-300 text-center mb-12">Key Projects</h2>
        <div className="grid gap-10 md:grid-cols-2 max-w-6xl mx-auto">
          <Card className="bg-gray-950 border-gray-700 text-gray-200 p-8 shadow-lg">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-semibold text-teal-300">Minor Project – SAP FICO</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-gray-300 leading-relaxed">
                Completed a certified training-based minor project on SAP FICO, gaining extensive hands-on experience in financial reporting and analysis. Developed practical skills across key modules including General Ledger (GL), Accounts Payable (AP), Accounts Receivable (AR), Asset Accounting, and Cost Center Accounting. Gained valuable exposure to SAP configuration, T-codes, and real-time business simulations, all following the industry-standard ASAP methodology.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gray-950 border-gray-700 text-gray-200 p-8 shadow-lg">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-semibold text-teal-300">Consumer Buying Behavior Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-gray-300 leading-relaxed">
                Conducted a research internship at Asian Paints in Ballari, Karnataka, with a primary focus on understanding consumer buying behavior for home painting products. This involved comprehensive data collection through surveys and interviews, followed by in-depth analysis of key decision factors. The project culminated in delivering actionable marketing recommendations that were highly valued by stakeholders.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 md:py-24 lg:py-32 bg-gray-950 text-gray-200">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-teal-300 text-center mb-12">Certifications & Achievements</h2>
        <Card className="max-w-4xl mx-auto bg-gray-900 border-gray-700 text-gray-200 p-8 shadow-lg">
          <CardContent className="pt-0">
            <ul className="list-disc pl-6 space-y-3 text-lg text-gray-300">
              <li>Completed multiple professional certifications through Great Learning, enhancing my expertise in various business domains.</li>
              <li>Secured 2nd Runner-up position in a national-level blogging competition conducted by InsideIIM.com in collaboration with IIM Lucknow, showcasing strong communication and analytical writing skills.</li>
              <li>Achieved 'Winner' status in 'Corporate Roadies' for power-packed planners, demonstrating exceptional strategic planning and execution abilities.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export function ActivitiesSection() {
  return (
    <section id="activities" className="py-16 md:py-24 lg:py-32 bg-gray-900 text-gray-200">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-teal-300 text-center mb-12">Extra-curricular Engagements</h2>
        <Card className="max-w-4xl mx-auto bg-gray-950 border-gray-700 text-gray-200 p-8 shadow-lg">
          <CardContent className="pt-0">
            <ul className="list-disc pl-6 space-y-3 text-lg text-gray-300">
              <li>Organized and led various events and student activities at college, demonstrating strong leadership, coordination, and team management skills.</li>
              <li>Participated in a Guinness World Record event for Bharatanatyam classical dance performance, highlighting dedication and cultural involvement.</li>
              <li>Actively participated in Hampi Utsav from 2014 to 2019, engaging in cultural events and community celebrations to promote regional heritage and arts.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-gray-950 text-gray-200">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-teal-300 text-center mb-12">Get in Touch</h2>
        <Card className="max-w-md mx-auto bg-gray-900 border-gray-700 text-gray-200 p-8 shadow-lg">
          <CardContent className="pt-0 space-y-6">
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-teal-400" />
              <a href="tel:+918892501606" className="text-teal-400 hover:underline text-lg">
                +91 8892501606
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-teal-400" />
              <a href="mailto:nehakalyankar7@gmail.com?subject=Contact%20from%20Portfolio%20Website" className="text-teal-400 hover:underline text-lg">
                nehakalyankar7@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-teal-400" />
              <p className="text-lg text-gray-300">Bengaluru, Karnataka, India</p>
            </div>
            <div className="flex items-center gap-4">
              <Linkedin className="h-6 w-6 text-teal-400" />
              <a href="https://linkedin.com/in/neha-kalyankar" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:underline text-lg">
                linkedin.com/in/neha-kalyankar
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
