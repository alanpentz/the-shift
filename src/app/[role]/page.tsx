"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { roles } from "@/data/roles";
import { notFound } from "next/navigation";
import ActOne from "@/components/ActOne";
import ActTwo from "@/components/ActTwo";
import ActThree from "@/components/ActThree";
import LiveDemo from "@/components/LiveDemo";
import Closing from "@/components/Closing";

type Step = "act1" | "act2" | "act3" | "demo" | "closing";

export default function RolePage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role: roleSlug } = use(params);
  const roleData = roles[roleSlug];
  const [step, setStep] = useState<Step>("act1");

  if (!roleData) {
    notFound();
  }

  const advance = () => {
    const order: Step[] = ["act1", "act2", "act3", "demo", "closing"];
    const currentIndex = order.indexOf(step);
    if (currentIndex < order.length - 1) {
      setStep(order[currentIndex + 1]);
    }
  };

  return (
    <main className="min-h-dvh">
      <AnimatePresence mode="wait">
        {step === "act1" && (
          <motion.div
            key="act1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <ActOne role={roleData} onContinue={advance} />
          </motion.div>
        )}
        {step === "act2" && (
          <motion.div
            key="act2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <ActTwo role={roleData} onContinue={advance} />
          </motion.div>
        )}
        {step === "act3" && (
          <motion.div
            key="act3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <ActThree role={roleData} onContinue={advance} />
          </motion.div>
        )}
        {step === "demo" && (
          <motion.div
            key="demo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <LiveDemo role={roleData} onContinue={advance} />
          </motion.div>
        )}
        {step === "closing" && (
          <motion.div
            key="closing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Closing />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
