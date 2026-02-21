"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const lines = [
  "Only 21% of workers use AI in their job today.",
  "Only 2% say most of their work is done with AI.",
  "The demo you just saw? That\u2019s the floor, not the ceiling. These systems are improving every month.",
  'Matt Shumer compared this moment to February 2020 \u2014 the "this seems overblown" phase of something much bigger.',
  "The shift isn\u2019t that your role disappears. It\u2019s that someone who uses these tools will do in an afternoon what used to take you a week.",
  "The question is whether that someone is you.",
];

export default function Closing() {
  return (
    <div className="flex flex-col min-h-dvh px-6 py-16 justify-center">
      <div className="max-w-md mx-auto">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.8, duration: 0.6 }}
            className={`text-lg leading-relaxed mb-8 ${
              i === lines.length - 1
                ? "text-amber-400 font-semibold text-xl"
                : i < 2
                  ? "text-zinc-400"
                  : "text-zinc-300"
            }`}
          >
            {line}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5 }}
        className="text-center mt-12 space-y-4"
      >
        <Link
          href="/"
          className="text-zinc-600 text-sm hover:text-zinc-400 transition-colors"
        >
          Try another role
        </Link>
        <p className="text-zinc-700 text-xs">Built by Alan Pentz</p>
      </motion.div>
    </div>
  );
}
