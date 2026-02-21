"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RoleData } from "@/data/roles";

export default function ActTwo({
  role,
  onContinue,
}: {
  role: RoleData;
  onContinue: () => void;
}) {
  const [currentCard, setCurrentCard] = useState(0);
  const cards = role.actTwoCards;
  const isLastCard = currentCard === cards.length - 1;

  const nextCard = () => {
    if (isLastCard) {
      onContinue();
    } else {
      setCurrentCard((prev) => prev + 1);
    }
  };

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs uppercase tracking-widest text-zinc-600 mb-4"
      >
        Act 2
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold mb-6"
      >
        What AI Actually Does Today
      </motion.h2>

      {/* Progress dots */}
      <div className="flex gap-2 mb-8">
        {cards.map((_, i) => (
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
          <motion.div
            key={currentCard}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            {cards[currentCard].headline && (
              <h3 className="text-lg font-semibold mb-4 leading-tight">
                {cards[currentCard].headline}
              </h3>
            )}
            <p
              className={`text-zinc-300 leading-relaxed ${
                !cards[currentCard].headline
                  ? "text-xl font-medium text-amber-400/90"
                  : ""
              }`}
            >
              {cards[currentCard].body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={nextCard}
        className="w-full py-4 mt-8 rounded-xl border border-zinc-700 text-zinc-300 font-medium hover:border-amber-400/50 hover:text-white transition-all active:scale-[0.98]"
      >
        {isLastCard ? "Continue" : "Next"}
      </button>
    </div>
  );
}
