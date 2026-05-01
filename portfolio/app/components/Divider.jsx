import { motion } from "framer-motion";

export function Divider () {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent md:my-[40px] my-[30px] h-[1px] w-full"
    />
  )
}

export default Divider;
