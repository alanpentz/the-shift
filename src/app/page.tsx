"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { roleList } from "@/data/roles";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold tracking-tight mb-3">The Shift</h1>
        <p className="text-xl text-amber-400 font-medium mb-8">
          Your Role in 2027
        </p>
        <p className="text-lg text-zinc-400 max-w-sm mx-auto leading-relaxed">
          AI isn&rsquo;t replacing you. But the way you work is about to change
          more than you think.
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-zinc-500 text-sm mb-6 uppercase tracking-widest"
      >
        Pick your profession
      </motion.p>

      <div className="w-full max-w-md flex flex-col gap-3">
        {roleList.map((role, i) => (
          <motion.div
            key={role.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
          >
            <Link href={`/${role.slug}`}>
              <div className="flex items-center gap-4 px-5 py-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-amber-400/50 hover:bg-zinc-800/50 transition-all active:scale-[0.98]">
                <span className="text-2xl">{role.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-lg">{role.title}</p>
                  <p className="text-sm text-zinc-500 truncate">{role.hook}</p>
                </div>
                <svg
                  className="w-5 h-5 text-zinc-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        className="mt-12 text-zinc-600 text-xs"
      >
        Built by Alan Pentz
      </motion.p>
    </main>
  );
}
