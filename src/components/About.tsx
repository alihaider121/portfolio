"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">01. About</p>
          <h2 className="h-section">A bit about me.</h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5 text-muted text-base sm:text-lg leading-relaxed"
          >
            {profile.summary.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <p>
              Outside of test pyramids and CI dashboards, I write on{" "}
              <a
                href={profile.medium}
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                Medium
              </a>{" "}
              about testing craft and lessons learned across products.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {profile.stats.map((s) => (
              <div key={s.label} className="card p-5">
                <div className="font-mono text-3xl text-accent font-semibold">{s.value}</div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
