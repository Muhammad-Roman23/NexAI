"use client";

import { animate } from "framer-motion";
import { useEffect, useRef } from "react";

export const NumberTicker = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2.5,
      ease: "easeOut",
      onUpdate(value) {
        if (ref.current) ref.current.textContent = value.toFixed(0);
      },
    });
    return () => controls.stop();
  }, [value]);

  return <span ref={ref} className="tabular-nums" />;
};