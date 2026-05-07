"use client";

import { motion } from "framer-motion";

export function AnimatedText({
  text,
  className = "",
  delay = 0
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  // split by characters but keep multibyte (CJK) intact via Array.from
  const chars = Array.from(text);
  return (
    <span aria-label={text} className={className}>
      {chars.map((c, i) => (
        <motion.span
          aria-hidden
          key={`${c}-${i}`}
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.55,
            delay: delay + i * 0.025,
            ease: [0.22, 0.36, 0.13, 0.97]
          }}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}
