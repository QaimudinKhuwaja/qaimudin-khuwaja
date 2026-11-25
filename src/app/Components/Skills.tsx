"use client";

import React from "react";
import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    category: "Backend & AI",
    skills: ["Python", "FastAPI", "PostgreSQL", "OpenAI Agents SDK", "Prompt & Context Engineering", "AI Automation"],
  },
  {
    category: "Tools & Others",
    skills: ["Git / GitHub", "API Integration", "Sanity CMS", "Figma"],
  },
];

const Skills = () => {
  return (
    <section className="py-20 bg-background text-text-primary px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-sm font-mono text-accent uppercase tracking-wider">Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
            Technologies & Tools
          </h2>
        </motion.div>

        {/* Skills Groups */}
        <div className="space-y-10">
          {skillsData.map((group, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm font-mono text-text-muted uppercase tracking-wider mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-surface border border-border rounded-lg text-text-secondary font-mono text-sm hover:border-accent hover:text-accent transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
