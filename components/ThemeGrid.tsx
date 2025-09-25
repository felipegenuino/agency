'use client';
import { motion } from 'framer-motion';

export function ThemeGrid() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(60%_50%_at_50%_20%,#000_30%,transparent_60%)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,#3b076480,transparent_40%),radial-gradient(circle_at_80%_10%,#1e1b4b60,transparent_35%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(#ffffff08_1px,transparent_1px)] bg-[size:100%_56px]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-[size:56px_100%]" />
    </motion.div>
  );
}