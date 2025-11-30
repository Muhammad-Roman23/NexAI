import { motion } from "framer-motion";

export const AnimatedGradientText = ({ children }: { children: string }) => {
  return (
    <motion.span
      className="bg-gradient-to-r from-[#A78BFA] via-[#6A5ACD] to-[#4ADE80] bg-clip-text text-transparent font-bold"
      initial={{ backgroundPosition: "0% 50%" }}
      animate={{ backgroundPosition: "100% 50%" }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      style={{ backgroundSize: "200% 200%" }}
    >
      {children}
    </motion.span>
  );
};