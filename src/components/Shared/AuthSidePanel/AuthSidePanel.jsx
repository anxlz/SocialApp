// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import postyIcon from "../../../assets/Images/posty.png";

export default function AuthSidePanel() {
  return (
    <>
      <div className="hidden w-1/2 md:flex items-center justify-center flex-col relative">
        <motion.img
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          src={postyIcon}
          alt="posty icon"
          className="absolute top-10 w-120 h-120"
        />
        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="absolute md:bottom-50 lg:bottom-48 text-9xl font-bold bg-linear-to-br from-[#8ec7ff] to-[#1877f2] bg-clip-text text-transparent"
          style={{ fontFamily: "'Baloo 2',cursive" }}
        >
          Posty
        </motion.h1>
      </div>
    </>
  )
}
