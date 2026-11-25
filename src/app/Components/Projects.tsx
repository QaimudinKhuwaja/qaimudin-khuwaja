"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative bg-black text-white py-16 md:py-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-60 h-60 md:w-72 md:h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-60 h-60 md:w-72 md:h-72 bg-yellow-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold text-center mb-12 md:mb-16
                     bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-500
                     bg-clip-text text-transparent leading-snug p-3"
        >
          My Projects
        </motion.h2>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="relative group backdrop-blur-md bg-neutral-900/30 border border-neutral-800/50 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-purple-500/25 transition-all duration-500 hover:scale-105"
            >
              {/* Glow Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-yellow-400 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 blur-2xl transition" />

              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4
                               bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400
                               bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300"
                >
                  {project.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-300 leading-relaxed mb-4 md:mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded-full text-[10px] md:text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

