import { motion } from "framer-motion";

export function Divider() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative my-[30px] h-[1px] w-full overflow-hidden md:my-[40px]"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <motion.div
        className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#2F44CE]/70 to-transparent"
        animate={{ x: ["-40%", "760%"] }}
        transition={{
          duration: 3.6,
          repeat: Infinity,
          repeatDelay: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </motion.div>
  );
}

export default Divider;
