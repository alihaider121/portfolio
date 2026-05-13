"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 pb-16">
      <div className="container-x w-full grid lg:grid-cols-[1fr_auto] gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-muted">
              Currently @ <span className="text-accent font-medium">{profile.company}</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white tracking-tight"
          >
            {profile.name}.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-muted tracking-tight"
          >
            I build quality into software.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-mono"
          >
            <span className="text-accent">{profile.title}</span>
            <span className="text-line">/</span>
            <span className="text-muted">{profile.subtitle}</span>
            <span className="text-line">/</span>
            <span className="text-muted inline-flex items-center gap-1">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-8 max-w-2xl text-base sm:text-lg text-muted leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#contact" className="btn-primary">
              <Mail size={16} /> Get in touch
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              <Download size={16} /> Download resume
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              <Linkedin size={16} /> LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden lg:flex flex-col items-center gap-4"
          aria-hidden
        >
          <div className="relative h-44 w-44 rounded-full bg-gradient-to-br from-accent/30 to-accent/5 border border-accent/40 overflow-hidden">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover"
            />
            <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-accent ring-4 ring-bg" />
          </div>
          <div className="font-mono text-xs text-muted text-center">
            <p>
              <span className="text-accent">✓</span> available for opportunities
            </p>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute left-1/2 -translate-x-1/2 bottom-8 text-muted hover:text-accent transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown className="animate-bounce" size={20} />
      </a>
    </section>
  );
}
