"use client";
import React from "react";
import { motion } from "framer-motion";
import { Rocket, Trophy } from "lucide-react";

const stats = [
  { icon: <Rocket size={24} />, value: "15+", label: "Projects Deployed" },
  { icon: <Trophy size={24} />, value: "3+", label: "Hackathons" },
];

const Pinpoints = () => {
  return (
    <section className="py-20 bg-background text-text-primary px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-surface border border-border rounded-lg p-8 text-center hover:border-accent transition-colors"
            >
              <div className="flex justify-center mb-4 text-accent">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold text-text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary uppercase tracking-wide font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pinpoints;
