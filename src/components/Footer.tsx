import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted">
        <p>
          Built by {profile.name}{" "}
          <span className="text-accent">·</span> Next.js + Tailwind
        </p>
        <p>© {new Date().getFullYear()} — All rights reserved.</p>
      </div>
    </footer>
  );
}
