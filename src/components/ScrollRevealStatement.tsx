"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function IlluminatedWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className="mr-[0.26em] inline-block text-white transition-colors"
    >
      {word}
    </motion.span>
  );
}

export function ScrollRevealStatement({
  text,
  enabled = true,
}: {
  text: string;
  enabled?: boolean;
}) {
  const ref = React.useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.42"],
  });

  const words = React.useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  if (!enabled) {
    return (
      <p className="mx-auto max-w-4xl text-center text-2xl leading-[1.35] font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
        {text}
      </p>
    );
  }

  return (
    <p
      ref={ref}
      className="mx-auto flex max-w-4xl flex-wrap justify-center text-center text-2xl leading-[1.38] font-medium tracking-tight sm:text-4xl lg:text-[42px]"
    >
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <IlluminatedWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
