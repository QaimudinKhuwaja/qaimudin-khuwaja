"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-text-primary flex items-center justify-center px-6 py-20 pt-32">
      <div className="max-w-4xl w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-mono text-accent uppercase tracking-wider">Contact</span>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mt-2 mb-4">
            Let&apos;s Connect
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            I&apos;d love to hear from you! Whether you have a project idea, want to collaborate, or just want to say hi — feel free to reach out.
          </p>
        </motion.div>

        {/* Social Links - Prominent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="https://github.com/QaimudinKhuwaja"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            className="inline-flex items-center gap-3 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors min-w-[200px] justify-center"
          >
            <Github size={20} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/qaimudin-khuwaja-7127252b4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on LinkedIn"
            className="inline-flex items-center gap-3 px-6 py-3 border border-border text-text-secondary font-medium rounded-lg hover:border-accent hover:text-accent transition-colors min-w-[200px] justify-center"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
        </motion.div>

        {/* Contact Form (UI only - non-functional) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto bg-surface border border-border rounded-lg p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Mail size={20} className="text-accent" />
            <h2 className="text-xl font-bold text-text-primary">Send a Message</h2>
          </div>

          <form className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Your name"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Write your message..."
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
