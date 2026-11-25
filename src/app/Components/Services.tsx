"use client";

import { motion } from "framer-motion";
import { Code, Cpu, ShoppingCart, Globe, Database, Plug } from "lucide-react";

const services = [
  {
    title: "Full Stack Web Development",
    icon: <Code size={24} />,
    desc: "Building scalable web applications with Next.js, FastAPI, and PostgreSQL for modern, performant solutions.",
  },
  {
    title: "AI Agents & Agentic AI Solutions",
    icon: <Cpu size={24} />,
    desc: "Developing autonomous AI agents using the OpenAI Agents SDK to solve complex business problems.",
  },
  {
    title: "RAG & Document Intelligence Apps",
    icon: <Database size={24} />,
    desc: "Creating intelligent document processing systems with Retrieval-Augmented Generation for accurate insights.",
  },
  {
    title: "AI & Python Automation",
    icon: <Globe size={24} />,
    desc: "Automating workflows and processes with Python and AI to improve efficiency and reduce manual work.",
  },
  {
    title: "E-Commerce Solutions",
    icon: <ShoppingCart size={24} />,
    desc: "Designing feature-rich e-commerce platforms with cart, checkout, payment integration, and admin dashboards.",
  },
  {
    title: "API Integration",
    icon: <Plug size={24} />,
    desc: "Seamless third-party API integration for dynamic content, real-time data, and enhanced functionality.",
  },
];

export default function Services() {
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
          <span className="text-sm font-mono text-accent uppercase tracking-wider">Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
            What I Offer
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-surface border border-border rounded-lg p-6 hover:border-accent transition-colors group"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-surface-elevated text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-2">{service.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
