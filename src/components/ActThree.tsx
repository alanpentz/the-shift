"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RoleData } from "@/data/roles";

const universalCards = [
  {
    headline: "The people building these systems are telling you",
    body: 'Dario Amodei, CEO of Anthropic: AI that exceeds the cognitive capabilities of most humans is arriving in late 2026 or early 2027. Sam Altman, CEO of OpenAI: 30\u201340% of tasks in the economy will be done by AI in the not very distant future. These aren\u2019t pundits. They\u2019re the ones building it.',
  },
  {
    headline: "The adoption curve is vertical",
    body: "Federal agencies went from 32 to 282 AI use cases in one year. Accounting firm AI adoption jumped from 9% to 41% in one year. Corporate legal AI adoption doubled from 23% to 52% in one year. This isn\u2019t a 10-year transition.",
  },
];

export default function ActThree({
  role,
  onContinue,
}: {
  role: RoleData;
  onContinue: () => void;
}) {
  const [currentCard, setCurrentCard] = useState(0);
  const totalCards = universalCards.length + 1; // +1 for the role-specific workflow card
  const isLastCard = currentCard === totalCards - 1;

  const nextCard = () => {
    if (isLastCard) {
      onContinue();
    } else {
      setCurrentCard((prev) => prev + 1);
    }
  };

  const isWorkflowCard = currentCard === universalCards.length;

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs uppercase tracking-widest text-zinc-600 mb-4"
      >
        Act 3
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold mb-6"
      >
        What&rsquo;s Coming in 12 Months
      </motion.h2>

      {/* Progress dots */}
      <div className="flex gap-2 mb-8">
        {Array.from({ length: totalCards }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i <= currentCard ? "bg-amber-400" : "bg-zinc-800"
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isWorkflowCard ? (
            <motion.div
              key={currentCard}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-6"
            >
              <h3 className="text-lg font-semibold mb-4 leading-tight">
                {universalCards[currentCard].headline}
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                {universalCards[currentCard].body}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="workflows"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-6"
            >
              <h3 className="text-lg font-semibold mb-4">
                {role.actThreeWorkflows.intro}
              </h3>
              <ul className="space-y-3 mb-6">
                {role.actThreeWorkflows.workflows.map((w, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="flex items-start gap-3 text-zinc-300"
                  >
                    <span className="text-amber-400 mt-1 text-sm">&bull;</span>
                    <span>{w}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="text-amber-400/90 font-medium leading-relaxed">
                {role.actThreeWorkflows.closer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={nextCard}
        className="w-full py-4 mt-8 rounded-xl border border-zinc-700 text-zinc-300 font-medium hover:border-amber-400/50 hover:text-white transition-all active:scale-[0.98]"
      >
        {isLastCard ? "See it for yourself" : "Next"}
      </button>
    </div>
  );
}
