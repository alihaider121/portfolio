"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">06. Contact</p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white mt-3 mb-4">
            Let&apos;s build quality together.
          </h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            Whether you&apos;re scaling a product, hardening a release pipeline, or just want to
            chat testing strategy — my inbox is open.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="btn-primary mt-10 text-base px-7 py-3"
          >
            <Mail size={18} /> {profile.email}
          </a>

          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="card p-4 flex items-center justify-between hover:border-accent/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-white">
                <Linkedin size={18} className="text-accent" /> LinkedIn
              </span>
              <ArrowUpRight size={16} className="text-muted" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="card p-4 flex items-center justify-between hover:border-accent/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-white">
                <Github size={18} className="text-accent" /> GitHub
              </span>
              <ArrowUpRight size={16} className="text-muted" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="card p-4 flex items-center justify-between hover:border-accent/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-white">
                <Phone size={18} className="text-accent" /> {profile.phone}
              </span>
              <ArrowUpRight size={16} className="text-muted" />
            </a>
            <a
              href={profile.medium}
              target="_blank"
              rel="noreferrer"
              className="card p-4 flex items-center justify-between hover:border-accent/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-white">
                <span className="text-accent font-mono">M</span> Medium
              </span>
              <ArrowUpRight size={16} className="text-muted" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
