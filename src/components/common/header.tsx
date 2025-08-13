"use client";

import { motion } from "framer-motion";
import { History, LibraryIcon, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo.svg";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 h-16 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800 z-50 px-4 md:px-6"
    >
      <div className="max-w-7xl w-full mx-auto h-full flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
          className="flex items-center h-full"
        >
          <Link href="/app/home" className="h-full flex items-center">
            <div className="relative h-10">
              <Image
                src={logo}
                alt="Logo YuReka"
                className="object-contain"
                style={{ height: "90%", width: "auto" }}
                width={0}
                height={0}
                sizes="100vw"
                priority
              />
            </div>
          </Link>
        </motion.div>

        <div className="flex items-center space-x-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-1 rounded-full"
          >
            <motion.span
              animate={{
                color: ["#ffffff", "#ffedd5", "#ffffff"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="text-sm font-medium"
            >
              01:30h restante
            </motion.span>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <History className="w-6 h-6" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <LibraryIcon className="w-6 h-6" />
          </motion.button>

          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-10 h-10 rounded-full bg-zinc-700 overflow-hidden border-2 border-purple-500"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <User className="w-6 h-6 text-zinc-300" />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
