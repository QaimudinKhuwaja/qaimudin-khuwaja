"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-black text-white py-10 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 mx-auto bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-500 rounded-full mb-10" />

        {/* Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="backdrop-blur-md bg-neutral-900/50 border border-neutral-800/70 rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-purple-500/20 transition-all text-left"
        >
          <p className="text-neutral-300 leading-relaxed text-lg mb-6">
            I am{" "}
            <span className="text-yellow-400 font-semibold">
              Qaimudin Khuwaja
            </span>
            , a{" "}
            <span className="text-purple-400 font-semibold">
              Full Stack & Agentic AI Developer
            </span>{" "}
            with{" "}
            <span className="text-pink-400 font-semibold">
              2+ years of experience
            </span>{" "}
            building modern web applications and intelligent AI systems.
          </p>

          <p className="text-neutral-300 leading-relaxed text-lg">
            I specialize in full stack development using{" "}
            <span className="text-pink-400">Next.js</span>,{" "}
            <span className="text-purple-400">FastAPI</span>, and{" "}
            <span className="text-yellow-400">PostgreSQL</span>, combined with{" "}
            <span className="text-pink-400 font-semibold">Agentic AI</span> and{" "}
            <span className="text-purple-400">AI automation</span> using the OpenAI Agents SDK.
            Currently studying at{" "}
            <span className="text-yellow-400 font-semibold">GIAIC</span> (since 2024) with a focus on Forward Deployed Engineering (FDE),
            and completed Modern Web and Application Development at SMIT.
            I build solutions that bridge intelligent AI systems with exceptional user experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

