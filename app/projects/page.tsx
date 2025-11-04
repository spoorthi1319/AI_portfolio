"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "AI Influencer Tracker",
      desc: "Analyzed social media engagement of top AI influencers using Python and Pandas.",
      link: "https://drive.google.com/drive/folders/1TBlNF6t2Kmnau_01Goa2MvhPBNWwjCC1?usp=drive_link",
    },
    {
      title: "Stack Showdown",
      desc: "Compared AI web stacks (Next.js, Streamlit, Odoo) on performance and deployment.",
      link: "https://drive.google.com/drive/folders/1ZqYy5-BuJe7cIQfRsrye-xMP0ia6fSSJ?usp=drive_link",
    },
    {
      title: "AI Content Forge",
      desc: "Built a content-generation pipeline using Hugging Face and Phi-2 model.",
      link: "https://drive.google.com/drive/folders/1EYN8Z26Uxzwlp5VK5eYxZLFdxZnCQ_rk?usp=drive_link",
    },
    {
      title: "Vibe Coding Sprint",
      desc: "Developed an AI coding assistant that reacts to user mood in real-time.",
      link: "https://drive.google.com/drive/folders/1EYN8Z26Uxzwlp5VK5eYxZLFdxZnCQ_rk?usp=drive_link",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#1e1e2f] via-[#2a2a4a] to-[#0d0d1b] text-white p-10">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-center mb-10"
      >
        My Projects
      </motion.h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] transition-all"
          >
            <h2 className="text-xl font-semibold mb-2 text-cyan-300">
              {p.title}
            </h2>
            <p className="text-gray-300 mb-4">{p.desc}</p>
            <a
              href={p.link}
              target="_blank"
              className="text-cyan-400 hover:text-cyan-200 font-medium"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px #22d3ee" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full bg-cyan-600 text-white font-semibold hover:bg-cyan-500 transition-all"
          >
            ← Back to Home
          </motion.button>
        </Link>
      </div>
    </main>
  );
}
