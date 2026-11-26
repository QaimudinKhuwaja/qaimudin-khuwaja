"use client";

import Image from "next/image";
import myphoto from "../assets/qaimudin-khuwaja.png";
import { motion } from "framer-motion";
import { Github as GitHub, Linkedin, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <header className="relative bg-background text-text-primary min-h-dvh flex items-center justify-center pt-20">
      {/* Subtle single-hue background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/8 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16"
        >
          {/* LEFT: Content */}
          <div className="flex-1 flex flex-col items-start text-left space-y-4 sm:space-y-6 order-2 md:order-1 w-full">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-text-primary"
            >
              Qaimudin Khuwaja
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-accent"
            >
              Full Stack & Agentic AI Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed"
            >
              Building intelligent applications with Next.js, FastAPI, Python and the OpenAI Agents SDK.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col w-full sm:w-auto sm:flex-row items-stretch sm:items-start gap-3 pt-2 sm:pt-4"
            >
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors"
              >
                View Projects
                <ArrowRight size={18} />
              </Link>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="https://drive.google.com/file/d/1j0rXJtmmzoht6E_ZoPgUL5xJ5Fk3aZbK/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Resume"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] border border-border text-text-secondary font-medium rounded-lg hover:border-accent hover:text-accent transition-colors"
                >
                  <FileText size={18} />
                  Resume
                </a>
                <a
                  href="https://github.com/QaimudinKhuwaja/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] border border-border text-text-secondary font-medium rounded-lg hover:border-accent hover:text-accent transition-colors"
                >
                  <GitHub size={18} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/qaimudin-khuwaja-7127252b4"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] border border-border text-text-secondary font-medium rounded-lg hover:border-accent hover:text-accent transition-colors"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex-shrink-0 order-1 md:order-2"
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-border ring-1 ring-accent/20 group hover:ring-accent/40 transition-all duration-300">
              <Image
                src={myphoto}
                alt="Qaimudin Khuwaja - Full Stack & Agentic AI Developer"
                width={320}
                height={320}
                className="object-cover w-full h-full"
                priority
                sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, 320px"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
