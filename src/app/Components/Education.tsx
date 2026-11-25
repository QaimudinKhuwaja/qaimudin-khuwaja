"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const educationData = [
  {
    title: "GIAIC (Governor Sindh Initiative for Artificial Intelligence Courses)",
    year: "2024 – Present",
    desc: "Cloud Native Applied Generative AI and Agentic AI",
    status: "In Progress",
    highlight: "Currently studying Forward Deployed Engineering (FDE), 2026",
  },
  {
    title: "Saylani Mass IT Training (SMIT)",
    year: "2025 – 2026",
    desc: "Modern Web and Application Development (1-year course)",
    status: "Completed",
  },
];

const Education = () => {
  return (
    <section className="py-20 bg-background relative w-full px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-sm font-mono text-accent uppercase tracking-wider">Education</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
            Academic Background
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 h-full w-px bg-border"></div>

          <div className="space-y-8">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-12 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-8 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-accent ring-4 ring-background"></div>

                {/* Card */}
                <div className="bg-surface border border-border rounded-lg p-6 hover:border-accent transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Calendar size={16} />
                      <span className="font-mono">{item.year}</span>
                    </div>
                    <span
                      className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                        item.status === "In Progress"
                          ? "bg-accent/10 text-accent border border-accent/20"
                          : "bg-surface-elevated text-text-secondary border border-border"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">
                    {item.title}
                  </h3>

                  <p className="text-text-secondary mb-2">{item.desc}</p>

                  {item.highlight && (
                    <p className="text-sm text-accent mt-3 font-medium">
                      {item.highlight}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
