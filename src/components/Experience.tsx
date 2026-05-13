"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">02. Experience</p>
          <h2 className="h-section">Where I&apos;ve worked.</h2>
        </motion.div>

        <ol className="relative border-l border-line ml-3 space-y-12">
          {profile.experience.map((job, i) => (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="pl-8 relative"
            >
              <span className="absolute -left-[11px] top-1 grid place-items-center h-5 w-5 rounded-full bg-bg border-2 border-accent">
                <Briefcase size={10} className="text-accent" />
              </span>

              <div className="card p-6 hover:border-accent/50 transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {job.role}{" "}
                    <span className="text-accent">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                </div>
                <p className="font-mono text-xs text-muted mt-1">{job.location}</p>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-muted leading-relaxed">
                  {job.highlights.map((h, idx) => (
                    <li key={idx} className="relative pl-5">
                      <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-sm bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>

                {job.tech && job.tech.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
