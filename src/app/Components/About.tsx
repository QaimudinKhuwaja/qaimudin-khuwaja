"use client";
import { motion } from "framer-motion";
import { Code2, Sparkles, GraduationCap } from "lucide-react";

export default function About() {
  const stats = [
    { icon: <Code2 size={20} />, label: "Experience", value: "2+ Years" },
    { icon: <Sparkles size={20} />, label: "Focus", value: "Full Stack & AI" },
    { icon: <GraduationCap size={20} />, label: "Learning", value: "FDE at GIAIC" },
  ];

  return (
    <section
      id="about"
      className="relative bg-background text-text-primary py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-sm font-mono text-accent uppercase tracking-wider">About</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-6"
          >
            <p className="text-lg text-text-secondary leading-relaxed">
              I am Qaimudin Khuwaja, a Full Stack & Agentic AI Developer with 2+ years of experience building modern web applications and intelligent AI systems.
            </p>

            <p className="text-lg text-text-secondary leading-relaxed">
              I specialize in full stack development using Next.js, FastAPI, and PostgreSQL, combined with Agentic AI and AI automation using the OpenAI Agents SDK. Currently studying at GIAIC (since 2024) with a focus on Forward Deployed Engineering (FDE), and completed Modern Web and Application Development at SMIT. I build solutions that bridge intelligent AI systems with exceptional user experiences.
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-4 hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-accent">
                    {stat.icon}
                  </div>
                  <span className="text-sm text-text-muted font-medium">{stat.label}</span>
                </div>
                <p className="text-text-primary font-semibold">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
