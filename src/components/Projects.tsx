"use client";

import { motion } from "framer-motion";
import { Folder, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">03. Projects</p>
          <h2 className="h-section">Things I&apos;ve shipped.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card p-6 flex flex-col hover:border-accent/50 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between">
                <Folder className="text-accent" size={28} />
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {p.role}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-white leading-tight">{p.title}</h3>
              <p className="mt-1 text-xs font-mono text-accent">{p.subtitle}</p>

              <p className="mt-4 text-sm text-muted leading-relaxed flex-1">{p.description}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-sm text-muted text-center"
        >
          More work and open-source on{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-accent inline-flex items-center gap-1 hover:underline"
          >
            GitHub <ExternalLink size={12} />
          </a>
        </motion.p>
      </div>
    </section>
  );
}
