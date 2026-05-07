"use client";

import { useEffect, useState } from "react";

export function Typewriter({
  phrases,
  className = "",
  typeSpeed = 60,
  pause = 1800
}: {
  phrases: string[];
  className?: string;
  typeSpeed?: number;
  pause?: number;
}) {
  const [pi, setPi] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = phrases[pi % phrases.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(cur.slice(0, text.length + 1));
          if (text.length + 1 === cur.length) setTimeout(() => setDel(true), pause);
        } else {
          setText(cur.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setPi((i) => i + 1);
          }
        }
      },
      del ? typeSpeed / 2 : typeSpeed
    );
    return () => clearTimeout(t);
  }, [text, del, pi, phrases, typeSpeed, pause]);

  return (
    <span className={className}>
      {text}
      <span className="inline-block w-[2px] h-[1em] translate-y-[2px] bg-grad-brand animate-pulse-slow ml-1" />
    </span>
  );
}
