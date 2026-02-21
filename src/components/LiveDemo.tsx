"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { RoleData } from "@/data/roles";

export default function LiveDemo({
  role,
  onContinue,
}: {
  role: RoleData;
  onContinue: () => void;
}) {
  const [status, setStatus] = useState<
    "ready" | "generating" | "done" | "error" | "limited"
  >("ready");
  const [output, setOutput] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const outputRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Check rate limit from localStorage
    const key = "the-shift-demos";
    const stored = localStorage.getItem(key);
    if (stored) {
      const { count, date } = JSON.parse(stored);
      const today = new Date().toISOString().slice(0, 10);
      if (date === today && count >= 3) {
        setStatus("limited");
      }
    }
  }, []);

  const trackDemo = () => {
    const key = "the-shift-demos";
    const today = new Date().toISOString().slice(0, 10);
    const stored = localStorage.getItem(key);
    let count = 1;
    if (stored) {
      const data = JSON.parse(stored);
      if (data.date === today) {
        count = data.count + 1;
      }
    }
    localStorage.setItem(key, JSON.stringify({ count, date: today }));
  };

  const generate = async () => {
    setStatus("generating");
    setOutput("");
    setElapsed(0);

    const start = Date.now();
    timerRef.current = setInterval(() => {
      setElapsed(Math.round((Date.now() - start) / 1000));
    }, 1000);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: role.slug }),
      });

      if (!response.ok) throw new Error("API error");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error("No reader");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        setOutput((prev) => prev + text);

        // Auto-scroll
        if (outputRef.current) {
          outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
      }

      if (timerRef.current) clearInterval(timerRef.current);
      setElapsed(Math.round((Date.now() - start) / 1000));
      setStatus("done");
      trackDemo();
    } catch {
      if (timerRef.current) clearInterval(timerRef.current);
      setStatus("error");
    }
  };

  return (
    <div className="flex flex-col min-h-dvh px-6 py-12">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs uppercase tracking-widest text-zinc-600 mb-4"
      >
        Live Demo
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold mb-6"
      >
        See It For Yourself
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-zinc-400 leading-relaxed mb-8"
      >
        {role.demoSetup}
      </motion.p>

      {status === "limited" ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-zinc-500 text-center">
            You&rsquo;ve seen enough to get the picture. The tools are out
            there.
          </p>
        </div>
      ) : (
        <>
          {status === "ready" && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={generate}
              className="w-full py-4 rounded-xl bg-amber-400 text-black font-semibold text-lg hover:bg-amber-300 transition-colors active:scale-[0.98]"
            >
              Generate
            </motion.button>
          )}

          {(status === "generating" || status === "done") && (
            <div className="flex-1 flex flex-col min-h-0">
              {status === "generating" && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-sm text-zinc-500">
                    Generating... {elapsed}s
                  </span>
                </div>
              )}

              <div
                ref={outputRef}
                className="flex-1 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 text-sm text-zinc-300 leading-relaxed font-mono whitespace-pre-wrap max-h-[50vh]"
              >
                {output}
                {status === "generating" && (
                  <span className="inline-block w-2 h-4 bg-amber-400 animate-pulse ml-0.5" />
                )}
              </div>

              {status === "done" && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-amber-400 font-medium mt-6"
                >
                  This took {elapsed} seconds. How long would it take you?
                </motion.p>
              )}
            </div>
          )}

          {status === "error" && (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-red-400 text-center">
                Something went wrong. Try again.
              </p>
            </div>
          )}
        </>
      )}

      {(status === "done" || status === "limited") && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onContinue}
          className="w-full py-4 mt-6 rounded-xl border border-zinc-700 text-zinc-300 font-medium hover:border-amber-400/50 hover:text-white transition-all active:scale-[0.98]"
        >
          Continue
        </motion.button>
      )}
    </div>
  );
}
