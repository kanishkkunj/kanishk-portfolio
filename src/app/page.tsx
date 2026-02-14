"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Zap,
  LayoutTemplate,
  Globe,
  Database,
  BrainCircuit,
  Cpu,
  Code2,
  Rocket
} from "lucide-react";

// Project Data
const projects = [
  {
    title: "Cricket Highlights AI",
    desc: "Automated sports analytics system generating highlight reels from raw match footage using computer vision (OpenCV).",
    tags: ["Python", "OpenCV", "FFmpeg", "AI"],
    link: "https://github.com/kanishkkunj/Cricket-highlights-application",
    icon: Zap
  },
  {
    title: "Krass Events",
    desc: "Premium portfolio platform for a high-end events management firm. Elegant, performant, and responsive.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    link: "https://github.com/kanishkkunj/krass",
    icon: LayoutTemplate
  },
  {
    title: "SmartNav Routing",
    desc: "Intelligent routing algorithm optimized for complex urban environments and real-time traffic data.",
    tags: ["React Native", "Node.js", "Algorithms"],
    link: "https://github.com/kanishkkunj/SmartNav",
    icon: Globe
  },
  {
    title: "Supplier Search Engine",
    desc: "B2B sourcing engine connecting manufacturers with verified suppliers through efficient search algorithms.",
    tags: ["React", "PostgreSQL", "Express"],
    link: "https://github.com/kanishkkunj/supplier-search-application",
    icon: Database
  },
  {
    title: "Deep Learning Research",
    desc: "Advanced neural network architectures for predictive modeling and pattern recognition tasks.",
    tags: ["PyTorch", "TensorFlow", "Research"],
    link: "https://github.com/kanishkkunj/Deep-Learning-Project",
    icon: BrainCircuit
  }
];

const services = [
  {
    title: "Full-Stack Development",
    desc: "Scalable web apps built with Next.js & React. Fast, SEO-optimized, and production-ready.",
    icon: Globe
  },
  {
    title: "AI & Automation",
    desc: "Integrating LLMs and computer vision into workflows to automate complex business tasks.",
    icon: Cpu
  },
  {
    title: "MVP Engineering",
    desc: "Rapid prototyping for startups. Turning ideas into deployed products in weeks, not months.",
    icon: Rocket
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-500/30">
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="fixed inset-0 z-0 bg-gradient-to-tr from-zinc-950 via-transparent to-zinc-950/50"></div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:py-32">
        {/* --- HERO --- */}
        <section className="mb-32 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
              </span>
              Available for New Projects
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
              I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">intelligent systems</span> for the web.
            </h1>
            <p className="mt-6 max-w-2xl text-xl text-zinc-400 leading-relaxed">
              Hi, I'm <strong className="text-zinc-100">Kanishk</strong>. I’m a Full Stack Engineer who bridges the gap between complex backend logic and beautiful frontend experiences.
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex gap-4"
          >
            <a
              href="mailto:kanishkkunj@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
            >
              <Mail className="h-4 w-4" /> Email Me
            </a>
            <a
              href="https://github.com/kanishkkunj"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          </motion.div>
        </section>

        {/* --- SERVICES --- */}
        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 flex items-center gap-4"
          >
            <h2 className="text-2xl font-bold text-zinc-100">What I Can Do For You</h2>
            <div className="h-px flex-1 bg-zinc-800"></div>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 transition hover:border-amber-500/30 hover:bg-zinc-900/40"
              >
                <div className="mb-4 inline-flex rounded-lg bg-zinc-800/50 p-3 text-amber-400 group-hover:text-amber-300">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold text-zinc-100">{service.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- PROJECTS --- */}
        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 flex items-center gap-4"
          >
            <h2 className="text-2xl font-bold text-zinc-100">Selected Work</h2>
            <div className="h-px flex-1 bg-zinc-800"></div>
          </motion.div>

          <div className="grid gap-6">
            {projects.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.link}
                target="_blank"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative flex flex-col gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/20 p-6 transition hover:border-amber-500/20 hover:bg-zinc-900/40 sm:flex-row sm:items-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 transition group-hover:border-amber-500/20 group-hover:text-amber-400">
                  <project.icon className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-zinc-100 group-hover:text-amber-400 transition">
                      {project.title}
                    </h3>
                    <ExternalLink className="h-5 w-5 text-zinc-600 opacity-0 transition -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                  <p className="mt-2 text-zinc-400 leading-relaxed max-w-xl">
                    {project.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-xs font-medium text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* --- CTA --- */}
        <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50 px-6 py-16 text-center sm:px-12">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-lg text-zinc-400">
              I'm currently accepting new freelance projects. Whether you need a full-stack app or an AI integration, let's build it.
            </p>
            <a
              href="mailto:kanishkkunj@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-3 text-base font-bold text-black transition hover:bg-amber-400 hover:scale-105"
            >
              Start a Conversation <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="mt-24 flex flex-col items-center justify-between border-t border-zinc-900 py-8 text-sm text-zinc-600 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Kanishk Kunj. All rights reserved.</p>
          <div className="mt-4 flex gap-6 sm:mt-0">
            <a href="https://github.com/kanishkkunj" className="hover:text-zinc-400">GitHub</a>
          </div>
        </footer>
      </div>
    </main>
  );
}
