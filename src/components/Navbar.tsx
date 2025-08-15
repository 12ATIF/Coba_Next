"use client";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-[rgba(246,248,252,0.7)] backdrop-blur border-b border-slate-200/50">
      <div className="container-max flex items-center justify-between py-3">
        <Link href="/" className="font-semibold text-slate-900">
          PFM<span className="text-brand-600">·Portfolio</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="#projects" className="hover:text-brand-700">
            Projects
          </Link>
          <Link href="#about" className="hover:text-brand-700">
            About
          </Link>
          <a
            href="mailto:bilalputra17@gmail.com"
            className="inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 bg-brand-600 text-white hover:bg-brand-700"
          >
            <Mail size={16} /> Hire Me
          </a>
          <a
            href="https://github.com/yourgithub"
            target="_blank"
            className="text-slate-500 hover:text-slate-800"
            rel="noreferrer"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/yourlinkedin"
            target="_blank"
            className="text-slate-500 hover:text-slate-800"
            rel="noreferrer"
          >
            <Linkedin size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
