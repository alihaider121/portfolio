"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">05. Credentials</p>
          <h2 className="h-section">Education &amp; certifications.</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3">
              <GraduationCap className="text-accent" size={22} />
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Education</h3>
            </div>
            <p className="mt-4 text-lg font-semibold text-white">{profile.education.degree}</p>
            <p className="text-sm text-muted">{profile.education.school}</p>
            <p className="mt-1 font-mono text-xs text-muted">{profile.education.period}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3">
              <Award className="text-accent" size={22} />
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                Certifications
              </h3>
            </div>
            <ul className="mt-4 space-y-3">
              {profile.certifications.map((c) => (
                <li key={c.name} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-sm bg-accent shrink-0" />
                  <div>
                    <p className="text-white">{c.name}</p>
                    <p className="text-xs text-muted font-mono">{c.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
