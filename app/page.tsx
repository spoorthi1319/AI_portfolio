"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white flex flex-col items-center justify-center p-8 text-center">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold mb-4 drop-shadow-[0_0_15px_#6EE7B7]"
      >
        Spoorthi C K
      </motion.h1>

      <p className="text-gray-300 text-lg mb-8">
        AI Engineer Intern — Blending Creativity, AI & Technology 🚀
      </p>

      <Link href="/projects">
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px #38bdf8" }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-full bg-cyan-600 text-white font-semibold hover:bg-cyan-500 transition-all"
        >
          View My Projects →
        </motion.button>
      </Link>
    </main>
  );
}
