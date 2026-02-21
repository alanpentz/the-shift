"use client";

import { motion } from "framer-motion";
import { RoleData } from "@/data/roles";

export default function ActOne({
  role,
  onContinue,
}: {
  role: RoleData;
  onContinue: () => void;
}) {
  return (
    <div className="flex flex-col min-h-dvh px-6 py-12">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xs uppercase tracking-widest text-zinc-600 mb-8"
      >
        Act 1
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-2xl font-bold mb-8"
      >
        What Most {role.title}s Think AI Does
      </motion.h2>

      <div className="flex-1 flex flex-col justify-center">
        {role.actOne.split("\n\n").map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.3, duration: 0.5 }}
            className="text-lg text-zinc-300 leading-relaxed mb-6"
          >
            {paragraph}
          </motion.p>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="text-xl font-semibold text-amber-400 mt-4"
        >
          You&rsquo;re thinking about 2023&rsquo;s AI. This is 2026.
        </motion.p>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        onClick={onContinue}
        className="w-full py-4 mt-8 rounded-xl border border-zinc-700 text-zinc-300 font-medium hover:border-amber-400/50 hover:text-white transition-all active:scale-[0.98]"
      >
        Continue
      </motion.button>
    </div>
  );
}
